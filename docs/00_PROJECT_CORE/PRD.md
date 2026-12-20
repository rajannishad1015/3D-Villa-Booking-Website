# Product Requirements Document (PRD)
**Project:** Luxury Modern Villa — 3D Interactive Web Experience  
**Document Owner:** Project Lead / Architect  
**Consumers:** Agent 1 (Blender 3D Production) & Agent 2 (3D Website Development)  
**Status:** Approved & Locked (`v1.0.0` — Stage 0 ADRs Locked in `DECISIONS.md`)

---

## 1. Product Vision & Overview
This project delivers a high-craft, real-time **3D Interactive Web Experience** showcasing a contemporary twilight-lit **Luxury Modern Villa**. Unlike a static architectural render gallery, users explore an actual, modularly modeled three-level villa in the browser—transitioning smoothly between exterior vistas, pool deck views, furnished interior rooms, and an interactive multi-floor plan switcher while inspecting architectural materials and modular furniture assemblies.

The product is engineered using a strict **Two-Agent AI Production Pipeline** running inside **Google Antigravity**:
- **Agent 1 (Blender 3D Production Agent)** creates, optimizes, light-bakes, validates, and exports the real 3D villa assets via **Blender MCP**.
- **Agent 2 (3D Website Development Agent)** consumes those verified assets strictly through `contracts/` and `artifacts/blender_exports/`, building a responsive Three.js / React Three Fiber web application in TypeScript.

---

## 2. Core Project Objectives
1. **Visual Excellence at Real-Time Speed:** Preserve the twilight blue-hour architectural mood, warm recessed linear LED cove lighting, veined white marble pillars, floor-to-ceiling glazing, and glossy pool/terrace reflections at **60 FPS on desktop** and **30–60 FPS on modern mobile devices**.
2. **Modular Architectural Craft:** Model the villa across clean, reusable 3D assemblies (Shell, Pool/Terrace, Landscaping, Living Room with decomposed Sofa, Kitchen/Dining, Master Bedroom, Outdoor Lounge, Lighting Fixtures) so individual components can be inspected or upgraded independently.
3. **Zero-Friction Spatial Exploration:** Enable intuitive navigation across all three levels—**Ground Floor**, **First Floor**, and **Terrace Floor**—via guided camera flights, constrained orbit controls, clickable 3D hotspots, and a synchronized 2D interactive floor plan.
4. **Contract-Driven Multi-Agent Execution:** Eliminate assumption drift between Blender and WebGL through immutable versioned asset releases, validated JSON contracts, and automated inspection gates.

---

## 3. Spatial & Architectural Scope

### 3.1 Three-Level Villa Program
- **Exterior & Hardscape:** Reflective infinity pool with water-edge lighting, glossy large-format marble terrace deck, recessed planter beds with architectural uplighting, two-car covered carport with wood-slat garage door, perimeter driveway, tropical palms, and courtyard feature tree.
- **Ground Floor (Concept Ref: 1,250 sq.ft | See `ADR-003` for canonical metric scale):**
  - Double-height glazed Living Room (decomposed modular Sofa set, wall-mounted TV unit, coffee table, feature chandelier).
  - Contemporary Dining Area & Kitchen Island.
  - Poolside Outdoor Lounge & sliding glass threshold.
  - Covered two-car carport & utility access.
- **First Floor (Concept Ref: 1,100 sq.ft):**
  - Cantilevered Master Bedroom Suite overlooking the pool deck.
  - Glass-balustrade wraparound balcony with recessed fascia LED strips.
  - Upper lounge corridor & bathroom volume.
- **Terrace Floor (Concept Ref: 650 sq.ft):**
  - Cantilevered rooftop timber-soffit pavilion with slatted clerestory privacy screen.
  - Rooftop outdoor seating lounge and twilight panoramic vantage point.

### 3.2 Explicitly Out of Scope (v1.0)
- Backend database, user accounts, login/authentication, or payment flows (`contracts/project-config.json` -> `backendEnabled: false`).
- Branded third-party vehicle logos or copyrighted real-estate branding (strictly forbidden per Rule 2).
- Real-time raytracing / WebGPU-only features that break standard WebGL2 browsers.
- Multi-user real-time chat or collaborative avatars.
- Fabricated testimonials, property pricing, square-footage legal warranties, or invented developer bios.

---

## 4. Target Audience & Primary Use Cases
1. **Architectural & Real-Estate Showcase Visitors (Desktop & Mobile):** Explore the twilight exterior, step inside key rooms via the floor plan, toggle lighting moods, and inspect finishes without installing plugins.
2. **Interior & Material Enthusiasts:** Click spatial hotspots (e.g., Living Room Sofa, Calacatta Marble Facade, Infinity Pool) to inspect modular subcomponents and PBR material breakdowns.
3. **Technical Reviewers / Stakeholders:** Evaluate frame pacing, responsive behavior, accessibility fallbacks, and clean Blender-to-WebGL pipeline fidelity.

---

## 5. Assumptions & Constraints

### Assumptions
- Users access the site on modern evergreen browsers supporting WebGL2 (with static high-resolution preview fallback for non-WebGL or software-rasterizer devices).
- Agent 1 operates inside an active Google Antigravity environment connected to a working Blender MCP instance.
- All copy, branding titles, and property specs beyond structural visual descriptions remain marked with `[PLACEHOLDER: ...]` tokens until real client copy is approved.

### Constraints
- **GPU & Network Discipline:** Initial interactive load must remain lightweight; uncompressed GPU VRAM must stay strictly within `docs/10_TESTING_AND_QUALITY/PERFORMANCE_AND_GPU_BUDGETS.md`.
- **Look-Dev Parity:** Unbaked Blender procedural shaders do not survive glTF 2.0 export; all procedural effects must be baked to PBR textures or lightmaps.
- **Documentation First:** No code or Blender modeling begins until relevant ADRs in `DECISIONS.md` are locked and Agent 1 completes live MCP introspection.

---

## 6. Upstream & Downstream References
- Detailed Requirements & Acceptance Criteria: `docs/01_PRODUCT_REQUIREMENTS/REQUIREMENTS_AND_FEATURES.md`
- Architecture Decisions: `docs/00_PROJECT_CORE/DECISIONS.md`
- Master Build Plan: `docs/00_PROJECT_CORE/MASTER_PLAN.md`
- Component Registry: `contracts/component-registry.json`
