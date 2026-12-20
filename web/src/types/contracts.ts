export type GpuTier = 'HIGH' | 'MEDIUM' | 'LOW' | 'FALLBACK_STATIC';
export type LightingPreset = 'twilight' | 'daylight';
export type FloorLevel = 'EXTERIOR' | 'GROUND' | 'FIRST' | 'TERRACE' | 'ALL';

export interface ProjectConfig {
  projectId: string;
  projectName: string;
  documentationVersion: string;
  phase: string;
  activeAssetVersion: string;
  assetDeliveryStrategy: {
    mode: 'SINGLE_UNIFIED_GLB' | 'MODULAR_CHUNKED_GLB';
    chunks: string[];
  };
  featureFlags: {
    backendEnabled: boolean;
    databaseEnabled: boolean;
    authenticationEnabled: boolean;
    dayTwilightToggle: boolean;
    explodedSofaInspector: boolean;
    animatedGarageAndDoors: boolean;
    interactiveFloorPlan: boolean;
    stylizedUnbrandedVehicles: boolean;
  };
}

export interface OrbitLimits {
  minPolarDeg: number;
  maxPolarDeg: number;
  minAzimuthDeg: number;
  maxAzimuthDeg: number;
  minDistanceM: number;
  maxDistanceM: number;
}

export interface ZoneMapping {
  zoneId: string;
  label: string;
  floor: FloorLevel;
  cameraNode: string;
  targetNode: string;
  linkedUiComponent: string;
  orbitLimits: OrbitLimits;
}

export interface HotspotMapping {
  hotspotId: string;
  blenderEmpty: string;
  raycastProxy: string;
  zoneId: string;
  focusCamera: string;
  focusTarget: string;
  linkedUiComponent: string;
  linkedAnimation?: string;
  subcomponentNodes?: string[];
  materialRefs: string[];
}

export interface AnimationMapping {
  clipName: string;
  triggerType: string;
  playMode: string;
  defaultState: string;
}

export interface ObjectMapping {
  version: string;
  zones: ZoneMapping[];
  hotspots: HotspotMapping[];
  animations: AnimationMapping[];
}

export interface SceneLightingPresetConfig {
  hdriAsset: string;
  environmentIntensity: number;
  keyLightColor: string;
  keyLightIntensity: number;
  emissiveBloomIntensity: number;
  coveLedEmissiveStrength: number;
}

export interface SceneConfiguration {
  version: string;
  renderer: {
    antialias: boolean;
    powerPreference: 'high-performance' | 'low-power' | 'default';
    outputColorSpace: string;
    toneMapping: string;
    toneMappingExposure: Record<LightingPreset, number>;
    shadowMapType: string;
  };
  lightingPresets: Record<LightingPreset, SceneLightingPresetConfig>;
  postProcessing: {
    selectiveBloom: {
      enabledOnTiers: GpuTier[];
      luminanceThreshold: number;
      luminanceSmoothing: number;
      mipmapBlur: boolean;
    };
    smaa: {
      enabledOnTiers: GpuTier[];
    };
  };
  gpuTiers: {
    HIGH: GpuTierSpec;
    MEDIUM: GpuTierSpec;
    LOW: GpuTierSpec;
    FALLBACK_STATIC: {
      trigger: string;
      fallbackImagePath: string;
    };
  };
  cameraRig: {
    defaultZoneId: string;
    dampingFactor: number;
    flightDurationMs: number;
    mobileFovBoostDeg: number;
    reducedMotionInstantCut: boolean;
  };
}

export interface GpuTierSpec {
  maxPixelRatio: number;
  shadowMapSize: number;
  planarReflectionResolution: number;
  postProcessingEnabled: boolean;
  targetFps: number;
}

export interface AssetManifest {
  schemaVersion: string;
  assetVersion: string;
  exportedAt: string;
  blenderVersion: string;
  deliveryMode: 'SINGLE_UNIFIED_GLB' | 'MODULAR_CHUNKED_GLB';
  files: Array<{
    role: string;
    path: string;
    sha256: string;
    sizeBytes: number;
  }>;
  metrics: {
    triangleCount: number;
    meshCount: number;
    drawCallEstimate: number;
    materialCount: number;
    estimatedVramMB: number;
    boundingBoxMeters: { width: number; height: number; depth: number };
  };
  cameras: Array<{
    name: string;
    targetEmpty: string;
    fovVerticalDeg: number;
    near: number;
    far: number;
  }>;
  animations: Array<{
    name: string;
    durationSec: number;
    fps: number;
    mode: string;
    affectedNodes: string[];
  }>;
  interactiveElements: Array<{
    nodeName: string;
    type: 'raycast_target' | 'hotspot_anchor';
    linkedHotspot?: string;
    linkedAnimation?: string;
  }>;
}
