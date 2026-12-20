# Blender Exports Archive (`artifacts/blender_exports/`)

This directory holds **immutable, semantically versioned** asset releases delivered by **Agent 1 (Blender 3D Production Agent)** for consumption by **Agent 2 (3D Website Development Agent)**.

## Required Release Directory Layout

```text
artifacts/blender_exports/vMAJOR.MINOR.PATCH/
├── villa_exterior_shell.glb       # (or model.glb if SINGLE_UNIFIED_GLB is locked in ADR-002)
├── villa_interior_ground.glb      # (if MODULAR_CHUNKED_GLB is locked)
├── villa_interior_first.glb
├── villa_interior_terrace.glb
├── asset-manifest.json            # Validated against contracts/schemas/asset-manifest.schema.json
├── MODEL_REPORT.md                # Polycount, draw calls, VRAM estimate, build notes & limitations
└── previews/                      # Mandatory 16:9 PNG reference renders from every CAM_* camera
    ├── CAM_Exterior_Hero.png
    ├── CAM_Pool_Deck.png
    ├── CAM_Interior_Living.png
    ├── CAM_Interior_KitchenDining.png
    ├── CAM_Interior_MasterBed.png
    ├── CAM_Terrace_Pavilion.png
    └── CAM_Overview_Aerial.png
```

## Rules
1. **Immutability:** Never overwrite an already published `vX.Y.Z/` directory. Any fix ships as a new patch/minor/major version.
2. **Activation:** A release only becomes active for Agent 2 once `contracts/project-config.json` -> `activeAssetVersion` is updated after Human Approval Gate #2.
3. **Source `.blend` Files:** Working `.blend` checkpoints (`villa_master_v001.blend`, etc.) belong in a dedicated local/LFS `blender_src/` folder—never inside `artifacts/blender_exports/`.
