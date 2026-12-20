# Content Strategy & Anti-Fabrication Policy
**Document Owner:** Product Lead  
**Consumers:** Agent 2 (UI Copy) & Agent 1 (Signage/In-Scene Text)  
**Enforcement:** Directly implements Global Rule 2 (`AGENT.md`).

---

## 1. Editorial Voice & Tone
- **Tone:** Quiet luxury, architectural precision, restrained and sensory.
- **Formatting:** Short, scannable architectural captions (1–2 sentences max per drawer) so copy complements the 3D viewport rather than covering it with walls of text.
- **Avoid:** Real-estate sales hype, exclamation marks, fake urgency, or fabricated awards/reviews.

---

## 2. Strict Rule 2 Compliance (Approved vs. Prohibited Content)

| Content Category | Allowed in v1.0 | Strictly Prohibited |
|---|---|---|
| **Visual/Architectural Descriptions** | Objective descriptions of modeled elements (e.g., "Veined white marble feature column with recessed 3000K linear LED cove lighting"). | Invented construction dates, fake architect names, fake city locations. |
| **Technical 3D Specs** | Verified metrics read from `asset-manifest.json` (e.g., modular sofa subcomponents, PBR material names). | Fabricated real-estate prices, fake ROI/valuation numbers, fake energy ratings. |
| **Floor Area Labels** | Display concept reference areas ONLY if explicitly labeled as concept study dimensions or updated per locked `ADR-003`. | Claiming legal/surveyed real-estate square footage without client verification. |
| **Social Proof / Contact** | Explicit placeholder tokens if an inquiry panel is later added. | Invented testimonials, 5-star reviews, fake phone numbers, fake email addresses. |

---

## 3. Approved Copy & Explicit Placeholder Catalog

| Slot ID | Location | Approved v1.0 Text / Placeholder Token | Max Chars |
|---|---|---|---|
| `COPY_HERO_TITLE` | `UI_CMP_HeroOverlay` | `LUXURY MODERN VILLA` | 30 |
| `COPY_HERO_SUBTITLE` | `UI_CMP_HeroOverlay` | `3D Interactive Architectural Experience` | 50 |
| `COPY_HERO_TAGLINE` | `UI_CMP_HeroOverlay` | `Explore · Interact · Experience` | 40 |
| `COPY_HERO_CTA` | `UI_CMP_HeroOverlay` | `Enter 3D Experience` | 24 |
| `COPY_BRAND_CREDIT` | Footer / Info Drawer | `[PLACEHOLDER: Studio / Brand Name]` | 40 |
| `COPY_SOFA_DESC` | `UI_CMP_ComponentShowcasePanel` | `Modular six-part living room sofa featuring a satin walnut frame, tapered legs, structured armrests, and warm linen cushions.` | 160 |
| `COPY_MARBLE_DESC` | `UI_CMP_HotspotInspector` | `Double-height veined white marble architectural pier framed by recessed warm linear LED coves.` | 140 |
| `COPY_POOL_DESC` | `UI_CMP_HotspotInspector` | `Edge-to-edge reflective infinity pool bordered by glossy stone terrace paving and recessed planter uplighting.` | 140 |
| `COPY_FALLBACK_MSG` | WebGL Fallback View | `Interactive 3D rendering is unavailable on this browser or GPU. Explore the rendered architectural views and room details below.` | 160 |
