# Information Architecture & User Flows
**Document Owner:** Product / UX Architect  
**Consumers:** Agent 2 (Agent 1 reference for spatial camera sequencing)

---

## 1. Site Map (Single-Page Spatial Application)

The Luxury Modern Villa experience is designed as a **continuous, zero-reload Single-Page 3D Spatial Application** with URL hash/query synchronization (e.g., `/?zone=living-room&floor=ground&mode=twilight`) so specific views are shareable without tearing down the WebGL context.

```text
/ (Root Spatial Experience)
├── [State 0] Preloader Veil (UI_CMP_LoadingScreen)
├── [State 1] Opening Hero Experience (UI_CMP_HeroOverlay over live CAM_Exterior_Hero)
├── [State 2] Active Spatial Exploration
│   ├── Persistent Top/Bottom HUD (UI_CMP_NavigationHUD)
│   │   ├── Zone Quick-Switcher (Exterior, Pool, Living, Kitchen, Master Suite, Terrace, Overview)
│   │   ├── Lighting Toggle (Twilight / Daylight)
│   │   ├── Hotspot Visibility Toggle
│   │   └── Quality & Audio/Accessibility Controls
│   ├── Slide-In Multi-Level 2D Floor Plan (UI_CMP_InteractiveFloorPlan)
│   │   ├── Tab: Ground Floor (Living, Kitchen/Dining, Pool Deck, Carport)
│   │   ├── Tab: First Floor (Master Bedroom Suite, Balcony)
│   │   └── Tab: Terrace Floor (Rooftop Pavilion Lounge)
│   ├── Spatial 3D Hotspots + Architectural Detail Drawer (UI_CMP_HotspotInspector)
│   └── Modular Component Breakdown Mode (UI_CMP_ComponentShowcasePanel — e.g. Exploded Sofa)
└── [Fallback State] Non-WebGL Architectural Gallery (Static Agent 1 Previews + Room Specs)
```

---

## 2. Primary User Journey Flow

```mermaid
flowchart TD
    A[User Lands on URL] --> B{WebGL2 Supported?}
    B -->|No| FB[Render Static Architectural Showcase Fallback]
    B -->|Yes| C[UI_CMP_LoadingScreen: Stream Exterior Shell GLB]
    C --> D[UI_CMP_HeroOverlay over Live Twilight Villa]
    D -->|Click 'Explore' or Scroll| E[Interactive Exploration: ZONE_EXTERIOR_HERO]
    E --> F[Background Stream: Ground, First & Terrace Interior GLBs]
    E --> G{User Action}
    G -->|Click Zone Pill in Nav HUD| H[Smooth Camera Flight to Target Zone]
    G -->|Open Floor Plan Panel| I[Select Ground / First / Terrace -> Click Room]
    I --> H
    G -->|Click 3D Hotspot Pin| J[Focus Detail Camera + Open Hotspot Inspector Drawer]
    J -->|Click 'Inspect Assembly' on Sofa| K[Open UI_CMP_ComponentShowcasePanel + Play ANIM_Sofa_ExplodeView]
    J -->|Click 'Toggle Door' on Garage/Glass| L[Play ANIM_GarageDoor_Open / ANIM_SlidingGlass_Open]
    G -->|Toggle Twilight / Daylight| M[Swap HDRI + Recalibrate Emissive Bloom & Exposure]
    H --> G
    K -->|Exit Inspector| H
```

---

## 3. Spatial Zone-to-Floor Mapping

| Floor Level | Interactive Zones | Key Visible 3D Modules | Available Hotspots |
|---|---|---|---|
| **Exterior / Site** | `ZONE_EXTERIOR_HERO`, `ZONE_ARCHITECTURAL_OVERVIEW` | Shell, Pool/Terrace, Landscaping, Lighting Fixtures | `HS_MARBLE_FACADE`, `HS_GARAGE_DOOR` |
| **Ground Floor** | `ZONE_POOL_DECK`, `ZONE_LIVING_ROOM`, `ZONE_KITCHEN_DINING` | Living Room Set, Dining/Kitchen, Outdoor Lounge, Pool | `HS_LIVING_SOFA`, `HS_SLIDING_GLASS`, `HS_INFINITY_POOL`, `HS_LIGHTING_SYSTEM` |
| **First Floor** | `ZONE_MASTER_BEDROOM` | Master Bedroom Suite, Balcony Glazing | Architectural finishes info |
| **Terrace Floor** | `ZONE_TERRACE_PAVILION` | Rooftop Pavilion, Outdoor Terrace Lounge | Rooftop panorama & timber soffit lighting |
