"""Deterministic headless preview renderer for Luxury Modern Villa v1.0.0.
Skips already-rendered PNGs unless --force is passed.
Usage:
  blender -b blender_src/villa_v010_master.blend -P scripts/render_previews_v1.py
"""
import os
import sys
import time
import bpy

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PREV_DIR = os.path.join(ROOT, "artifacts", "blender_exports", "v1.0.0", "previews")
os.makedirs(PREV_DIR, exist_ok=True)

PREVIEWS = [
    ("CAM_Exterior_Hero", 0),
    ("CAM_Pool_Deck", 0),
    ("CAM_Interior_Living", 0),
    ("CAM_Interior_KitchenDining", 0),
    ("CAM_Interior_MasterBed", 0),
    ("CAM_Terrace_Pavilion", 0),
    ("CAM_Overview_Aerial", 0),
    ("CAM_Detail_Sofa", 66),
]

force = "--force" in sys.argv
scene = bpy.context.scene
scene.render.engine = "CYCLES"
cprefs = bpy.context.preferences.addons["cycles"].preferences
try:
    cprefs.get_devices()
except Exception:
    pass
scene.cycles.device = "GPU"
scene.cycles.use_denoising = True
scene.cycles.denoiser = "OPENIMAGEDENOISE"
scene.cycles.use_adaptive_sampling = True
scene.cycles.samples = 48
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"

for cam_name, frame in PREVIEWS:
    out_path = os.path.join(PREV_DIR, f"{cam_name}.png")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 10000 and not force:
        print(f"[SKIP] {cam_name}.png already exists ({os.path.getsize(out_path)} bytes)")
        continue
    t0 = time.time()
    scene.frame_set(frame)
    scene.camera = bpy.data.objects[cam_name]
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)
    print(f"[DONE] {cam_name}.png frame={frame} bytes={os.path.getsize(out_path)} sec={time.time()-t0:.1f}")

scene.frame_set(0)
scene.camera = bpy.data.objects["CAM_Exterior_Hero"]
print("ALL_PREVIEWS_COMPLETE")
