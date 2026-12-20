# Deployment, CI/CD Gates, Caching & Rollback Guide
**Document Owner:** DevOps / Release Lead  
**Consumer:** Agent 2 & Human Lead

---

## 1. Hosting Architecture (Pure Static CDN)
Deploy `web/dist/` to an edge static CDN (e.g., Cloudflare Pages, Vercel Static, or Firebase Hosting) supporting HTTP/2–HTTP/3, Brotli compression, and custom response headers.

---

## 2. Mandatory CI/CD Release Pipeline Gates
Every commit to `main` or release candidate branch MUST pass all 6 automated gates before deploy preview creation:
1. `validate:contracts` — All JSON contracts pass JSON Schema validation.
2. `validate:glb` — Active `vX.Y.Z` `.glb` files match SHA-256 hashes and 100% of `object-mapping.json` nodes.
3. `typecheck` & `lint` — Zero TypeScript errors, zero ESLint errors.
4. `test:unit` — 100% Vitest unit tests pass.
5. `build` — Vite production bundle succeeds within bundle size budget.
6. `test:e2e` — Playwright verifies live desktop/mobile rendering, 0 console/WebGL errors, and No-WebGL static fallback.

---

## 3. HTTP Caching & Static Security Headers
- **Immutable Versioned 3D Assets (`/assets/v*/*.glb`, `*.ktx2`, `/decoders/*`):**
  `Cache-Control: public, max-age=31536000, immutable` (safe because every asset update bumps `vMAJOR.MINOR.PATCH`).
- **HTML Entrypoint (`index.html`):**
  `Cache-Control: no-cache, must-revalidate` so browsers always fetch the latest asset manifest pointer immediately on release.
- **Security Headers:**
  - Strict `Content-Security-Policy` allowing `'self'`, `blob:` (required for WebGL/Draco WASM workers), and `'wasm-unsafe-eval'` strictly for Draco/KTX2 WASM decoding—blocking arbitrary inline scripts and unapproved third-party origins.
  - `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.

---

## 4. Instant Rollback Procedure
Because both frontend builds and `artifacts/blender_exports/vX.Y.Z/` folders are immutable:
- **Frontend Regression:** Re-promote previous immutable CDN deployment in 1 click (< 30 seconds).
- **3D Asset Regression:** Revert `contracts/project-config.json -> activeAssetVersion` back to the last known-good version (e.g., `1.0.0`), re-run CI, and deploy cleanly without touching Blender files.
