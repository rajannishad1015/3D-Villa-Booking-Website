# 3D Master Assembly Specification: [Assembly Name]

## 0. Metadata
- **Assembly ID:** `3D_ASM_<Name>`
- **Owner:** Agent 1
- **Required Child Modules:** [Full list of `3D_MOD_*` dependencies]
- **Target Release Path:** `artifacts/blender_exports/vX.Y.Z/`

## 1. Coordinate Alignment & Clearance Verification
- [Checklist ensuring all child modules align cleanly to `GRP_Villa_Root` with zero z-fighting, floating furniture, or clipping doors.]

## 2. Global Instancing & Material Deduplication Pass
- [Steps to merge duplicate material slots and verify shared Mesh Data for instanced foliage/furniture.]

## 3. Cycles Lightmap Baking Pass (`UV2`)
- [Target static collections, atlas resolution, sample count, denoiser settings, and light stripping prior to export.]

## 4. Cameras, Targets, Hotspots & NLA Binding Pass
- [Exact checklist cross-referencing 100% of `contracts/object-mapping.json` entries.]

## 5. Export Packaging, Preview Renders & Manifest Generation
- [Chunked or unified `.glb` export flags, SHA-256 generation, `asset-manifest.json` schema validation, 16:9 PNG previews, `MODEL_REPORT.md`.]
