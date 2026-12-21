import { useState } from 'react';
import { X } from 'lucide-react';
import { useVillaStore } from '../../store/useVillaStore';
import type { FloorLevel } from '../../types/contracts';

interface RoomHotspot {
  zoneId: string;
  floor: FloorLevel;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const FLOOR_ROOMS: Record<'GROUND' | 'FIRST' | 'TERRACE', RoomHotspot[]> = {
  GROUND: [
    { zoneId: 'ZONE_POOL_DECK', floor: 'GROUND', label: 'Infinity Pool', x: 18, y: 180, w: 165, h: 72 },
    { zoneId: 'ZONE_KITCHEN_DINING', floor: 'GROUND', label: 'Dining & Kitchen', x: 18, y: 20, w: 165, h: 150 },
    { zoneId: 'ZONE_LIVING_ROOM', floor: 'GROUND', label: 'Living Room', x: 193, y: 20, w: 105, h: 150 },
    { zoneId: 'ZONE_EXTERIOR_HERO', floor: 'EXTERIOR', label: 'Carport', x: 193, y: 180, w: 105, h: 72 },
  ],
  FIRST: [
    { zoneId: 'ZONE_EXTERIOR_HERO', floor: 'FIRST', label: 'Upper Lounge', x: 18, y: 20, w: 112, h: 165 },
    { zoneId: 'ZONE_MASTER_BEDROOM', floor: 'FIRST', label: 'Master Suite', x: 140, y: 20, w: 158, h: 165 },
    { zoneId: 'ZONE_ARCHITECTURAL_OVERVIEW', floor: 'ALL', label: 'Glass Balcony', x: 18, y: 195, w: 280, h: 52 },
  ],
  TERRACE: [
    { zoneId: 'ZONE_TERRACE_PAVILION', floor: 'TERRACE', label: 'Rooftop Pavilion', x: 74, y: 55, w: 170, h: 135 },
    { zoneId: 'ZONE_ARCHITECTURAL_OVERVIEW', floor: 'ALL', label: 'Open Terrace Deck', x: 18, y: 20, w: 280, h: 228 },
  ],
};

const CTRL_FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-accent-gold)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--color-surfaces-canvas-backdrop)] disabled:cursor-not-allowed disabled:opacity-50';

export function InteractiveFloorPlan() {
  const isOpen = useVillaStore((s) => s.isFloorPlanOpen);
  const toggleFloorPlan = useVillaStore((s) => s.toggleFloorPlan);
  const activeZoneId = useVillaStore((s) => s.activeZoneId);
  const setActiveZone = useVillaStore((s) => s.setActiveZone);
  const enterExperience = useVillaStore((s) => s.enterExperience);

  const [tab, setTab] = useState<'GROUND' | 'FIRST' | 'TERRACE'>('GROUND');

  if (!isOpen) return null;

  const rooms = FLOOR_ROOMS[tab];

  const selectRoom = (room: RoomHotspot) => {
    enterExperience();
    setActiveZone(room.zoneId, room.floor);
    if (window.innerWidth < 768) toggleFloorPlan(false);
  };

  return (
    <aside
      aria-label="Interactive floor plan"
      className="hud-glass-elevated pointer-events-auto fixed top-18 left-4 w-[calc(100vw-2rem)] max-w-sm rounded-[var(--radius-lg)] p-4 select-none md:top-20 md:left-7"
      style={{ zIndex: 'var(--z-floor-plan-panel)' }}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2
          className="font-mono text-xs font-semibold tracking-widest uppercase"
          style={{ color: 'var(--color-text-accent-gold)' }}
        >
          Floor Plan
        </h2>
        <button
          type="button"
          onClick={() => toggleFloorPlan(false)}
          aria-label="Close floor plan"
          className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition hover:bg-white/10 active:scale-95 ${CTRL_FOCUS}`}
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Villa floor levels"
        className="mb-3 grid grid-cols-3 gap-1 rounded-full p-1"
        style={{ background: 'var(--color-chip-surface-subtle)' }}
      >
        {(['GROUND', 'FIRST', 'TERRACE'] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            role="tab"
            aria-selected={tab === lvl}
            onClick={() => setTab(lvl)}
            className={`cursor-pointer rounded-full py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:opacity-100 active:scale-[0.98] ${CTRL_FOCUS}`}
            style={{
              background: tab === lvl ? 'var(--color-surfaces-hud-glass-primary)' : 'transparent',
              color: tab === lvl ? 'var(--color-text-accent-gold)' : 'var(--color-text-secondary)',
              border: `1px solid ${tab === lvl ? 'var(--color-surfaces-hud-border-active)' : 'transparent'}`,
            }}
          >
            {lvl}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 316 270"
        className="w-full rounded-[var(--radius-md)]"
        style={{ background: 'var(--color-input-surface)' }}
      >
        {rooms.map((r) => {
          const active = activeZoneId === r.zoneId;
          return (
            <g
              key={`${tab}-${r.label}`}
              role="button"
              tabIndex={0}
              aria-label={`Jump to ${r.label}`}
              className="cursor-pointer outline-none focus-visible:opacity-90"
              onClick={() => selectRoom(r)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectRoom(r);
                }
              }}
            >
              <rect
                x={r.x}
                y={r.y}
                width={r.w}
                height={r.h}
                rx={6}
                fill={active ? 'var(--color-accent-tint-svg)' : 'var(--color-svg-room-fill)'}
                stroke={active ? 'var(--color-text-accent-gold)' : 'var(--color-svg-room-stroke)'}
                strokeWidth={active ? 1.8 : 1}
              />
              <text
                x={r.x + r.w / 2}
                y={r.y + r.h / 2 + 4}
                textAnchor="middle"
                fill={active ? 'var(--color-text-accent-gold)' : 'var(--color-text-primary)'}
                fontSize={11}
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight={active ? 600 : 500}
              >
                {r.label}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        Click any room to jump inside.
      </p>
    </aside>
  );
}
