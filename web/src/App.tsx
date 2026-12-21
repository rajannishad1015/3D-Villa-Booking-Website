import { useEffect, useMemo, useState } from 'react';
import { useLoadedContracts } from './lib/loadContracts';
import { createEmptyRegistry } from './engine/sceneRegistry';
import { useVillaStore } from './store/useVillaStore';
import { ViewportCanvas } from './components/ViewportCanvas/ViewportCanvas';
import { CinemaHero } from './components/CinemaHero/CinemaHero';
import { HeroOverlay } from './components/HeroOverlay/HeroOverlay';
import { NavigationHUD } from './components/NavigationHUD/NavigationHUD';
import { InteractiveFloorPlan } from './components/InteractiveFloorPlan/InteractiveFloorPlan';
import { BookingDrawer } from './components/BookingDrawer/BookingDrawer';

export function App() {
  const { contracts, error } = useLoadedContracts();
  const registry = useMemo(() => createEmptyRegistry(), []);
  const setLightingPreset = useVillaStore((s) => s.setLightingPreset);
  const setActiveZone = useVillaStore((s) => s.setActiveZone);
  const enterExperience = useVillaStore((s) => s.enterExperience);
  const [resetToken, setResetToken] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lighting = params.get('lighting');
    if (lighting === 'daylight' || lighting === 'twilight') {
      setLightingPreset(lighting);
    }
    const zone = params.get('zone');
    if (zone && contracts?.objectMapping.zones.some((z) => z.zoneId === zone)) {
      const zObj = contracts.objectMapping.zones.find((z) => z.zoneId === zone);
      setActiveZone(zone, zObj?.floor);
      enterExperience();
    }
  }, [contracts, enterExperience, setActiveZone, setLightingPreset]);

  if (error) {
    return (
      <main className="flex h-full w-full items-center justify-center p-8">
        <section className="hud-glass-elevated max-w-lg rounded-[var(--radius-lg)] p-6 text-center">
          <h1 className="font-display text-2xl">Unable to Load Experience</h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            {error}
          </p>
        </section>
      </main>
    );
  }

  if (!contracts) {
    return (
      <main
        className="flex h-full w-full items-center justify-center"
        style={{ background: 'var(--color-surfaces-canvas-backdrop)' }}
      />
    );
  }

  return (
    <>
      <ViewportCanvas contracts={contracts} registry={registry} resetToken={resetToken} />
      <CinemaHero />
      <HeroOverlay />
      <InteractiveFloorPlan />
      <NavigationHUD contracts={contracts} onResetCamera={() => setResetToken((n) => n + 1)} />
      <BookingDrawer />
    </>
  );
}
