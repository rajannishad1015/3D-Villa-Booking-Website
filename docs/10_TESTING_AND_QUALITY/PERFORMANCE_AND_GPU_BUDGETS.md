# Hard Performance, Core Web Vitals & GPU Resource Budgets
**Document Owner:** 3D Performance Architect  
**Binding On:** Agent 1 (3D Budgets) & Agent 2 (Runtime & Web Budgets)

Exceeding any **Hard Cap** below is a blocking defect requiring optimization before release sign-off.

---

## 1. Agent 1 — 3D Asset & GPU Memory Budgets

| Metric | Target | Hard Cap (Blocker) | Enforcement Owner |
|---|---|---|---|
| **Total Scene Triangles** | `140,000 – 175,000` | `<= 200,000` | Agent 1 |
| **Total Runtime Draw Calls** | `<= 90` | `<= 120` | Agent 1 (instancing/merging) + Agent 2 |
| **Unique Scene Materials** | `<= 14` | `<= 18` | Agent 1 |
| **Initial Hero Chunk (`villa_exterior_shell.glb` compressed)** | `<= 6 MB` | `<= 8 MB` | Agent 1 + Optimization CLI |
| **Total All-Chunks Compressed Payload** | `<= 16 MB` | `<= 22 MB` | Agent 1 + Optimization CLI |
| **Max Single PBR Texture Dimension** | `1024–2048 px` | `2048 px` (4K only via ADR) | Agent 1 |
| **Uncompressed GPU VRAM (Desktop `HIGH`)** | `<= 130 MB` | `<= 180 MB` | Agent 1 (KTX2/ORM) + Agent 2 |
| **Uncompressed GPU VRAM (Mobile `MEDIUM`/`LOW`)** | `<= 65 MB` | `<= 90 MB` | Agent 1 + Agent 2 |

---

## 2. Agent 2 — Runtime Frame Rate & Core Web Vitals Budgets

| Metric | Desktop (`HIGH`, 1440×900) | Mobile (`MEDIUM`/`LOW`, 390×844) |
|---|---|---|
| **Sustained Frame Rate (Orbit & Flight)** | `>= 60 FPS` (frame time `<= 16.6 ms`) | `>= 30 FPS` (target `45–60 FPS`) |
| **Largest Contentful Paint (LCP)** | `<= 2.5 s` | `<= 3.5 s` (Fast 4G) |
| **Cumulative Layout Shift (CLS)** | `0.00` | `0.00` |
| **Interaction to Next Paint (INP)** | `<= 150 ms` | `<= 200 ms` |
| **JS App Bundle (gzipped, excl. Three.js/decoders)** | `<= 180 KB` | `<= 180 KB` |
| **Memory Soak Growth (20× zone switches)** | `< 5%` heap delta, `0` leaked GPU buffers | `< 5%` heap delta, `0` leaked GPU buffers |
