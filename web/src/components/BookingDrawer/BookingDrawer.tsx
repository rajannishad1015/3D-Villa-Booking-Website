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
      className="pointer-events-auto fixed top-0 right-0 flex h-[100dvh] w-full max-w-md flex-col overflow-y-auto p-5 shadow-2xl md:p-6"
      style={{
        zIndex: 'calc(var(--z-inspector-drawer) + 10)',
        background: 'rgba(13, 16, 22, 0.94)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderLeft: '1px solid var(--color-surfaces-hud-border-subtle)',
      }}
    >
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p
            className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase"
            style={{ color: 'var(--color-text-accent-gold)' }}
          >
            Private Buyout
          </p>
          <h2 className="font-display mt-0.5 text-2xl font-medium" style={{ color: 'var(--color-text-primary)' }}>
            Reserve Entire Villa
          </h2>
        </div>
        <button
          type="button"
          onClick={() => toggleBooking(false)}
          aria-label="Close booking drawer"
          className="hud-glass inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Preview Modeled Spaces Directly Inside 3D View */}
      <div className="mb-5">
        <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--color-text-muted)' }}>
          <Eye className="h-3 w-3" aria-hidden="true" />
          Preview Included Spaces
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STAY_HIGHLIGHTS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => previewRoom(item.zoneId, item.floor)}
              className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition"
              style={{
                background: 'rgba(255,255,255,0.05)',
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
            background: 'rgba(91, 154, 110, 0.12)',
            border: '1px solid rgba(91, 154, 110, 0.45)',
          }}
        >
          <div className="flex items-center gap-2.5" style={{ color: 'var(--color-semantic-success)' }}>
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <h3 className="text-sm font-semibold">Request Saved ({confirmed.referenceId})</h3>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Check-in</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>{confirmed.checkIn}</dd>
            </div>
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Check-out</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>{confirmed.checkOut}</dd>
            </div>
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Duration</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>{confirmed.nights} {confirmed.nights === 1 ? 'Night' : 'Nights'}</dd>
            </div>
            <div>
              <dt style={{ color: 'var(--color-text-muted)' }}>Guests</dt>
              <dd className="mt-0.5 font-medium" style={{ color: 'var(--color-text-primary)' }}>{confirmed.guests} Guests</dd>
            </div>
          </dl>
          {confirmed.addOns.length > 0 ? (
            <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              Preferences: {confirmed.addOns.join(', ')}
            </p>
          ) : null}
          <p className="text-[11px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Local preview mode: request stored on this browser only. No live reservation was booked and no payment was charged. Connect a booking backend to confirm dates and pricing.
          </p>
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="mt-1 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition"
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
          {/* Check-in / Check-out */}
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5 text-xs">
              <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--color-text-secondary)' }}>
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Check-in
              </span>
              <input
                type="date"
                min={todayStr}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="rounded-[var(--radius-md)] px-3 py-2 text-xs"
                style={{
                  background: 'rgba(11,14,20,0.65)',
                  border: '1px solid var(--color-surfaces-hud-border-subtle)',
                  color: 'var(--color-text-primary)',
                  colorScheme: 'dark',
                }}
                required
              />
            </label>
            <label className="flex flex-col gap-1.5 text-xs">
              <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--color-text-secondary)' }}>
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Check-out
              </span>
              <input
                type="date"
                min={checkIn || todayStr}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="rounded-[var(--radius-md)] px-3 py-2 text-xs"
                style={{
                  background: 'rgba(11,14,20,0.65)',
                  border: '1px solid var(--color-surfaces-hud-border-subtle)',
                  color: 'var(--color-text-primary)',
                  colorScheme: 'dark',
                }}
                required
              />
            </label>
          </div>

          {/* Guests + Nights summary */}
          <div
            className="flex items-center justify-between rounded-[var(--radius-md)] px-3.5 py-2.5"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--color-surfaces-hud-border-subtle)',
            }}
          >
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-primary)' }}>
              <Users className="h-4 w-4" style={{ color: 'var(--color-text-accent-gold)' }} aria-hidden="true" />
              <span>{guests} Guests</span>
              <span style={{ color: 'var(--color-text-muted)' }}>·</span>
              <span style={{ color: nights > 0 ? 'var(--color-text-accent-gold)' : 'var(--color-semantic-error)' }}>
                {nights > 0 ? `${nights} ${nights === 1 ? 'Night' : 'Nights'}` : 'Invalid dates'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                aria-label="Decrease guests"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full"
                style={{ border: '1px solid var(--color-surfaces-hud-border-subtle)', color: 'var(--color-text-primary)' }}
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(8, g + 1))}
                aria-label="Increase guests"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full"
                style={{ border: '1px solid var(--color-surfaces-hud-border-subtle)', color: 'var(--color-text-primary)' }}
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Optional Requests */}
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
                    className="cursor-pointer rounded-[var(--radius-md)] px-2.5 py-2 text-left text-[11px] font-medium transition"
                    style={{
                      background: checked ? 'rgba(200,138,75,0.2)' : 'rgba(255,255,255,0.03)',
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

          {/* Contact */}
          <label className="flex flex-col gap-1.5 text-xs">
            <span style={{ color: 'var(--color-text-secondary)' }}>Full Name</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="rounded-[var(--radius-md)] px-3 py-2 text-xs"
              style={{
                background: 'rgba(11,14,20,0.65)',
                border: '1px solid var(--color-surfaces-hud-border-subtle)',
                color: 'var(--color-text-primary)',
              }}
              required
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs">
            <span style={{ color: 'var(--color-text-secondary)' }}>Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="rounded-[var(--radius-md)] px-3 py-2 text-xs"
              style={{
                background: 'rgba(11,14,20,0.65)',
                border: '1px solid var(--color-surfaces-hud-border-subtle)',
                color: 'var(--color-text-primary)',
              }}
              required
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs">
            <span style={{ color: 'var(--color-text-secondary)' }}>Notes (optional)</span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Arrival window or dietary notes"
              className="resize-none rounded-[var(--radius-md)] px-3 py-2 text-xs"
              style={{
                background: 'rgba(11,14,20,0.65)',
                border: '1px solid var(--color-surfaces-hud-border-subtle)',
                color: 'var(--color-text-primary)',
              }}
            />
          </label>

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
            <span className="font-mono text-[11px]" style={{ color: 'var(--color-text-accent-gold)' }}>
              Quote on Request
            </span>
          </div>

          <button
            type="submit"
            className="min-h-[46px] w-full cursor-pointer rounded-full text-xs font-semibold tracking-[0.16em] uppercase transition"
            style={{
              background: 'var(--color-brand-palette-amber-wood)',
              color: 'var(--color-text-inverse)',
            }}
          >
            Request Private Booking
          </button>

          <p className="text-center text-[10px] leading-snug" style={{ color: 'var(--color-text-muted)' }}>
            Frontend demo inquiry only — no online payment charged.
            {savedCount > 0 ? ` (${savedCount} saved locally)` : ''}
          </p>
        </form>
      )}
    </aside>
  );
}
