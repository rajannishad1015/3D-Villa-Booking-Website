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

export function InteractiveFloorPlan() {
  const isOpen = useVillaStore((s) => s.isFloorPlanOpen);
  const toggleFloorPlan = useVillaStore((s) => s.toggleFloorPlan);
  const activeZoneId = useVillaStore((s) => s.activeZoneId);
  const setActiveZone = useVillaStore((s) => s.setActiveZone);
  const enterExperience = useVillaStore((s) => s.enterExperience);

  const [tab, setTab] = useState<'GROUND' | 'FIRST' | 'TERRACE'>('GROUND');

  if (!isOpen) return null;

  const rooms = FLOOR_ROOMS[tab];

  return (
    <aside
      aria-label="Interactive floor plan"
      className="hud-glass-elevated pointer-events-auto fixed top-18 left-4 w-[calc(100vw-2rem)] max-w-sm rounded-[var(--radius-lg)] p-4 md:top-20 md:left-7"
      style={{ zIndex: 'var(--z-floor-plan-panel)' }}
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase" style={{ color: 'var(--color-text-accent-gold)' }}>
          Floor Plan
        </h2>
        <button
          type="button"
          onClick={() => toggleFloorPlan(false)}
          aria-label="Close floor plan"
          className="cursor-pointer rounded-full p-1"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-3 grid grid-cols-3 gap-1 rounded-full p-1" style={{ background: 'rgba(255,255,255,0.04)' }}>
        {(['GROUND', 'FIRST', 'TERRACE'] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setTab(lvl)}
            className="cursor-pointer rounded-full py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition"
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

      <svg viewBox="0 0 316 270" className="w-full rounded-[var(--radius-md)]" style={{ background: 'rgba(11,14,20,0.65)' }}>
        {rooms.map((r) => {
          const active = activeZoneId === r.zoneId;
          return (
            <g
              key={`${tab}-${r.label}`}
              className="cursor-pointer"
              onClick={() => {
                enterExperience();
                setActiveZone(r.zoneId, r.floor);
                if (window.innerWidth < 768) toggleFloorPlan(false);
              }}
            >
              <rect
                x={r.x}
                y={r.y}
                width={r.w}
                height={r.h}
                rx={6}
                fill={active ? 'rgba(200,138,75,0.22)' : 'rgba(243,229,208,0.05)'}
                stroke={active ? '#E2B47A' : 'rgba(243,229,208,0.22)'}
                strokeWidth={active ? 1.8 : 1}
              />
              <text
                x={r.x + r.w / 2}
                y={r.y + r.h / 2 + 4}
                textAnchor="middle"
                fill={active ? '#E2B47A' : '#F7F3EC'}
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

      <p className="mt-2 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
        Click any room to jump inside.
      </p>
    </aside>
  );
}
