import { ArrowUpRight } from 'lucide-react';
import { useVillaStore } from '../../store/useVillaStore';

export function HeroOverlay() {
  const hasEntered = useVillaStore((s) => s.hasEnteredExperience);
  const enterExperience = useVillaStore((s) => s.enterExperience);
  const lightingPreset = useVillaStore((s) => s.lightingPreset);

  if (hasEntered) return null;

  const isDay = lightingPreset === 'daylight';

  return (
    <div
      aria-label="Opening title"
      className="pointer-events-none fixed inset-0 flex flex-col justify-between select-none"
      style={{ zIndex: 'calc(var(--z-hud-navigation) - 2)' }}
    >
      <header className="px-6 pt-20 md:px-10 md:pt-18">
        <div
          className="max-w-lg"
          style={{
            textShadow: isDay ? 'var(--shadow-text-hero-day)' : 'var(--shadow-text-hero-night)',
          }}
        >
          <div className="hero-rise flex items-center gap-3">
            <span
              className="h-px w-8"
              style={{
                background: isDay ? 'var(--color-text-primary)' : 'var(--color-text-accent-gold)',
              }}
              aria-hidden="true"
            />
            <p
              className="font-mono text-xs font-normal tracking-widest uppercase"
              style={{
                color: isDay ? 'var(--color-text-primary)' : 'var(--color-text-accent-gold)',
              }}
            >
              Coastal Residence · Private Buyout
            </p>
          </div>

          <h1
            className="hero-rise hero-rise-delay-1 font-display mt-1.5 font-light tracking-[0.02em] md:whitespace-nowrap"
            style={{
              fontSize: 'clamp(2.4rem, 4.9vw, 4.25rem)',
              lineHeight: 0.98,
              color: 'var(--color-text-primary)',
            }}
          >
            Luxury <span className="italic font-normal">Modern</span> Villa
          </h1>

          <div className="hero-rise hero-rise-delay-2 mt-3.5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => enterExperience()}
              className="pointer-events-auto inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-accent-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surfaces-canvas-backdrop)] disabled:cursor-not-allowed disabled:opacity-50"
              style={{
                background: 'var(--color-brand-palette-warm-ivory)',
                color: 'var(--color-text-inverse)',
                boxShadow: 'var(--shadow-cta)',
              }}
            >
              <span>Explore in 3D</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <span
              className="hidden rounded-full px-3 py-1 font-mono text-xs tracking-wider uppercase backdrop-blur-md sm:inline"
              style={{
                background: isDay ? 'var(--color-badge-bg-day)' : 'var(--color-badge-bg-night)',
                border: '1px solid var(--color-badge-border)',
                color: 'var(--color-text-on-image)',
              }}
            >
              3 Levels · Infinity Pool
            </span>
          </div>
        </div>
      </header>

      <div className="hero-rise hero-rise-delay-3 hidden justify-end px-10 pb-6 md:flex">
        <span
          className="font-mono text-xs tracking-widest uppercase"
          style={{
            color: 'var(--color-text-on-image-whisper)',
            textShadow: 'var(--shadow-text-subtle)',
          }}
        >
          {isDay ? 'Daylight · Coastal Sun' : 'Twilight · 3000K Ambience'}
        </span>
      </div>
    </div>
  );
}
