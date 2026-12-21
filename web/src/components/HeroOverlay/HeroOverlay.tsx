import { useVillaStore } from '../../store/useVillaStore';

export function HeroOverlay() {
  const hasEntered = useVillaStore((s) => s.hasEnteredExperience);
  const enterExperience = useVillaStore((s) => s.enterExperience);

  if (hasEntered) return null;

  return (
    <div
      aria-label="Opening title"
      className="pointer-events-none fixed inset-x-0 bottom-20 flex flex-col items-center px-5 text-center select-none md:bottom-24 md:items-start md:px-9 md:text-left"
      style={{ zIndex: 'calc(var(--z-hud-navigation) - 2)' }}
    >
      <div
        className="pointer-events-none max-w-xl"
        style={{
          textShadow: '0 2px 26px rgba(11,14,20,0.82)',
        }}
      >
        <p
          className="font-mono text-[11px] font-medium tracking-[0.22em] uppercase"
          style={{ color: 'var(--color-text-accent-gold)' }}
        >
          Coastal Residence · Private Buyout
        </p>
        <h1
          className="font-display mt-1.5 font-medium tracking-[0.03em] md:whitespace-nowrap"
          style={{
            fontSize: 'clamp(2.35rem, 4.8vw, 4rem)',
            lineHeight: 1.02,
            color: 'var(--color-text-primary)',
          }}
        >
          Luxury Modern Villa
        </h1>
        <p
          className="mt-2 text-sm font-normal"
          style={{ color: 'rgba(247, 243, 236, 0.86)' }}
        >
          Three levels · Infinity pool · Interactive real-time 3D walkthrough
        </p>
        <div className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <button
            type="button"
            onClick={() => enterExperience()}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase transition hover:brightness-105"
            style={{
              background: 'var(--color-brand-palette-warm-ivory)',
              color: 'var(--color-text-inverse)',
            }}
          >
            Explore in 3D
          </button>
          <button
            type="button"
            onClick={() => {
              enterExperience();
              useVillaStore.getState().toggleBooking(true);
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase transition hover:brightness-110"
            style={{
              background: 'var(--color-brand-palette-amber-wood)',
              color: 'var(--color-text-inverse)',
            }}
          >
            Book Private Stay
          </button>
        </div>
      </div>
    </div>
  );
}
