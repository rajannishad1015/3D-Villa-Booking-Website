import { useEffect, useRef } from 'react';
import { useVillaStore } from '../../store/useVillaStore';
import './CinemaHero.css';

const TWILIGHT_SRC = '/hero/villa_hero_twilight.jpg';
const DAYLIGHT_SRC = '/hero/villa_hero_daylight.jpg';

export function CinemaHero() {
  const hasEntered = useVillaStore((s) => s.hasEnteredExperience);
  const lightingPreset = useVillaStore((s) => s.lightingPreset);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (hasEntered) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = -nx * 18;
      targetY = -ny * 10;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.045;
      curY += (targetY - curY) * 0.045;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(1.045)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [hasEntered]);

  const isDay = lightingPreset === 'daylight';

  return (
    <div
      aria-hidden={hasEntered}
      className={`fixed inset-0 overflow-hidden transition-all duration-700 ${
        hasEntered ? 'pointer-events-none opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
      }`}
      style={{
        zIndex: 'calc(var(--z-hud-navigation) - 4)',
        background: 'var(--color-surfaces-canvas-backdrop)',
        transitionTimingFunction: 'var(--ease-ui-standard)',
      }}
    >
      <div
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.045)' }}
      >
        <div className="cinema-ken-burns relative h-full w-full">
          <img
            src={TWILIGHT_SRC}
            alt=""
            decoding="async"
            fetchPriority="high"
            className={`absolute inset-0 h-full w-full object-cover object-[50%_54%] select-none transition-opacity duration-900 ${
              isDay ? 'opacity-0' : 'opacity-100'
            }`}
            style={{ transitionTimingFunction: 'var(--ease-ui-standard)' }}
            draggable={false}
          />
          <img
            src={DAYLIGHT_SRC}
            alt=""
            decoding="async"
            fetchPriority="high"
            className={`absolute inset-0 h-full w-full object-cover object-[50%_54%] select-none transition-opacity duration-900 ${
              isDay ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionTimingFunction: 'var(--ease-ui-standard)' }}
            draggable={false}
          />
        </div>
      </div>

      {!isDay ? (
        <div
          className="cinema-horizon-glow pointer-events-none absolute inset-0"
          style={{ background: 'var(--scrim-hero-horizon)' }}
        />
      ) : null}

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{ background: isDay ? 'var(--scrim-hero-top-day)' : 'var(--scrim-hero-top-night)' }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
        style={{ background: 'var(--scrim-hero-bottom)' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--scrim-hero-vignette)' }}
      />
    </div>
  );
}
