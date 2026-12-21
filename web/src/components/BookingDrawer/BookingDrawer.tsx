import { useMemo, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Eye, Minus, Plus, Users, X } from 'lucide-react';
import { useVillaStore } from '../../store/useVillaStore';
import type { FloorLevel } from '../../types/contracts';

interface SavedBookingRequest {
  referenceId: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  fullName: string;
  email: string;
  addOns: string[];
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'villa_booking_requests_v1';

const STAY_HIGHLIGHTS: ReadonlyArray<{ label: string; zoneId: string; floor: FloorLevel }> = [
  { label: 'Master Suite', zoneId: 'ZONE_MASTER_BEDROOM', floor: 'FIRST' },
  { label: 'Infinity Pool', zoneId: 'ZONE_POOL_DECK', floor: 'GROUND' },
  { label: 'Living Room', zoneId: 'ZONE_LIVING_ROOM', floor: 'GROUND' },
  { label: 'Kitchen & Dining', zoneId: 'ZONE_KITCHEN_DINING', floor: 'GROUND' },
  { label: 'Rooftop Terrace', zoneId: 'ZONE_TERRACE_PAVILION', floor: 'TERRACE' },
  { label: 'Carport Bay', zoneId: 'ZONE_EXTERIOR_HERO', floor: 'EXTERIOR' },
];

const OPTIONAL_ADDONS = [
  'Poolside Evening Setup',
  'Private Dining Request',
  'Airport Transfer Request',
  'Early Check-in Request',
] as const;

const CTRL_INTERACTIVE =
  'transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-accent-gold)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--color-surfaces-canvas-backdrop)] disabled:cursor-not-allowed disabled:opacity-50';

const FIELD_CLASS =
  'w-full rounded-[var(--radius-md)] px-3 py-2 text-xs transition hover:border-[var(--color-surfaces-hud-border-active)] focus-visible:border-[var(--color-text-accent-gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-accent-gold)] disabled:cursor-not-allowed disabled:opacity-50';

function toDateInputValue(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function calcNights(checkIn: string, checkOut: string): number {
  const a = new Date(`${checkIn}T00:00:00`);
  const b = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diff) && diff > 0 ? diff : 0;
}

function loadSavedRequests(): SavedBookingRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedBookingRequest[]) : [];
  } catch {
    return [];
  }
}

export function BookingDrawer() {
  const isOpen = useVillaStore((s) => s.isBookingOpen);
  const toggleBooking = useVillaStore((s) => s.toggleBooking);
  const setActiveZone = useVillaStore((s) => s.setActiveZone);
  const enterExperience = useVillaStore((s) => s.enterExperience);

  const todayStr = useMemo(() => toDateInputValue(0), []);
  const [checkIn, setCheckIn] = useState(() => toDateInputValue(3));
  const [checkOut, setCheckOut] = useState(() => toDateInputValue(6));
  const [guests, setGuests] = useState(4);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [addOns, setAddOns] = useState<string[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<SavedBookingRequest | null>(null);
  const [savedCount, setSavedCount] = useState<number>(() =>
    typeof window !== 'undefined' ? loadSavedRequests().length : 0,
  );

  if (!isOpen) return null;

  const nights = calcNights(checkIn, checkOut);

  const toggleAddOn = (item: string) => {
    setAddOns((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const previewRoom = (zoneId: string, floor: FloorLevel) => {
    enterExperience();
    setActiveZone(zoneId, floor);
    const url = new URL(window.location.href);
    url.searchParams.set('zone', zoneId);
    window.history.replaceState(null, '', url.toString());
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (nights < 1) {
      setFormError('Check-out date must be after check-in date.');
      return;
    }
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    const refId = `VLA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const record: SavedBookingRequest = {
      referenceId: refId,
      checkIn,
      checkOut,
      nights,
      guests,
      fullName: fullName.trim(),
      email: email.trim(),
      addOns,
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const next = [record, ...loadSavedRequests()].slice(0, 10);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSavedCount(next.length);
    } catch {
      // ignore storage quota failures cleanly
    }

    setConfirmed(record);
  };

  return (
    <aside
      aria-label="Private villa booking request"
      className="pointer-events-auto fixed top-0 right-0 flex h-[100dvh] w-full max-w-md flex-col overflow-y-auto p-5 md:p-6"
      style={{
        zIndex: 'calc(var(--z-inspector-drawer) + 10)',
        background: 'var(--color-drawer-surface)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderLeft: '1px solid var(--color-surfaces-hud-border-subtle)',
        boxShadow: 'var(--shadow-drawer)',
      }}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p
            className="font-mono text-xs font-medium tracking-widest uppercase"
            style={{ color: 'var(--color-text-accent-gold)' }}
          >
            Private Buyout
          </p>
          <h2
            className="font-display mt-0.5 text-2xl font-medium"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Reserve Entire Villa
          </h2>
        </div>
        <button
          type="button"
          onClick={() => toggleBooking(false)}
          aria-label="Close booking drawer"
          className={`hud-glass inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full ${CTRL_INTERACTIVE}`}
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mb-5">
        <p
          className="mb-2 flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Preview Included Spaces
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STAY_HIGHLIGHTS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => previewRoom(item.zoneId, item.floor)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium ${CTRL_INTERACTIVE}`}
              style={{
                background: 'var(--color-chip-surface)',
                border: '1px solid var(--color-surfaces-hud-border-subtle)',
                color: 'var(--color-text-secondary)',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {confirmed ? (
        <div
          className="flex flex-col gap-4 rounded-[var(--radius-lg)] p-5"
          style={{
            background: 'var(--color-success-tint)',
            border: '1px solid var(--color-success-border)',
          }}
        >
          <div className="flex items-center gap-2.5" style={{ color: 'var(--color-semantic-success)' }}>
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h3 className="text-sm font-semibold tabular-nums">
              Request Saved ({confirmed.referenceId})
            </h3>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-xs tabular-nums">
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Check-in</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>
                {confirmed.checkIn}
              </dd>
            </div>
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Check-out</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>
                {confirmed.checkOut}
              </dd>
            </div>
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Duration</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>
                {confirmed.nights} {confirmed.nights === 1 ? 'Night' : 'Nights'}
              </dd>
            </div>
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Guests</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>
                {confirmed.guests} Guests
              </dd>
            </div>
          </dl>
          {confirmed.addOns.length > 0 ? (
            <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              Preferences: {confirmed.addOns.join(', ')}
            </p>
          ) : null}
          <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Local preview mode: request stored on this browser only. No live reservation was booked and no payment was charged. Connect a booking backend to confirm dates and pricing.
          </p>
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className={`mt-1 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase ${CTRL_INTERACTIVE}`}
            style={{
              background: 'var(--color-brand-palette-amber-wood)',
              color: 'var(--color-text-inverse)',
            }}
          >
            New Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-4" noValidate>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5 text-xs">
              <label
                htmlFor="booking-checkin"
                className="inline-flex items-center gap-1.5"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Check-in
              </label>
              <input
                id="booking-checkin"
                aria-label="Check-in date"
                type="date"
                min={todayStr}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className={FIELD_CLASS}
                style={{
                  background: 'var(--color-input-surface)',
                  border: '1px solid var(--color-surfaces-hud-border-subtle)',
                  color: 'var(--color-text-primary)',
                  colorScheme: 'dark',
                }}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5 text-xs">
              <label
                htmlFor="booking-checkout"
                className="inline-flex items-center gap-1.5"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Check-out
              </label>
              <input
                id="booking-checkout"
                aria-label="Check-out date"
                type="date"
                min={checkIn || todayStr}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className={FIELD_CLASS}
                style={{
                  background: 'var(--color-input-surface)',
                  border: '1px solid var(--color-surfaces-hud-border-subtle)',
                  color: 'var(--color-text-primary)',
                  colorScheme: 'dark',
                }}
                required
              />
            </div>
          </div>

          <div
            className="flex items-center justify-between rounded-[var(--radius-md)] px-3.5 py-2.5"
            style={{
              background: 'var(--color-chip-surface-subtle)',
              border: '1px solid var(--color-surfaces-hud-border-subtle)',
            }}
          >
            <div className="flex items-center gap-2 text-xs tabular-nums" style={{ color: 'var(--color-text-primary)' }}>
              <Users className="h-4 w-4" style={{ color: 'var(--color-text-accent-gold)' }} aria-hidden="true" />
              <span>{guests} Guests</span>
              <span style={{ color: 'var(--color-text-muted)' }}>·</span>
              <span
                style={{
                  color: nights > 0 ? 'var(--color-text-accent-gold)' : 'var(--color-semantic-error)',
                }}
              >
                {nights > 0 ? `${nights} ${nights === 1 ? 'Night' : 'Nights'}` : 'Invalid dates'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={guests <= 1}
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                aria-label="Decrease guests"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ${CTRL_INTERACTIVE}`}
                style={{
                  border: '1px solid var(--color-surfaces-hud-border-subtle)',
                  color: 'var(--color-text-primary)',
                }}
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={guests >= 8}
                onClick={() => setGuests((g) => Math.min(8, g + 1))}
                aria-label="Increase guests"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ${CTRL_INTERACTIVE}`}
                style={{
                  border: '1px solid var(--color-surfaces-hud-border-subtle)',
                  color: 'var(--color-text-primary)',
                }}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              Optional Requests
            </p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {OPTIONAL_ADDONS.map((item) => {
                const checked = addOns.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleAddOn(item)}
                    className={`cursor-pointer rounded-[var(--radius-md)] px-2.5 py-2 text-left text-[11px] font-medium ${CTRL_INTERACTIVE}`}
                    style={{
                      background: checked ? 'var(--color-accent-tint)' : 'var(--color-chip-surface-quiet)',
                      border: `1px solid ${checked ? 'var(--color-surfaces-hud-border-active)' : 'var(--color-surfaces-hud-border-subtle)'}`,
                      color: checked ? 'var(--color-text-accent-gold)' : 'var(--color-text-secondary)',
                    }}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 text-xs">
            <label htmlFor="booking-fullname" style={{ color: 'var(--color-text-secondary)' }}>
              Full Name
            </label>
            <input
              id="booking-fullname"
              aria-label="Full Name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className={FIELD_CLASS}
              style={{
                background: 'var(--color-input-surface)',
                border: '1px solid var(--color-surfaces-hud-border-subtle)',
                color: 'var(--color-text-primary)',
              }}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5 text-xs">
            <label htmlFor="booking-email" style={{ color: 'var(--color-text-secondary)' }}>
              Email Address
            </label>
            <input
              id="booking-email"
              aria-label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={FIELD_CLASS}
              style={{
                background: 'var(--color-input-surface)',
                border: '1px solid var(--color-surfaces-hud-border-subtle)',
                color: 'var(--color-text-primary)',
              }}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5 text-xs">
            <label htmlFor="booking-notes" style={{ color: 'var(--color-text-secondary)' }}>
              Notes (optional)
            </label>
            <textarea
              id="booking-notes"
              aria-label="Arrival window or dietary notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Arrival window or dietary notes"
              className={`resize-none ${FIELD_CLASS}`}
              style={{
                background: 'var(--color-input-surface)',
                border: '1px solid var(--color-surfaces-hud-border-subtle)',
                color: 'var(--color-text-primary)',
              }}
            />
          </div>

          {formError ? (
            <p role="alert" className="text-xs" style={{ color: 'var(--color-semantic-error)' }}>
              {formError}
            </p>
          ) : null}

          <div
            className="flex items-center justify-between border-t pt-3 text-xs"
            style={{ borderColor: 'var(--color-surfaces-hud-border-subtle)' }}
          >
            <span style={{ color: 'var(--color-text-secondary)' }}>Estimated Rate</span>
            <span className="font-mono text-xs" style={{ color: 'var(--color-text-accent-gold)' }}>
              Quote on Request
            </span>
          </div>

          <button
            type="submit"
            className={`min-h-[46px] w-full cursor-pointer rounded-full text-xs font-semibold tracking-[0.16em] uppercase ${CTRL_INTERACTIVE}`}
            style={{
              background: 'var(--color-brand-palette-amber-wood)',
              color: 'var(--color-text-inverse)',
            }}
          >
            Request Private Booking
          </button>

          <p className="text-center text-xs leading-snug" style={{ color: 'var(--color-text-muted)' }}>
            Frontend demo inquiry only — no online payment charged.
            {savedCount > 0 ? ` (${savedCount} saved locally)` : ''}
          </p>
        </form>
      )}
    </aside>
  );
}
