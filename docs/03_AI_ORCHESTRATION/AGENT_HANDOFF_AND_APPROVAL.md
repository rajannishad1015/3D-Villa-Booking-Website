# Agent Handoff, Issue Escalation & Human Approval Protocol
**Document Owner:** Lead Architect  
**Consumers:** Human Lead, Agent 1, Agent 2

---

## 1. End-to-End Handoff & Defect Bounce-Back Flow

```mermaid
sequenceDiagram
    participant H as Human Lead
    participant A1 as Agent 1 (Blender MCP)
    participant S as Shared Contracts & Artifacts
    participant A2 as Agent 2 (3D Web Dev)

    H->>S: Gate 0: Lock ADRs in DECISIONS.md
    A1->>S: Introspect MCP -> mcp-capabilities.json
    A1->>A1: Model Modules -> Assemble -> Bake -> Export -> Render Previews
    A1->>S: Publish artifacts/blender_exports/v1.0.0/
    H->>S: Gate 1: Review Previews + MODEL_REPORT.md -> Approve v1.0.0
    A2->>S: Read activeAssetVersion -> Run Programmatic GLB Validator
    alt Contract Blocker Found
        A2->>S: Log Defect in ASSET_ISSUES.md (Severity: BLOCKER)
        A1->>S: Fix in Blender -> Publish v1.0.1 (Never overwrite v1.0.0)
        H->>S: Approve v1.0.1 -> Update project-config.json
        A2->>S: Re-validate v1.0.1
    else Validation Passed
        A2->>A2: Build 3D Engine, UI HUD, Floor Plan & Hotspots
        A2->>A2: Run Tests + Real-Browser Visual Parity Audit
        A2->>S: Publish artifacts/qa_reports/rc-v1.0.0/
        H->>S: Gate 2: Production Release Approval
    end
```

---

## 2. Four Mandatory Human Approval Gates

| Gate | Trigger Point | Evidence Reviewed by Human | Action on Approval |
|---|---|---|---|
| **Gate 0: Architecture Lock** | End of Stage 0 | `DECISIONS.md` (`ADR-001`..`ADR-007`) | Flip `PROPOSED` → `LOCKED`; update `project-config.json`. |
| **Gate 1: 3D Asset Sign-Off** | After Agent 1 publishes `v1.0.0` | `previews/*.png`, `MODEL_REPORT.md`, `asset-manifest.json` | Update `project-config.json -> activeAssetVersion: "1.0.0"`; unlock Agent 2. |
| **Gate C: Contract Change** | Anytime a breaking schema/node/scope change is requested | Change Impact Analysis (Section 3) | Approve new ADR + Major/Minor version bump. |
| **Gate 2: Production Release** | End of Stage 5 | `artifacts/qa_reports/rc-v1.0.0/`, live preview URL | Authorize production deploy & release tag in `CHANGELOG.md`. |

---

## 3. Change Impact Analysis Checklist (Required Before Breaking Changes)
Before requesting a change to any file in `contracts/` or `docs/06_ASSET_HANDOFF/ASSET_CONTRACT.md`, the requesting agent must document:
1. **Proposed Change:** Exact field, node name, or budget delta.
2. **Reason:** Root technical or product cause.
3. **Impact on Agent 1:** Affected `.blend` modules, rebake effort, export version bump.
4. **Impact on Agent 2:** Affected TypeScript types, `UI_CMP_*` specs, camera paths, or tests.
5. **Rollback Plan:** How to revert cleanly if validation fails.
