import { describe, expect, it, beforeEach } from 'vitest';
import { useVillaStore } from '../../store/useVillaStore';

describe('useVillaStore', () => {
  beforeEach(() => {
    useVillaStore.setState({
      loadingProgress: 0,
      hasEnteredExperience: false,
      activeZoneId: 'ZONE_EXTERIOR_HERO',
      activeFloor: 'EXTERIOR',
      lightingPreset: 'twilight',
      sofaExplodeProgress: 0,
      selectedSofaSubcomponent: null,
      isComponentShowcaseOpen: false,
    });
  });

  it('keeps loading progress monotonic and clamped to 100', () => {
    useVillaStore.getState().setLoadingProgress(40, 'Loading shell');
    useVillaStore.getState().setLoadingProgress(25, 'Should not regress');
    expect(useVillaStore.getState().loadingProgress).toBe(40);
    useVillaStore.getState().setLoadingProgress(150, 'Complete');
    expect(useVillaStore.getState().loadingProgress).toBe(100);
  });

  it('clamps sofa explode progress and resets state on close', () => {
    useVillaStore.getState().setComponentShowcaseOpen(true);
    useVillaStore.getState().setSofaExplodeProgress(1.6);
    expect(useVillaStore.getState().sofaExplodeProgress).toBe(1);
    useVillaStore.getState().setSelectedSofaSubcomponent('MESH_Sofa_SeatCushions');
    useVillaStore.getState().setComponentShowcaseOpen(false);
    expect(useVillaStore.getState().sofaExplodeProgress).toBe(0);
    expect(useVillaStore.getState().selectedSofaSubcomponent).toBeNull();
  });

  it('switches lightingPreset cleanly between daylight and twilight', () => {
    expect(useVillaStore.getState().lightingPreset).toBe('twilight');
    useVillaStore.getState().setLightingPreset('daylight');
    expect(useVillaStore.getState().lightingPreset).toBe('daylight');
    useVillaStore.getState().setLightingPreset('twilight');
    expect(useVillaStore.getState().lightingPreset).toBe('twilight');
  });

  it('mutually excludes Booking drawer and Floor Plan drawer', () => {
    useVillaStore.getState().toggleFloorPlan(true);
    expect(useVillaStore.getState().isFloorPlanOpen).toBe(true);
    useVillaStore.getState().toggleBooking(true);
    expect(useVillaStore.getState().isBookingOpen).toBe(true);
    expect(useVillaStore.getState().isFloorPlanOpen).toBe(false);
    useVillaStore.getState().toggleBooking(false);
    expect(useVillaStore.getState().isBookingOpen).toBe(false);
  });
});
