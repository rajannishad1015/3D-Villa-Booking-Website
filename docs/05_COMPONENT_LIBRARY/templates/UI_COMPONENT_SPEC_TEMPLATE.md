# UI Component Specification: [Component Name]

## 0. Metadata & Traceability
- **Component ID:** `UI_CMP_<Name>`
- **Status:** `Draft | Specified | In Progress | Verified`
- **Owner:** Agent 2 (3D Dependencies: Agent 1)
- **Upstream References:** `PRD.md` (`FR-XXX`), `contracts/design-tokens.json`, `contracts/object-mapping.json`

## 1. Component Purpose
[Clear statement of user value and role within the spatial experience.]

## 2. Functional Requirements
- **[CMP-F1]:** [Testable behavior]
- **Out of Scope:** [What this component must NOT do]

## 3. Visual Appearance
- **Hierarchy & Surface:** [Dark-luxury glass surface tokens, borders, z-index layer]
- **Content Rules:** [Approved copy / `[PLACEHOLDER: ...]` tokens per `CONTENT_STRATEGY.md`]

## 4. Layout & Spacing
- **Positioning & Safe Insets:** [Tokens from `design-tokens.json`]
- **3D Canvas Relationship:** [Pointer pass-through & non-occluding rules]

## 5. Typography
| Element | Token (`design-tokens.json`) | Desktop / Mobile Size | Max Lines |
|---|---|---|---|
| ... | ... | ... | ... |

## 6. Color Usage & WCAG Contrast
| Role | Token | Contrast Target | Over-3D Readability Rule |
|---|---|---|---|
| ... | ... | >= 4.5:1 / >= 3:1 | ... |

## 7. 3D Asset Dependencies
- **Active Release:** `contracts/project-config.json -> activeAssetVersion`
- **Contracted Nodes / Clips / Cameras:** [Exact IDs from `object-mapping.json`]
- **Fallback Asset:** [Preview PNG path if WebGL fails]

## 8. Camera Requirements
- **Linked Zones / Cameras:** [Exact `CAM_*` / `TARGET_*` or N/A]
- **Control Arbitration:** [Lock/unlock orbit rules]

## 9. Animation Specifications
- **Blender Clips Triggered:** [Exact `ANIM_*` or None]
- **UI Motion & `prefers-reduced-motion`:** [Tokens from `MOTION_AND_INTERACTION_SYSTEM.md`]

## 10. User Interactions & State Machine
| Trigger | Target | UI State Update | 3D Scene Action |
|---|---|---|---|
| ... | ... | ... | ... |

## 11. Responsive Behavior
| Breakpoint | Layout Adaptation | Touch / Scroll Handling |
|---|---|---|
| Desktop (>=1280px) | ... | ... |
| Tablet (768-1279px) | ... | ... |
| Mobile (<=767px) | ... | ... |

## 12. Loading States
[Pending state, progressive hydration, zero CLS protection.]

## 13. Error & Fallback States
[Asset load failure, WebGL context loss, missing contract node handling.]

## 14. Accessibility (A11y)
[Semantic landmarks, keyboard tab/Enter/Escape flows, ARIA attributes, screen-reader announcements.]

## 15. Performance Requirements
[Render/frame budget, zero allocations in `useFrame`, GPU/listener cleanup on unmount.]

## 16. Dependencies
[Zustand slices, hooks, approved libraries only.]

## 17. Acceptance Criteria & Verification Plan
- **[AC-1]:** [Measurable automated & real-browser verification criteria]
