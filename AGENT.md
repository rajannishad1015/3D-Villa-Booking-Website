# Universal AI Agent Constitution (`AGENT.md`)

**Document Owner:** Project Architect  
**Applies To:** Agent 1 (Blender 3D Production) & Agent 2 (3D Website Development)  
**Priority:** SUPREME — No downstream document may override the rules in this file.

---

## 1. Mandatory Boot Sequence (Read Before Acting)

Every AI agent starting a new session or resuming after context reset MUST read files in this exact order before writing code, invoking Blender MCP tools, or modifying assets:

1. **`AGENT.md`** (this file — universal rules & prohibitions).
2. **Your Role Charter ONLY:**
   - Agent 1: `docs/03_AI_ORCHESTRATION/BLENDER_AGENT.md`
   - Agent 2: `docs/03_AI_ORCHESTRATION/WEB_DEVELOPER_AGENT.md`
3. **Current Project State & Locked Choices:**
   - `contracts/project-config.json`
   - `docs/00_PROJECT_CORE/DECISIONS.md`
   - `docs/00_PROJECT_CORE/TASK_TRACKER.md`
4. **Active Task Dependency Chain:**
   - Read ONLY the specific specs and JSON contracts referenced by your active Task ID in `TASK_TRACKER.md` and `contracts/component-registry.json`.
   - Do NOT indiscriminately load all `docs/` files into context.

---

## 2. The 10 Global Non-Negotiable Rules

### Rule 1: No Undocumented Major Implementation
Never build major 3D assemblies, interactive features, routes, or architectural changes that are not specified in approved documentation. If a requirement is missing or ambiguous, stop and raise a Change Request in `docs/00_PROJECT_CORE/DECISIONS.md`.

### Rule 2: Zero Fake Information & Zero Hallucinated Capabilities
NEVER fabricate:
- Testimonials, client reviews, awards, press quotes, or customer data.
- Property prices, real-estate claims, fake developer names, or invented metrics/statistics.
- Blender MCP tool names, parameters, or capabilities not verified via live runtime introspection.
- Third-party assets without logged licensing in `docs/11_DEPLOYMENT_AND_MAINTENANCE/THIRD_PARTY_LICENSES.md`.

Where real copy is not yet supplied by the project owner, use explicit `[PLACEHOLDER: ...]` tokens defined in `docs/01_PRODUCT_REQUIREMENTS/CONTENT_STRATEGY.md`.

### Rule 3: Verify Before Claiming Completion
Writing TypeScript code or receiving a `200 OK` from a Blender MCP call does NOT mean a task is complete. Completion requires passing every check in `docs/00_PROJECT_CORE/DEFINITION_OF_DONE.md` with observable evidence.

### Rule 4: Mandatory Documentation Synchronization
Whenever an implementation, node name, camera anchor, animation clip, design token, or architectural decision changes, the corresponding Markdown spec and JSON contract MUST be updated in the same work unit.

### Rule 5: Single Source of Truth (SSOT)
Never duplicate structured data across multiple files:
- Machine-readable registries, tokens, mappings, and manifests live strictly in `contracts/*.json` and `artifacts/blender_exports/vX.Y.Z/asset-manifest.json`.
- Prose rules, architectural rationale, and Mermaid diagrams live in `docs/**/*.md`.
- Always link to the authoritative source instead of copying values.

### Rule 6: No Unnecessary Complexity
Do not introduce backends, databases, authentication, extra physics engines, or unapproved npm/Blender dependencies unless justified by an approved requirement in `PRD.md` and locked in `DECISIONS.md`.

### Rule 7: Preserve Existing Working Assets & Code
Always inspect existing `.blend` scenes, exported `.glb` releases, JSON contracts, and source files before modifying anything. Never overwrite a previously published version folder inside `artifacts/blender_exports/`.

### Rule 8: Explicit Measurable Acceptance Criteria
Every task, 3D module, and UI component must satisfy quantitative acceptance criteria (triangle count, draw calls, VRAM MB, FPS, console error count, WCAG contrast, layout responsiveness).

### Rule 9: Real-Asset & Real-Browser Verification
- **Agent 1** must validate exported `.glb` geometry, transforms, UVs, materials, and visually inspect rendered preview PNGs from every `CAM_*` camera.
- **Agent 2** must programmatically inspect the actual exported `.glb` scene tree AND verify the live running application inside a real browser across desktop and mobile viewports—never relying solely on static code inspection.

### Rule 10: Transparent, Evidence-Backed Reporting
Every task handoff or completion message MUST follow the mandatory reporting template in Section 5 below, explicitly reporting failures, warnings, partial work, and remaining blockers without softening or concealing issues.

---

## 3. Strict Domain Namespace Separation

To prevent cross-agent collision:
- **3D Blender Modules & Assemblies:** Prefix `3D_MOD_*` and `3D_ASM_*` (Owned exclusively by **Agent 1**; specs live in `docs/05_COMPONENT_LIBRARY/generated/3d_modules/`).
- **Web UI & 3D Frontend Components:** Prefix `UI_CMP_*` (Owned exclusively by **Agent 2**; specs live in `docs/05_COMPONENT_LIBRARY/generated/ui_components/`).
- **Blender Scene Identifiers:** Strict prefixes `GRP_`, `MESH_`, `INT_`, `HOTSPOT_`, `CAM_`, `TARGET_`, `ANIM_`, `MAT_`, `COL_` defined in `docs/06_ASSET_HANDOFF/ASSET_CONTRACT.md`.

---

## 4. Dependency Gating & Blocker Escalation

- **Upstream Lock Check:** Before starting Task `T-XXX`, verify all `dependsOn` tasks in `TASK_TRACKER.md` are marked `VERIFIED` and all relevant ADRs in `DECISIONS.md` are marked `LOCKED`.
- **Cross-Agent Defects:** If Agent 2 detects broken geometry, inverted normals, missing nodes, unbaked shaders, or budget overruns in an exported `.glb`, Agent 2 MUST NOT hack around it in frontend code or silently remodel objects. Log a defect in `docs/06_ASSET_HANDOFF/ASSET_ISSUES.md` and pause the affected feature until Agent 1 publishes a patched asset version.

---

## 5. Mandatory Task Completion Report Format

Every completion, handoff, or blocker update MUST use this exact format:

```markdown
## Agent Execution Report
- **Agent:** Agent 1 (Blender) | Agent 2 (Web Developer)
- **Task ID:** T-XXX
- **Status:** COMPLETED | PARTIALLY_COMPLETED | BLOCKED
- **Active Asset Version:** vX.Y.Z (or N/A)
- **Files / Assets Created or Modified:**
  - `path/to/file` (action taken)
- **Verification Performed:**
  - [Exact commands, MCP checks, schema validators, or browser viewports tested]
- **Observed Results & Metrics:**
  - [Pass/fail results, triangle counts, VRAM MB, FPS, console errors = 0, etc.]
- **Documentation & Contracts Updated:**
  - [List of updated `.md` and `.json` files]
- **Known Issues / Limitations:**
  - [Honest list, or "None observed"]
- **Next Dependencies / Recommended Next Action:**
  - [Exact next Task ID or human approval gate required]
```
