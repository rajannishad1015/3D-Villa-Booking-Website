# QA, Automated Testing & Real-Browser Verification Strategy
**Document Owner:** QA & Reliability Lead  
**Consumer:** Agent 2 (and Agent 1 for Assembly QA)  
**Upstream Gate:** `docs/00_PROJECT_CORE/DEFINITION_OF_DONE.md`

---

## 1. Five-Layer Verification Pyramid
1. **Layer 1 — Contract & Schema Validation (`npm run validate:contracts`):**
   - Validates all 6 `contracts/*.json` files and active `asset-manifest.json` against `contracts/schemas/*.json` via `ajv`.
   - Runs `validate-glb-contract.ts` checking SHA-256 hashes and 100% node/camera/hotspot/clip resolution inside the actual `.glb` binaries.
2. **Layer 2 — Unit Tests (Vitest):**
   - Zustand spatial state transitions, floor-to-zone syncing, orbit clamp math, GPU tier selection logic, and safe URL query serialization.
3. **Layer 3 — Integration & Memory Soak Tests:**
   - Mounts scene store + mock/real GLTF loader verifying GPU disposal (`geometries` & `textures` return to baseline on unmount) and `webglcontextlost` fallback trigger.
4. **Layer 4 — End-to-End & Real-Browser Verification (Playwright):**
   - Mandatory per Global Rule 9. Tests actual rendered application at **Desktop (`1440×900`)** and **Mobile (`390×844`)**:
     - Zero console errors, zero uncaught page errors, zero WebGL shader compilation errors.
     - Preloader reaches 100% and dismisses cleanly.
     - Hero Overlay CTA enters interactive exploration.
     - All 7 zones switch cleanly via Navigation HUD and 2D Floor Plan tabs (Ground / First / Terrace).
     - Clicking Garage Door, Sliding Glass, and Exploded Sofa triggers animations without errors.
     - Twilight ↔ Daylight toggle updates scene cleanly.
     - Blocking WebGL renders Static Architectural Fallback cleanly.
5. **Layer 5 — Visual Parity Audit:**
   - Captures `artifacts/qa_reports/rc-vX.Y.Z/screenshots/*.png` and compares side-by-side against Agent 1's `artifacts/blender_exports/vX.Y.Z/previews/*.png`.

---

## 2. QA Sign-Off Report Requirements (`artifacts/qa_reports/rc-vX.Y.Z/QA_SIGNOFF_REPORT.md`)
Must record exact test commands run, pass/fail counts, measured desktop/mobile FPS, VRAM snapshot from `renderer.info`, Lighthouse JSON scores, screenshot paths, and honest remaining issues before Human Gate #2.
