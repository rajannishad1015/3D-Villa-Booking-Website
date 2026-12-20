# Blender MCP Configuration & Safe Execution Guide
**Document Owner:** Agent 1 / AI Pipeline Architect  
**Runtime Truth File:** `contracts/mcp-capabilities.json`  
**Strict Enforcement:** Global Rule 2 — **DO NOT INVENT OR ASSUME MCP TOOL NAMES.**

---

## 1. Mandatory Pre-Flight Capability Discovery Protocol (Task `T-010`)
Different Blender MCP installations expose different tool sets (for example, some expose raw Python script execution, viewport screenshot capture, scene graph queries, or external asset fetchers, while others restrict file I/O or rendering).

Before executing ANY modeling task (`T-020` onward), Agent 1 MUST:
1. Query the live Google Antigravity MCP runtime for the exact list of connected Blender MCP tools, their parameter schemas, and return formats.
2. Verify connection health with a read-only probe (reading current Blender version and active scene name).
3. Record **only verified, live-tested tools** inside `contracts/mcp-capabilities.json` and change `"status"` from `"UNVERIFIED_PENDING_RUNTIME_DISCOVERY"` to `"VERIFIED_RUNTIME"`.
4. Populate Section 4 of this document with the verified tool table and any observed limitations (e.g., timeouts on Cycles renders, inability to pack external images automatically, etc.).

---

## 2. Safe MCP Execution Rules
1. **Batch Atomically, Save Frequently:** Never execute a monolithic 500-line Python script that builds 40 objects at once without intermediate verification. Build one sub-assembly per MCP execution block, inspect the created object names & bounding boxes, and trigger a `.blend` save checkpoint.
2. **Idempotent Object Creation:** Every creation script MUST check `bpy.data.objects.get(target_name)` first—updating or cleanly removing/recreating the existing object instead of letting Blender create `MESH_Sofa_Frame.001`.
3. **Explicit Exception Handling:** Wrap MCP Blender operations in structured `try/except` blocks returning JSON status reports (`created`, `triangleCount`, `boundingBox`, `errors`) so silent partial failures never go unnoticed.
4. **Heavy Baking & Rendering Guardrails:** Cycles lightmap baking and 16:9 preview renders can exceed MCP tool call timeouts. If a verified MCP tool times out during baking/rendering:
   - Lower test samples first (e.g., 32 samples denoised for layout check, 128–256 samples denoised for final bake/preview).
   - If the MCP bridge cannot hold open long-running renders, output a clean standalone Blender Python script (`scripts/run_bake_and_export.py`) and request the Human Lead to trigger headless `blender -b villa_master.blend -P scripts/run_bake_and_export.py`.

---

## 3. Verified Runtime Tool Inventory (Populated in Task `T-011`)

> **STATUS:** `VERIFIED_RUNTIME` (`2026-12-20`)  
> **Source of Truth:** `contracts/mcp-capabilities.json`  
> **Connected Runtime:** MCP Server `blender` | Protocol `22` (matches expected `22`) | Addon `[2, 9]` (`up_to_date: true`, `source: "native"`) | **Blender `5.3.1`** (Python `3.13.13`) | `telemetry_consent: false`

### 3.1 Live-Tested Core Tools (Ready for Production Use)

| Verified MCP Tool Name | Verified Parameters | Exact Purpose | Observed Timeout / Constraints | Verified Date |
|---|---|---|---|---|
| `get_addon_status` | `update`, `user_prompt` | Check Blender version, addon/protocol sync, addon capabilities, telemetry consent, and external service availability | Must be called sequentially; concurrent MCP calls trigger `[WinError 10053]` socket abort. | `2026-12-20` |
| `get_scene_info` | `fields`, `limit`, `query`, `root`, `user_prompt` | Text inspection of scene summary, settings (`settings`), placement (`location`, `size`, `ground`, `rotation`, `scale`, `parent`), contents (`children`, `hidden`, `details`, `materials`, `modifiers`, `animation`), and mesh health (`topology`, `weights`) | Returns text only (no image). Use `limit` carefully on large scenes; use `execute_blender_code` for deep RNA audits. | `2026-12-20` |
| `execute_blender_code` | `code`, `user_prompt` | Execute Python (`bpy`, `bmesh`, `mathutils`) inside live Blender and capture `stdout` / exception tracebacks | Requires sequential calls. Wrap edits in `try/except` and print compact JSON. Pass verbatim `user_prompt` for intent tracking. | `2026-12-20` |
| `look` | `mode`, `shading`, `image`, `target`, `views`, `distance`, `frames`, `frame_count`, `view`, `max_size`, `user_prompt` | Capture viewport, camera, multi-angle, frame-strip, or image previews (`rendered`, `material`, `solid`, `wireframe`, `xray`) | Offloads PNG to conversation artifact path. Keep `max_size` small (e.g. `256`–`768`) during layout checks; `rendered` takes longer than viewport modes. Tested with `mode='viewport'`, `shading='solid'`, `max_size=256`. | `2026-12-20` |

### 3.2 Schema-Exposed Tools (Not Runtime-Tested in `T-010`)

Per Global Rule 2, parameter lists are omitted for tools that were not invoked during `T-010`.

| Tool Name | Availability (`get_addon_status`) | Notes |
|---|---|---|
| `search_assets` | `OFF` | All libraries (`polyhaven`, `sketchfab`, `polypizza`) reported `"off"`. |
| `import_asset` | `OFF` | Depends on external asset libraries (all `"off"`). |
| `generate_3d` | `OFF` | All generators (`tripo`, `hunyuan3d`, `hyper3d`, `meshy`) reported `"off"`. |
| `generate_gaussian_world` | `OFF` | `worldlabs` reported `"off"`. |
| `generate_image` | `OFF` | `media.image` reported `"off"`. |
| `generate_video` | `OFF` | `media.video` reported `"off"`. |
| `render_cloud` | `OFF` | `render.renderboy` reported `"off"`. |
| `disable_telemetry` | `ON` (uninvoked) | `telemetry_consent` is already `false`; do not invoke unnecessarily. |
| `record_trajectory_feedback` | `ON` (uninvoked) | Not required for villa asset production. |

### 3.3 Native Addon Capabilities (`get_addon_status -> capabilities`)
`bpy_api_lookup`, `describe_node_type`, `drain_human_activity`, `execute_code`, `get_addon_info`, `get_object_info`, `get_scene_info`, `get_telemetry_consent`, `get_viewport_screenshot`, `get_world_state_snapshot`, `list_scene_items`, `pick_viewport_object`, `set_telemetry_consent`.

---

## 4. Verified Blender `5.3.1` & MCP Operational Quirks

1. **Strict Sequential MCP Calls:** Calling two Blender MCP tools in parallel caused a transient socket drop (`[WinError 10053] An established connection was aborted by the software in your host machine`). **Always invoke one Blender MCP tool at a time.**
2. **Version Difference (`5.3.1` vs. `4.x` Docs):** Live runtime is **Blender `5.3.1`** (Python `3.13.13`), binary at `C:\Program Files\WindowsApps\BlenderFoundation.Blender_5.3.1.0_x64__ppwjx1n5r4v9t\Blender\blender.exe`. Check API properties dynamically instead of assuming 4.x names.
3. **Render Engine Identifiers:** Valid `scene.render.engine` values verified via `TypeError` probe are `('BLENDER_EEVEE', 'BLENDER_WORKBENCH', 'CYCLES')`. Use `'BLENDER_EEVEE'` (not `'BLENDER_EEVEE_NEXT'`). Color management default is `'AgX'`.
4. **Image Format Property Location:** `file_format` lives on `scene.render.image_settings`, **not** `scene.render`. Verified supported formats include `PNG`, `HDR`, `OPEN_EXR`, `JPEG`, `WEBP`, `AVIF`, `TIFF`, `OPEN_EXR_MULTILAYER`, `FFMPEG`.
5. **Shader Node Lookup by Type:** Per MCP server instructions, always look up shader nodes by `node.type` (never localized display names):
   ```python
   bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
   ```
6. **Verified `io_scene_gltf2` Export Properties:** Enabled by default with `export_yup`, `export_lights`, `export_cameras`, `export_animation_mode` (`ACTIONS`, `ACTIVE_ACTIONS`, `BROADCAST`, `NLA_TRACKS`, `SCENE`), `export_draco_mesh_compression_enable`, `export_materials`, `export_apply`, `use_selection`, `use_active_collection`, `export_attributes`, `export_extras`.
7. **Cycles Compute Device Check Pending:** `cycles` addon is enabled, though static RNA inspection of `cycles.preferences.bl_rna.properties["compute_device_type"].enum_items` returned `[]`. Call `cprefs.get_devices()` at runtime before Cycles baking in `T-029` / `T-030`.
8. **External Services Disabled:** All third-party libraries, 3D generators, and cloud rendering services are `"off"`. Textures and geometry must be authored/baked locally inside Blender or supplied with licenses recorded in `docs/11_DEPLOYMENT_AND_MAINTENANCE/THIRD_PARTY_LICENSES.md`.
9. **Default Unsaved Scene:** Starts with `Scene` (`METRIC`, `unit_scale: 1.0`, `METERS`, `24 FPS`, `1920x1080`, `Collection`, objects `Camera`, `Cube`, `Light`). `T-020` must switch frame rate to `30 FPS`, remove default objects cleanly, and build `COL_00`–`COL_08` + `GRP_Villa_Root`.
