# Frontend & 3D Web Application Architecture
**Document Owner:** Frontend Architect  
**Consumer:** Agent 2  
**Tech Stack Baseline:** React 19 + TypeScript (Strict) + Vite 6 + Three.js / React Three Fiber + Zustand + Tailwind CSS v4 (`ADR-004`)

---

## 1. Canonical Application Folder Structure (`web/`)

```text
web/
├── public/
│   ├── decoders/
│   │   ├── draco/                  # Self-hosted Draco WASM decoders
│   │   └── basis/                  # Self-hosted KTX2 Basis Universal transcoder
│   └── env/                        # Twilight & Daylight 1K HDRI environment maps
├── scripts/
│   ├── validate-contracts.ts       # Validates contracts/*.json against schemas
│   └── validate-glb-contract.ts    # Programmatically inspects active .glb vs object-mapping.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── types/
│   │   └── contracts.ts            # Strict TypeScript interfaces matching contracts/schemas/*.json
│   ├── store/
│   │   └── useVillaStore.ts        # Zustand store (zone, floor, lighting, hotspot, sofaExplode, gpuTier)
│   ├── engine/
│   │   ├── SceneLoader.tsx         # Staged GLB loader + node resolver + GPU disposal
│   │   ├── LightingRig.tsx         # Twilight/Daylight HDRI, key light, emissive controller
│   │   ├── PoolReflector.tsx       # Tier-aware planar reflection + water ripple shader
│   │   ├── PostProcessingRig.tsx   # Tier-aware Selective Bloom & SMAA
│   │   ├── CameraRig.tsx           # Damped zone flights, waypoint clearance & orbit clamps
│   │   ├── InteractionManager.tsx  # INT_* raycasting & AnimationMixer controller
│   │   └── gpuTierDetector.ts      # Hardware detection -> HIGH | MEDIUM | LOW | FALLBACK_STATIC
│   ├── components/
│   │   ├── ViewportCanvas/         # UI_CMP_3DViewportCanvas + WebGLErrorBoundary + StaticFallback
│   │   ├── LoadingScreen/          # UI_CMP_LoadingScreen
│   │   ├── HeroOverlay/            # UI_CMP_HeroOverlay
│   │   ├── NavigationHUD/          # UI_CMP_NavigationHUD
│   │   ├── InteractiveFloorPlan/   # UI_CMP_InteractiveFloorPlan + 3 inline SVG plans
│   │   ├── HotspotInspector/       # UI_CMP_HotspotInspector (3D projected pins + detail drawer)
│   │   └── ComponentShowcase/      # UI_CMP_ComponentShowcasePanel (Exploded Sofa & materials)
│   ├── styles/
│   │   └── tokens.css              # Generated CSS variables strictly from contracts/design-tokens.json
│   └── tests/
│       ├── unit/                   # Vitest unit tests (store, camera bounds, contract parsers)
│       └── e2e/                    # Playwright real-browser WebGL & fallback verification specs
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## 2. Core TypeScript State Contract (`useVillaStore.ts`)

```ts
export type GpuTier = 'HIGH' | 'MEDIUM' | 'LOW' | 'FALLBACK_STATIC';
export type LightingPreset = 'twilight' | 'daylight';
export type FloorLevel = 'EXTERIOR' | 'GROUND' | 'FIRST' | 'TERRACE' | 'ALL';

export interface VillaState {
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
  showHotspots: boolean;
  activeHotspotId: string | null;
  isComponentShowcaseOpen: boolean;
  sofaExplodeProgress: number;
  selectedSofaSubcomponent: string | null;
  animationStates: Record<string, 'CLOSED' | 'OPEN' | 'PLAYING'>;
  webglError: string | null;
}
```

---

## 3. Error Boundary & URL Synchronization
- Wrap `<Canvas>` in a dedicated `WebGLErrorBoundary` catching runtime shader/context failures and seamlessly mounting the Static Architectural Fallback Gallery without crashing the HUD.
- Synchronize `activeZoneId` and `lightingPreset` to URL query parameters (`?zone=ZONE_LIVING_ROOM&lighting=twilight`) using `history.replaceState` so views are deep-linkable without triggering page reloads or WebGL context teardown.
