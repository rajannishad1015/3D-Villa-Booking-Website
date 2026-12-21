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
      {/* Editorial Masthead anchored cleanly in the open upper-left sky — 0% overlap on villa */}
      <header className="px-6 pt-18 md:px-10 md:pt-[4.6rem]">
        <div
          className="max-w-lg"
          style={{
            textShadow: isDay
              ? '0 2px 22px rgba(14, 24, 38, 0.56)'
              : '0 2px 26px rgba(11, 14, 20, 0.7)',
          }}
        >
          <div className="hero-rise flex items-center gap-3">
            <span
              className="h-px w-8"
              style={{ background: isDay ? 'rgba(247, 243, 236, 0.92)' : 'var(--color-text-accent-gold)', opacity: 0.9 }}
              aria-hidden="true"
            />
            <p
              className="font-mono text-[10px] font-medium tracking-[0.26em] uppercase"
              style={{ color: isDay ? '#FFFFFF' : 'var(--color-text-accent-gold)' }}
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

          <div className="hero-rise hero-rise-delay-2 mt-3.5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => enterExperience()}
              className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition hover:scale-[1.02] hover:brightness-105"
              style={{
                background: 'var(--color-brand-palette-warm-ivory)',
                color: 'var(--color-text-inverse)',
                boxShadow: '0 10px 30px rgba(11, 14, 20, 0.28)',
              }}
            >
              <span>Explore in 3D</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span
              className="hidden rounded-full px-3 py-1 font-mono text-[9px] tracking-[0.2em] uppercase backdrop-blur-md sm:inline"
              style={{
                background: isDay ? 'rgba(14, 22, 34, 0.38)' : 'rgba(11, 14, 20, 0.42)',
                border: '1px solid rgba(243, 229, 208, 0.18)',
                color: 'rgba(247, 243, 236, 0.92)',
              }}
            >
              3 Levels · Infinity Pool
            </span>
          </div>
        </div>
      </header>

      {/* Quiet bottom-right ambient lighting whisper (desktop only, gallery calm) */}
      <div className="hero-rise hero-rise-delay-3 hidden justify-end px-10 pb-6 md:flex">
        <span
          className="font-mono text-[10px] tracking-[0.22em] uppercase"
          style={{
            color: 'rgba(247, 243, 236, 0.62)',
            textShadow: '0 1px 10px rgba(11,14,20,0.65)',
          }}
        >
          {isDay ? 'Daylight · Coastal Sun' : 'Twilight · 3000K Ambience'}
        </span>
      </div>
    </div>
  );
}
