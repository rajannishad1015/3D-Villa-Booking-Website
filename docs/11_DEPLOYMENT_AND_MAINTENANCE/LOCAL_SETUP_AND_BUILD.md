# Local Development Setup & Build Pipeline
**Document Owner:** DevOps / Frontend Lead  
**Consumer:** Human Operator & Agent 2

---

## 1. Local Environment Prerequisites
- **Node.js:** `v20 LTS` or `v22 LTS` + `pnpm` (or `npm`).
- **Blender (Agent 1 Workspace):** Blender `4.x` LTS with Google Antigravity Blender MCP bridge active.
- **Asset CLI Tools:** `@gltf-transform/cli` + KTX-Software (`toktx`) for Draco/KTX2 optimization pipeline.
- **Browser QA:** Playwright Chromium binaries installed locally (`npx playwright install chromium`).

---

## 2. Standard Workspace Commands (`web/`)
```bash
# 1. Install dependencies
pnpm install

# 2. Validate all JSON contracts against contracts/schemas/*.json
pnpm run validate:contracts

# 3. Validate active Blender .glb release against object-mapping.json
pnpm run validate:glb

# 4. Run local dev server with HMR
pnpm run dev

# 5. Typecheck, lint, unit tests, and production build
pnpm run typecheck && pnpm run lint && pnpm run test:unit && pnpm run build

# 6. Run real-browser Playwright verification suite
pnpm run test:e2e
```

---

## 3. Environment Variables (Static Build Only)
Because `backendEnabled: false`, zero secrets or database credentials exist. Allowed public Vite build flags (`web/.env.example`):
- `VITE_ACTIVE_ASSET_VERSION` — Overrides/mirrors `contracts/project-config.json -> activeAssetVersion`.
- `VITE_ASSET_CDN_BASE_URL` — Optional CDN prefix for immutable `.glb` / HDRI hosting (defaults to local `/assets/`).
- `VITE_ENABLE_PERF_OVERLAY` — `true | false` (enables FPS/VRAM debug readout strictly in non-production builds).
