# Technology Stack & System Architecture
**Document Owner:** Project Architect  
**Status:** `LOCKED` (`ADR-004`, `ADR-005`, `ADR-006`)  
**Consumers:** Agent 1 & Agent 2

---

## 1. End-to-End System Architecture

```mermaid
flowchart TB
    subgraph A1["Agent 1: Blender 3D Production (Google Antigravity)"]
        MCP[Blender MCP Runtime] --> BL[Blender 4.x Scene]
        BL --> BAKE[PBR & Cycles Lightmap Baking]
        BAKE --> EXP[glTF 2.0 Exporter + Preview Renderer]
    end

    subgraph CONTRACT["Shared SSOT Contracts & Immutable Artifacts"]
        JSON[contracts/*.json + JSON Schemas]
        REL[artifacts/blender_exports/vX.Y.Z/<br/>GLB + asset-manifest.json + previews/]
    end

    subgraph A2["Agent 2: 3D Website Frontend (TypeScript + Three.js)"]
        VAL[Programmatic GLB & Schema Validator]
        ENGINE[React Three Fiber / Three.js Engine<br/>ACESFilmic + Selective Bloom + Planar Reflections]
        STATE[Zustand Spatial State Store<br/>Active Zone, Floor, Lighting, Hotspot, Quality Tier]
        UI[Luxury HUD Components<br/>Hero, Nav, 2D Floor Plan, Hotspot Drawer, Sofa Inspector]
        FALLBACK[Static Preview WebGL Fallback]
    end

    EXP --> REL
    JSON <--> A1
    JSON <--> A2
    REL --> VAL
    VAL --> ENGINE
    STATE <--> ENGINE
    STATE <--> UI
    ENGINE -.->|Context Lost / No WebGL| FALLBACK
```

---

## 2. Recommended Technology Stack (TypeScript-First)

| Layer | Recommended Choice | Justification | Lock Status |
|---|---|---|---|
| **3D Authoring** | Blender 4.x via Blender MCP | Native glTF 2.0 export, Cycles lightmap baking, Python automation via MCP. | `LOCKED` |
| **3D Exchange Format** | glTF 2.0 Binary (`.glb`) + Draco + KTX2 | Industry standard for real-time PBR web delivery; compact payloads & GPU-compressed VRAM. | `LOCKED` |
| **Language** | **TypeScript 5.x (Strict Mode)** | Prevents runtime crashes from malformed contract JSON, camera IDs, or scene node lookups. | `LOCKED` |
| **UI Framework** | React 19 + Vite 6 | Fast HMR, clean static bundle output, optimal tree-shaking for WebGL apps without server overhead. | `LOCKED (ADR-004)` |
| **3D Web Engine** | Three.js + React Three Fiber (`@react-three/fiber`) + `@react-three/drei` + `@react-three/postprocessing` | Concept board specifies Three.js; R3F provides declarative lifecycle & automatic GPU disposal hooks. | `LOCKED (ADR-004)` |
| **State Management** | Zustand | Zero-rerender transient subscriptions (`useStore.getState()`) inside `useFrame` 60 FPS animation loops. | `LOCKED (ADR-004)` |
| **Animation & Camera** | `camera-controls` (or R3F damped rig) + GSAP / Framer Motion (UI) | Deterministic damped transitions and smooth HUD choreography with `prefers-reduced-motion` support. | `LOCKED (ADR-004)` |
| **Styling** | Tailwind CSS v4 + CSS Custom Properties generated from `contracts/design-tokens.json` | Enforces exact color/spacing token parity without runtime CSS-in-JS overhead. | `LOCKED (ADR-004)` |
| **Asset Validation & Compression** | `@gltf-transform/cli` + `ajv` (JSON Schema validator) | Automated contract verification, Draco/Meshopt compression, KTX2 transcoding, and GLB node diffing. | `LOCKED (ADR-002)` |
| **Testing & Browser QA** | Vitest + Playwright (Chromium WebGL) | Verifies TypeScript logic, contract integrity, zero console/WebGL errors, and desktop/mobile visual parity. | `LOCKED (ADR-004)` |
| **Backend / Database** | **None (Static CDN Hosting)** | No dynamic server/database requirement exists in v1 (`backendEnabled: false`). | `LOCKED (ADR-006)` |

---

## 3. Architectural Principles

1. **Zero-Allocation Render Loops:** Inside Three.js `useFrame` callbacks, reuse pre-allocated `THREE.Vector3`, `THREE.Quaternion`, and `THREE.Matrix4` objects. Never allocate React state or objects per frame.
2. **Contract-Driven Scene Binding:** Frontend code reads zone cameras, orbit bounds, hotspot anchors, and animation clip IDs exclusively from `contracts/object-mapping.json` and `asset-manifest.json`. Hardcoding Blender string literals inside UI components is forbidden.
3. **Graceful Multi-Tier Rendering:** Detect GPU capabilities at startup (`HIGH`, `MEDIUM`, `LOW`, `FALLBACK_STATIC`) and scale pixel ratio, shadow map size, planar reflections, and bloom dynamically without crashing low-end hardware.
4. **Strict Separation of 3D Scene vs. DOM HUD:** Keep all interactive controls accessible in semantic HTML/ARIA overlays synchronized with the 3D scene store, ensuring keyboard and screen-reader users can navigate every room and hotspot.
