import { create } from 'zustand';
import type { FloorLevel, GpuTier, LightingPreset } from '../types/contracts';

export type AnimationPlayState = 'CLOSED' | 'OPEN' | 'PLAYING';

export interface VillaStoreState {
  activeAssetVersion: string;
  gpuTier: GpuTier;
  gpuTierOverride: GpuTier | null;
  loadingProgress: number;
  loadingStage: string;
  isShellReady: boolean;
  loadedChunks: Record<string, boolean>;
  hasEnteredExperience: boolean;
  activeZoneId: string;
  activeFloor: FloorLevel;
  lightingPreset: LightingPreset;
  isFloorPlanOpen: boolean;
  isBookingOpen: boolean;
  showHotspots: boolean;
  activeHotspotId: string | null;
  isComponentShowcaseOpen: boolean;
  sofaExplodeProgress: number;
  selectedSofaSubcomponent: string | null;
  animationStates: Record<string, AnimationPlayState>;
  webglError: string | null;

  setAssetVersion: (version: string) => void;
  setGpuTier: (tier: GpuTier) => void;
  setGpuTierOverride: (tier: GpuTier | null) => void;
  setLoadingProgress: (progress: number, stage: string) => void;
  markChunkLoaded: (chunkName: string) => void;
  setShellReady: (ready: boolean) => void;
  enterExperience: () => void;
  exitToHero: () => void;
  setActiveZone: (zoneId: string, floor?: FloorLevel) => void;
  setActiveFloor: (floor: FloorLevel) => void;
  setLightingPreset: (preset: LightingPreset) => void;
  toggleFloorPlan: (open?: boolean) => void;
  toggleBooking: (open?: boolean) => void;
  setShowHotspots: (show: boolean) => void;
  setActiveHotspot: (hotspotId: string | null) => void;
  setComponentShowcaseOpen: (open: boolean) => void;
  setSofaExplodeProgress: (progress: number) => void;
  setSelectedSofaSubcomponent: (nodeName: string | null) => void;
  setAnimationState: (clipName: string, state: AnimationPlayState) => void;
  setWebglError: (err: string | null) => void;
}

export const useVillaStore = create<VillaStoreState>((set) => ({
  activeAssetVersion: '1.1.1',
  gpuTier: 'HIGH',
  gpuTierOverride: null,
  loadingProgress: 0,
  loadingStage: 'Initializing spatial engine...',
  isShellReady: false,
  loadedChunks: {},
  hasEnteredExperience: false,
  activeZoneId: 'ZONE_EXTERIOR_HERO',
  activeFloor: 'EXTERIOR',
  lightingPreset: 'twilight',
  isFloorPlanOpen: false,
  isBookingOpen: false,
  showHotspots: true,
  activeHotspotId: null,
  isComponentShowcaseOpen: false,
  sofaExplodeProgress: 0,
  selectedSofaSubcomponent: null,
  animationStates: {},
  webglError: null,

  setAssetVersion: (version) => set({ activeAssetVersion: version }),
  setGpuTier: (tier) => set({ gpuTier: tier }),
  setGpuTierOverride: (tier) => set({ gpuTierOverride: tier }),
  setLoadingProgress: (progress, stage) =>
    set((s) => ({
      loadingProgress: Math.max(s.loadingProgress, Math.min(100, progress)),
      loadingStage: stage,
    })),
  markChunkLoaded: (chunkName) =>
    set((s) => ({ loadedChunks: { ...s.loadedChunks, [chunkName]: true } })),
  setShellReady: (ready) => set({ isShellReady: ready }),
  enterExperience: () => set({ hasEnteredExperience: true }),
  exitToHero: () =>
    set({
      hasEnteredExperience: false,
      activeZoneId: 'ZONE_EXTERIOR_HERO',
      activeFloor: 'EXTERIOR',
      isFloorPlanOpen: false,
      isBookingOpen: false,
    }),
  setActiveZone: (zoneId, floor) =>
    set((s) => ({
      activeZoneId: zoneId,
      activeFloor: floor ?? s.activeFloor,
      activeHotspotId: null,
    })),
  setActiveFloor: (floor) => set({ activeFloor: floor }),
  setLightingPreset: (preset) => set({ lightingPreset: preset }),
  toggleFloorPlan: (open) =>
    set((s) => ({
      isFloorPlanOpen: open === undefined ? !s.isFloorPlanOpen : open,
      isBookingOpen: open ? false : s.isBookingOpen,
    })),
  toggleBooking: (open) =>
    set((s) => ({
      isBookingOpen: open === undefined ? !s.isBookingOpen : open,
      isFloorPlanOpen: open ? false : s.isFloorPlanOpen,
    })),
  setShowHotspots: (show) => set({ showHotspots: show }),
  setActiveHotspot: (hotspotId) => set({ activeHotspotId: hotspotId }),
  setComponentShowcaseOpen: (open) =>
    set((s) => ({
      isComponentShowcaseOpen: open,
      sofaExplodeProgress: open ? s.sofaExplodeProgress : 0,
      selectedSofaSubcomponent: open ? s.selectedSofaSubcomponent : null,
    })),
  setSofaExplodeProgress: (progress) =>
    set({ sofaExplodeProgress: Math.max(0, Math.min(1, progress)) }),
  setSelectedSofaSubcomponent: (nodeName) => set({ selectedSofaSubcomponent: nodeName }),
  setAnimationState: (clipName, state) =>
    set((s) => ({ animationStates: { ...s.animationStates, [clipName]: state } })),
  setWebglError: (err) => set({ webglError: err }),
}));
