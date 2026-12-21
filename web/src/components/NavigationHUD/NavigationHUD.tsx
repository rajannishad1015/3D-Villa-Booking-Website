import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  Layers,
  Map,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import type { LoadedContracts } from '../../lib/loadContracts';
import { useVillaStore } from '../../store/useVillaStore';
import type { FloorLevel, LightingPreset } from '../../types/contracts';

interface NavigationHUDProps {
  contracts: LoadedContracts;
  onResetCamera: () => void;
}

const SHORT_LABELS: Record<string, string> = {
  ZONE_EXTERIOR_HERO: 'Exterior',
  ZONE_POOL_DECK: 'Pool',
  ZONE_LIVING_ROOM: 'Living',
  ZONE_KITCHEN_DINING: 'Kitchen',
  ZONE_MASTER_BEDROOM: 'Bedroom',
  ZONE_TERRACE_PAVILION: 'Terrace',
  ZONE_ARCHITECTURAL_OVERVIEW: 'Aerial',
};

const CTRL_STATE =
  'transition hover:opacity-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-accent-gold)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--color-surfaces-canvas-backdrop)] disabled:cursor-not-allowed disabled:opacity-50';

function syncQuery(key: string, val: string): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.searchParams.set(key, val);
  window.history.replaceState(null, '', url.toString());
}

export function NavigationHUD({ contracts, onResetCamera }: NavigationHUDProps) {
  const zones = contracts.objectMapping.zones;
  const activeZoneId = useVillaStore((s) => s.activeZoneId);
  const setActiveZone = useVillaStore((s) => s.setActiveZone);
  const lightingPreset = useVillaStore((s) => s.lightingPreset);
  const setLightingPreset = useVillaStore((s) => s.setLightingPreset);
  const isFloorPlanOpen = useVillaStore((s) => s.isFloorPlanOpen);
  const toggleFloorPlan = useVillaStore((s) => s.toggleFloorPlan);
  const isBookingOpen = useVillaStore((s) => s.isBookingOpen);
  const toggleBooking = useVillaStore((s) => s.toggleBooking);
  const hasEntered = useVillaStore((s) => s.hasEnteredExperience);
  const enterExperience = useVillaStore((s) => s.enterExperience);
  const exitToHero = useVillaStore((s) => s.exitToHero);
  const animationStates = useVillaStore((s) => s.animationStates);
  const setAnimationState = useVillaStore((s) => s.setAnimationState);
  const sofaExplodeProgress = useVillaStore((s) => s.sofaExplodeProgress);
  const setSofaExplodeProgress = useVillaStore((s) => s.setSofaExplodeProgress);
  const loadedChunks = useVillaStore((s) => s.loadedChunks);

  const [controlsOpen, setControlsOpen] = useState(false);

  const activeIdx = Math.max(
    0,
    zones.findIndex((z) => z.zoneId === activeZoneId),
  );

  const goToZone = (zoneId: string, floor: FloorLevel) => {
    enterExperience();
    setActiveZone(zoneId, floor);
    syncQuery('zone', zoneId);
  };

  const stepZone = (delta: number) => {
    const next = zones[(activeIdx + delta + zones.length) % zones.length];
    if (next) goToZone(next.zoneId, next.floor);
  };

  const selectLighting = (preset: LightingPreset) => {
    setLightingPreset(preset);
    syncQuery('lighting', preset);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') {
        const next = zones[(activeIdx + 1) % zones.length];
        if (next) {
          enterExperience();
          setActiveZone(next.zoneId, next.floor);
          syncQuery('zone', next.zoneId);
        }
      } else if (e.key === 'ArrowLeft') {
        const prev = zones[(activeIdx - 1 + zones.length) % zones.length];
        if (prev) {
          enterExperience();
          setActiveZone(prev.zoneId, prev.floor);
          syncQuery('zone', prev.zoneId);
        }
      } else if (e.key === 'Escape') {
        toggleFloorPlan(false);
        toggleBooking(false);
        setControlsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, enterExperience, setActiveZone, toggleBooking, toggleFloorPlan, zones]);

  const garageOpen = animationStates.ANIM_GarageDoor_Open === 'OPEN';
  const glassOpen = animationStates.ANIM_SlidingGlass_Open === 'OPEN';
  const isDay = lightingPreset === 'daylight';
  const allLoaded =
    Object.keys(loadedChunks).length >= contracts.projectConfig.assetDeliveryStrategy.chunks.length;

  return (
    <div
      className="pointer-events-none fixed inset-0 flex flex-col justify-between select-none"
      style={{ zIndex: 'var(--z-hud-navigation)' }}
    >
      <div className="flex items-center justify-between gap-3 px-5 py-4 md:px-10 md:py-5">
        <button
          type="button"
          onClick={() => {
            if (hasEntered) {
              exitToHero();
            } else {
              goToZone('ZONE_EXTERIOR_HERO', 'EXTERIOR');
            }
          }}
          className={`pointer-events-auto inline-flex cursor-pointer flex-col items-start text-left hover:opacity-90 ${CTRL_STATE} ${
            hasEntered ? 'hud-glass rounded-full px-4 py-2' : 'rounded-[var(--radius-sm)] bg-transparent px-1 py-0.5'
          }`}
          style={{
            color: 'var(--color-text-primary)',
            textShadow: hasEntered ? 'none' : 'var(--shadow-text-subtle)',
          }}
          aria-label={hasEntered ? 'Return to Cinema Hero' : 'Go to Exterior Hero view'}
        >
          <span className="inline-flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: 'var(--color-text-accent-gold)' }}
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium tracking-widest uppercase">
              Luxury Villa
            </span>
          </span>
          {!hasEntered ? (
            <span
              className="mt-0.5 pl-3.5 font-mono text-xs tracking-wider uppercase"
              style={{ color: 'var(--color-text-on-image-muted)' }}
            >
              3,000 sq ft
            </span>
          ) : null}
        </button>

        <div
          className="hud-glass pointer-events-auto flex items-center gap-0.5 rounded-full p-1"
          style={{ borderColor: 'var(--color-capsule-border)' }}
        >
          <button
            type="button"
            onClick={() => {
              enterExperience();
              toggleFloorPlan();
            }}
            aria-pressed={isFloorPlanOpen}
            className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-white/10 ${CTRL_STATE}`}
            style={{
              background: isFloorPlanOpen ? 'var(--color-brand-palette-warm-ivory)' : 'transparent',
              color: isFloorPlanOpen ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
            }}
          >
            <Map className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Floor Plan</span>
          </button>

          <button
            type="button"
            onClick={() => {
              enterExperience();
              setControlsOpen((v) => !v);
            }}
            aria-pressed={controlsOpen}
            className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-white/10 ${CTRL_STATE}`}
            style={{
              background: controlsOpen ? 'var(--color-brand-palette-warm-ivory)' : 'transparent',
              color: controlsOpen ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
            }}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Controls</span>
          </button>

          <span
            className="mx-1 h-4 w-px"
            style={{ background: 'var(--color-hairline-light)' }}
            aria-hidden="true"
          />

          <div role="group" aria-label="Lighting mode" className="inline-flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => selectLighting('daylight')}
              aria-pressed={isDay}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-white/10 ${CTRL_STATE}`}
              style={{
                background: isDay ? 'var(--color-brand-palette-warm-ivory)' : 'transparent',
                color: isDay ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
              }}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Day</span>
            </button>
            <button
              type="button"
              onClick={() => selectLighting('twilight')}
              aria-pressed={!isDay}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-white/10 ${CTRL_STATE}`}
              style={{
                background: !isDay ? 'var(--color-brand-palette-warm-ivory)' : 'transparent',
                color: !isDay ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
              }}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Night</span>
            </button>
          </div>

          {hasEntered ? (
            <>
              <span
                className="mx-1 hidden h-4 w-px sm:inline-block"
                style={{ background: 'var(--color-hairline-light)' }}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={onResetCamera}
                aria-label="Reset camera view"
                className={`hidden h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full hover:bg-white/10 sm:inline-flex ${CTRL_STATE}`}
                style={{ color: 'var(--color-text-secondary)' }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => {
            enterExperience();
            setControlsOpen(false);
            toggleBooking(true);
          }}
          aria-pressed={isBookingOpen}
          className={`pointer-events-auto inline-flex min-h-[38px] cursor-pointer items-center rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase hover:brightness-105 ${CTRL_STATE}`}
          style={{
            background: 'var(--color-brand-palette-warm-ivory)',
            color: 'var(--color-text-inverse)',
            boxShadow: 'var(--shadow-pill)',
          }}
        >
          Book Stay
        </button>
      </div>

      {controlsOpen ? (
        <aside
          aria-label="Interactive villa controls"
          className="hud-glass-elevated pointer-events-auto fixed top-18 right-4 flex w-64 flex-col gap-3 rounded-[var(--radius-lg)] p-4 md:top-20 md:right-7"
          style={{ zIndex: 'var(--z-inspector-drawer)' }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-mono text-xs font-medium tracking-wider uppercase"
              style={{ color: 'var(--color-text-accent-gold)' }}
            >
              Doors &amp; Sofa
            </span>
            <button
              type="button"
              onClick={() => setControlsOpen(false)}
              aria-label="Close controls"
              className={`cursor-pointer rounded-full p-1 hover:bg-white/10 ${CTRL_STATE}`}
              style={{ color: 'var(--color-text-secondary)' }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setAnimationState('ANIM_GarageDoor_Open', garageOpen ? 'CLOSED' : 'OPEN')
            }
            aria-pressed={garageOpen}
            className={`flex cursor-pointer items-center justify-between rounded-[var(--radius-md)] px-3 py-2 text-xs font-medium hover:brightness-110 ${CTRL_STATE}`}
            style={{
              background: garageOpen ? 'var(--color-accent-tint)' : 'var(--color-chip-surface-subtle)',
              border: `1px solid ${garageOpen ? 'var(--color-surfaces-hud-border-active)' : 'var(--color-surfaces-hud-border-subtle)'}`,
              color: 'var(--color-text-primary)',
            }}
          >
            <span className="inline-flex items-center gap-2">
              <DoorOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Garage Door
            </span>
            <span
              className="font-mono text-xs tracking-wider uppercase"
              style={{ color: 'var(--color-text-accent-gold)' }}
            >
              {garageOpen ? 'Open' : 'Closed'}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setAnimationState('ANIM_SlidingGlass_Open', glassOpen ? 'CLOSED' : 'OPEN')
            }
            aria-pressed={glassOpen}
            className={`flex cursor-pointer items-center justify-between rounded-[var(--radius-md)] px-3 py-2 text-xs font-medium hover:brightness-110 ${CTRL_STATE}`}
            style={{
              background: glassOpen ? 'var(--color-accent-tint)' : 'var(--color-chip-surface-subtle)',
              border: `1px solid ${glassOpen ? 'var(--color-surfaces-hud-border-active)' : 'var(--color-surfaces-hud-border-subtle)'}`,
              color: 'var(--color-text-primary)',
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Sliding Glass
            </span>
            <span
              className="font-mono text-xs tracking-wider uppercase"
              style={{ color: 'var(--color-text-accent-gold)' }}
            >
              {glassOpen ? 'Open' : 'Closed'}
            </span>
          </button>

          <div className="flex flex-col gap-1.5 pt-1">
            <div className="flex items-center justify-between text-xs tabular-nums">
              <label htmlFor="sofa-explode-slider" style={{ color: 'var(--color-text-primary)' }}>
                Sofa Breakdown
              </label>
              <span className="font-mono text-xs" style={{ color: 'var(--color-text-accent-gold)' }}>
                {Math.round(sofaExplodeProgress * 100)}%
              </span>
            </div>
            <input
              id="sofa-explode-slider"
              aria-label="Sofa Breakdown percentage"
              type="range"
              min={0}
              max={100}
              value={Math.round(sofaExplodeProgress * 100)}
              onChange={(e) => {
                enterExperience();
                setSofaExplodeProgress(Number(e.target.value) / 100);
                if (activeZoneId !== 'ZONE_LIVING_ROOM' && Number(e.target.value) > 5) {
                  goToZone('ZONE_LIVING_ROOM', 'GROUND');
                }
              }}
              className={`w-full cursor-pointer accent-[var(--color-brand-palette-amber-wood)] ${CTRL_STATE}`}
            />
          </div>
        </aside>
      ) : null}

      <div className="flex flex-col items-center gap-2 px-3 pb-4 md:pb-6">
        {!allLoaded && hasEntered ? (
          <span
            className="hud-glass rounded-full px-3 py-1 font-mono text-xs tracking-wider uppercase"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Loading interior rooms...
          </span>
        ) : null}

        <nav
          aria-label="Villa rooms and views"
          className="hud-glass pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5"
          style={{ overscrollBehaviorX: 'contain' }}
        >
          <button
            type="button"
            onClick={() => stepZone(-1)}
            aria-label="Previous room"
            className={`hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 sm:inline-flex ${CTRL_STATE}`}
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          {zones.map((zone) => {
            const active = hasEntered && zone.zoneId === activeZoneId;
            return (
              <button
                key={zone.zoneId}
                type="button"
                onClick={() => goToZone(zone.zoneId, zone.floor)}
                aria-current={active ? 'location' : undefined}
                className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-white/10 ${CTRL_STATE}`}
                style={{
                  background: active ? 'var(--color-brand-palette-warm-ivory)' : 'transparent',
                  color: active ? 'var(--color-text-inverse)' : 'var(--color-text-on-image-muted)',
                }}
              >
                {SHORT_LABELS[zone.zoneId] ?? zone.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => stepZone(1)}
            aria-label="Next room"
            className={`hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 sm:inline-flex ${CTRL_STATE}`}
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>
  );
}
