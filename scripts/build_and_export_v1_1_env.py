"""Applies visual QA fixes to blender_src/villa_v011_environment.blend
and exports artifacts/blender_exports/v1.1.0/villa_environment_backdrop.glb.

Fixes applied from Blender Cycles inspection (steps/654/media_0.png):
1. Clean cutout hole in MESH_Env_GardenTerrain under the 34x28m terrace slab & pool.
2. High-res fractal mountain foothills (140 segs) & alpine peaks (168 segs x 6 rows).
3. Organic continuous flame-shaped Italian Cypress (replaces stacked cone tiers).

Usage (either via Blender MCP execute_blender_code OR Blender Scripting tab):
  exec(open(r"scripts/build_and_export_v1_1_env.py").read())
"""
import bpy
import bmesh
import math
import os
import json
import struct
import hashlib
import shutil
import datetime
from mathutils import Matrix

ROOT = r"c:\Users\rajan\Downloads\luxury_modern_villa_3d_docs_v1_locked\luxury_modern_villa_3d_docs"
CKPT_IN = os.path.join(ROOT, "blender_src", "villa_v011_environment.blend")
OUT_V110 = os.path.join(ROOT, "artifacts", "blender_exports", "v1.1.0")
V100 = os.path.join(ROOT, "artifacts", "blender_exports", "v1.0.0")
os.makedirs(os.path.join(OUT_V110, "previews"), exist_ok=True)

if bpy.data.filepath != CKPT_IN:
    bpy.ops.wm.open_mainfile(filepath=CKPT_IN)

col_env = bpy.data.collections["COL_09_Environment_Backdrop"]
grp_env = bpy.data.objects["GRP_Env_Backdrop"]
mat_lawn = bpy.data.materials["MAT_Env_GardenLawn"]
mat_rock = bpy.data.materials["MAT_Env_MountainRock"]

def remove_obj(name):
    o = bpy.data.objects.get(name)
    if o:
        bpy.data.objects.remove(o, do_unlink=True)
    m = bpy.data.meshes.get(name)
    if m and m.users == 0:
        bpy.data.meshes.remove(m)

def terrain_z(x, y):
    dx = max(0.0, abs(x) - 21.0)
    dy = max(0.0, abs(y + 4.0) - 18.0)
    d = math.hypot(dx, dy)
    if d <= 0.01:
        return -0.22
    t = min(1.0, d / 88.0)
    hill = (math.sin(x * 0.042) * math.cos(y * 0.038) + 0.5 * math.sin((x - y) * 0.024)) * (t * t * 12.0)
    lift = (t ** 2.15) * 9.5
    if y < -17.0 and -2.0 < x < 18.0:
        lift *= 0.25
        hill *= 0.25
    return -0.06 + max(0.0, lift + hill)

# 1. Rebuild garden terrain with clean cutout under pool & terrace slab
remove_obj("MESH_Env_GardenTerrain")
bm = bmesh.new()
N = 88
HALF = 160.0
uv = bm.loops.layers.uv.new("UVMap")
verts = []
for iy in range(N + 1):
    row = []
    y = -HALF + (2 * HALF) * (iy / N)
    for ix in range(N + 1):
        x = -HALF + (2 * HALF) * (ix / N)
        in_core = (-17.2 < x < 17.2) and (-18.2 < y < 10.2)
        z = -0.35 if in_core else terrain_z(x, y)
        row.append(bm.verts.new((x, y, z)))
    verts.append(row)
for iy in range(N):
    for ix in range(N):
        cx = -HALF + (2 * HALF) * ((ix + 0.5) / N)
        cy = -HALF + (2 * HALF) * ((iy + 0.5) / N)
        if (-16.6 < cx < 16.6) and (-17.6 < cy < 9.6):
            continue
        f = bm.faces.new((verts[iy][ix], verts[iy][ix + 1], verts[iy + 1][ix + 1], verts[iy + 1][ix]))
        f.smooth = True
        for lp in f.loops:
            v = lp.vert.co
            lp[uv].uv = (v.x * 0.08, v.y * 0.08)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
m = bpy.data.meshes.new("MESH_Env_GardenTerrain")
bm.to_mesh(m)
bm.free()
m.materials.append(mat_lawn)
o = bpy.data.objects.new("MESH_Env_GardenTerrain", m)
o.parent = grp_env
col_env.objects.link(o)

# 2. High-res fractal mountain rings
def rebuild_mountains(name, inner_r, outer_r, base_h, peak_amp, seed, segs, mat):
    remove_obj(name)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    rings = []
    for i in range(segs):
        a = (i / segs) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        n1 = 0.50 * math.sin(a * 4 + seed)
        n2 = 0.28 * abs(math.sin(a * 9 - seed * 1.3))
        n3 = 0.20 * math.sin(a * 17 + seed * 0.7)
        n4 = 0.11 * math.cos(a * 31 + seed * 2.1)
        n5 = 0.06 * math.sin(a * 53 - seed * 0.4)
        peak = max(8.0, base_h + (n1 * 0.45 + n2 + n3 + n4 + n5) * peak_amp)
        if sa < -0.55 and ca < -0.2:
            peak *= 0.58
        mid_r = (inner_r + outer_r) * 0.48 + math.sin(a * 6 + seed) * 12.0 + math.cos(a * 15) * 4.5
        profile = [
            (inner_r, -2.5),
            (inner_r + (mid_r - inner_r) * 0.30, peak * 0.24 + math.sin(a * 21 + seed) * 1.8),
            (inner_r + (mid_r - inner_r) * 0.62, peak * 0.60 + math.cos(a * 29 - seed) * 2.6),
            (mid_r, peak),
            (mid_r + (outer_r - mid_r) * 0.45, peak * 0.52 + math.sin(a * 19) * 2.2),
            (outer_r, -3.5),
        ]
        rings.append([bm.verts.new((ca * r, sa * r - 4.0, z)) for r, z in profile])
    for i in range(segs):
        c0, c1 = rings[i], rings[(i + 1) % segs]
        for j in range(5):
            f = bm.faces.new((c0[j], c1[j], c1[j + 1], c0[j + 1]))
            f.smooth = True
            for lp in f.loops:
                lp[uv].uv = (i * 0.06, j * 0.35)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mm = bpy.data.meshes.new(name)
    bm.to_mesh(mm)
    bm.free()
    mm.materials.append(mat)
    oo = bpy.data.objects.new(name, mm)
    oo.parent = grp_env
    col_env.objects.link(oo)

rebuild_mountains("MESH_Env_MountainFoothills", 76.0, 140.0, 8.0, 19.0, 1.3, 140, mat_lawn)
rebuild_mountains("MESH_Env_MountainRange", 125.0, 222.0, 18.0, 38.0, 4.7, 168, mat_rock)

# 3. Organic continuous flame-shaped Italian Cypress
bm = bmesh.new()
res = bmesh.ops.create_cone(
    bm, cap_ends=True, segments=8, radius1=0.13, radius2=0.09, depth=1.0,
    matrix=Matrix.Translation((0, 0, 0.5)),
)
for f in {f for v in res["verts"] for f in v.link_faces}:
    f.material_index = 0
rings_c = []
H_ROWS = 14
R_SEGS = 12
for ir in range(H_ROWS + 1):
    t = ir / H_ROWS
    z = 0.85 + t * 6.85
    base_r = 0.03 if ir == H_ROWS else 0.72 * math.pow(math.sin(math.pi * min(0.99, 0.14 + 0.86 * t)), 0.72) * (1.0 - 0.32 * t)
    ring = []
    for s in range(R_SEGS):
        a = (s / R_SEGS) * math.pi * 2.0
        bump = 1.0 + 0.18 * math.sin(a * 5 + t * 14.0) + 0.10 * math.cos(a * 3 - t * 22.0)
        r = max(0.02, base_r * bump)
        ring.append(bm.verts.new((math.cos(a) * r, math.sin(a) * r, z)))
    rings_c.append(ring)
for ir in range(H_ROWS):
    r0, r1 = rings_c[ir], rings_c[ir + 1]
    for s in range(R_SEGS):
        sn = (s + 1) % R_SEGS
        f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
        f.material_index = 1
        f.smooth = True
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
old_c_mesh = bpy.data.meshes.get("MESH_Env_Cypress_Shared")
if old_c_mesh:
    bm.to_mesh(old_c_mesh)
    bm.free()
    old_c_mesh.update()
else:
    bm.free()

# Re-seat foliage & bollards cleanly
for o in col_env.objects:
    if o.name.startswith(("MESH_Env_Cypress_", "MESH_Env_OuterPalm_", "MESH_Env_GardenShrub_", "MESH_Env_PathBollards_")):
        if abs(o.location.x) < 17.5 and -18.5 < o.location.y < 10.5:
            o.location.z = -0.02
        else:
            o.location.z = max(-0.04, terrain_z(o.location.x, o.location.y))

bpy.ops.wm.save_as_mainfile(filepath=CKPT_IN)

# Export villa_environment_backdrop.glb
win = bpy.context.window_manager.windows[0]
screen = win.screen
area = next((a for a in screen.areas if a.type == "VIEW_3D"), screen.areas[0])
region = next((r for r in area.regions if r.type == "WINDOW"), area.regions[0])

bpy.ops.object.select_all(action="DESELECT")
sel = []
for o in col_env.objects:
    o.hide_viewport = False
    o.select_set(True)
    sel.append(o)

out_glb = os.path.join(OUT_V110, "villa_environment_backdrop.glb")
with bpy.context.temp_override(window=win, screen=screen, area=area, region=region, active_object=sel[0], selected_objects=sel):
    bpy.ops.export_scene.gltf(
        filepath=out_glb,
        export_format="GLB",
        use_selection=True,
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_cameras=False,
        export_lights=False,
        export_extras=False,
        export_animations=False,
    )

# Copy unchanged immutable v1.0.0 chunks into v1.1.0 release folder
for fn in ("villa_exterior_shell.glb", "villa_interior_ground.glb", "villa_interior_first.glb", "villa_interior_terrace.glb"):
    shutil.copy2(os.path.join(V100, fn), os.path.join(OUT_V110, fn))

print(json.dumps({"status": "OK", "exported": out_glb, "sizeBytes": os.path.getsize(out_glb)}))
