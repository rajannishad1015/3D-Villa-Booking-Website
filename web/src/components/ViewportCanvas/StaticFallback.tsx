import { useState } from 'react';

interface StaticFallbackProps {
  assetBaseUrl: string;
  reason?: string;
  onRetry?: () => void;
}

const PREVIEW_GALLERY = [
  { id: 'CAM_Exterior_Hero', label: 'Exterior Hero' },
  { id: 'CAM_Pool_Deck', label: 'Infinity Pool & Deck' },
  { id: 'CAM_Interior_Living', label: 'Living Room' },
  { id: 'CAM_Interior_KitchenDining', label: 'Kitchen & Dining' },
  { id: 'CAM_Interior_MasterBed', label: 'Master Bedroom' },
  { id: 'CAM_Terrace_Pavilion', label: 'Terrace Pavilion' },
  { id: 'CAM_Overview_Aerial', label: 'Aerial Overview' },
  { id: 'CAM_Detail_Sofa', label: 'Exploded Sofa Study' },
];

const BTN_FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-accent-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surfaces-canvas-backdrop)] disabled:cursor-not-allowed disabled:opacity-50';

export function StaticFallback({ assetBaseUrl, reason, onRetry }: StaticFallbackProps) {
  const [selected, setSelected] = useState(
    PREVIEW_GALLERY[0] ?? { id: 'CAM_Exterior_Hero', label: 'Exterior Hero' },
  );

  return (
    <section
      className="fixed inset-0 flex flex-col justify-between overflow-y-auto p-6 md:p-10"
      style={{
        background: 'var(--color-surfaces-canvas-backdrop)',
        zIndex: 'var(--z-critical-error-modal)',
      }}
      aria-label="Static Architectural Preview Gallery"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <div className="hud-glass-elevated flex flex-col gap-2 rounded-[var(--radius-lg)] p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p
              className="font-mono text-xs tracking-widest uppercase"
              style={{ color: 'var(--color-text-accent-gold)' }}
            >
              Static Architectural Preview Mode
            </p>
            <h1
              className="font-display mt-1 text-2xl md:text-3xl"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Luxury Modern Villa
            </h1>
            {reason ? (
              <p className="mt-1 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                {reason}
              </p>
            ) : null}
          </div>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none ${BTN_FOCUS}`}
              style={{
                background: 'var(--color-brand-palette-amber-wood)',
                color: 'var(--color-text-inverse)',
              }}
            >
              Retry 3D View
            </button>
          ) : null}
        </div>

        <figure
          className="overflow-hidden rounded-[var(--radius-lg)] border"
          style={{ borderColor: 'var(--color-surfaces-hud-border-subtle)' }}
        >
          <img
            src={`${assetBaseUrl}/previews/${selected.id}.png`}
            alt={`Luxury Modern Villa — ${selected.label}`}
            className="aspect-video w-full object-cover"
          />
        </figure>

        <div className="flex flex-wrap gap-2">
          {PREVIEW_GALLERY.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(item)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition hover:opacity-100 active:scale-[0.98] ${BTN_FOCUS}`}
                style={{
                  background: active
                    ? 'var(--color-brand-palette-amber-wood)'
                    : 'var(--color-surfaces-hud-glass-primary)',
                  color: active ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
                  border: `1px solid ${active ? 'transparent' : 'var(--color-surfaces-hud-border-subtle)'}`,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
