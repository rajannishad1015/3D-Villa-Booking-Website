import { useVillaStore } from '../../store/useVillaStore';

export function HeroOverlay() {
  const hasEntered = useVillaStore((s) => s.hasEnteredExperience);
  const enterExperience = useVillaStore((s) => s.enterExperience);
  const isShellReady = useVillaStore((s) => s.isShellReady);

  if (hasEntered || !isShellReady) return null;

  return (
    <div
      aria-label="Opening title"
      className="pointer-events-none fixed inset-x-0 bottom-20 flex flex-col items-center px-5 text-center md:bottom-24 md:items-start md:px-8 md:text-left"
      style={{ zIndex: 'calc(var(--z-hud-navigation) - 2)' }}
    >
      <div
        className="pointer-events-none max-w-xl"
        style={{
          textShadow: '0 2px 24px rgba(11,14,20,0.85)',
        }}
      >
        <h1
          className="font-display font-medium tracking-[0.04em]"
          style={{
            fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)',
            lineHeight: 1.04,
            color: 'var(--color-text-primary)',
          }}
        >
          Luxury Modern Villa
        </h1>
        <p
          className="mt-1.5 text-sm font-normal"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          Three-level residence · Drag to orbit or pick a room below
        </p>
        <div className="pointer-events-auto mt-4 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
          <button
            type="button"
            onClick={() => {
              enterExperience();
              useVillaStore.getState().toggleBooking(true);
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase transition"
            style={{
              background: 'var(--color-brand-palette-amber-wood)',
              color: 'var(--color-text-inverse)',
            }}
          >
            Book Private Stay
          </button>
          <button
            type="button"
            onClick={() => {
              enterExperience();
              useVillaStore.getState().setActiveZone('ZONE_LIVING_ROOM', 'GROUND');
            }}
            className="hud-glass inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition"
            style={{
              color: 'var(--color-text-primary)',
              borderColor: 'var(--color-surfaces-hud-border-active)',
            }}
          >
            Tour Rooms
          </button>
        </div>
      </div>
    </div>
  );
}
