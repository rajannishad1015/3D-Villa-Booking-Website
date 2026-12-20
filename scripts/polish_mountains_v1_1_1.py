"""Polished 3-tier natural alpine/coastal mountain massifs (<0.5s, zero-hang).
Uses pre-generated 1024x1024 elevation-mapped PBR textures in blender_src/textures/
(dark moss base -> stratified slate granite cliffs -> frost-dusted alpine crests)
and pure mesh.from_pydata() with broad sweeping natural ridge shoulders (no conical spikes).

Opens:   blender_src/villa_v012_mountains.blend (or villa_v011_environment.blend)
Saves:   blender_src/villa_v012_mountains.blend
Exports: artifacts/blender_exports/v1.1.1/villa_environment_backdrop.glb
"""
import os
import math
import json
import shutil
import bpy

ROOT = r"c:\Users\rajan\Downloads\luxury_modern_villa_3d_docs_v1_locked\luxury_modern_villa_3d_docs"
CKPT_V12 = os.path.join(ROOT, "blender_src", "villa_v012_mountains.blend")
CKPT_V11 = os.path.join(ROOT, "blender_src", "villa_v011_environment.blend")
TEX_DIR = os.path.join(ROOT, "blender_src", "textures")
V110 = os.path.join(ROOT, "artifacts", "blender_exports", "v1.1.0")
V111 = os.path.join(ROOT, "artifacts", "blender_exports", "v1.1.1")
os.makedirs(os.path.join(V111, "previews"), exist_ok=True)

src_ckpt = CKPT_V12 if os.path.exists(CKPT_V12) else CKPT_V11
if bpy.data.filepath != src_ckpt:
    bpy.ops.wm.open_mainfile(filepath=src_ckpt)

col_env = bpy.data.collections["COL_09_Environment_Backdrop"]
grp_env = bpy.data.objects["GRP_Env_Backdrop"]
mat_rock = bpy.data.materials["MAT_Env_MountainRock"]
mat_lawn = bpy.data.materials["MAT_Env_GardenLawn"]

def load_packed_img(filename, non_color=False):
    path = os.path.join(TEX_DIR, filename)
    old = bpy.data.images.get(filename)
    if old:
        bpy.data.images.remove(old, do_unlink=True)
    im = bpy.data.images.load(path, check_existing=False)
    im.name = filename
    im.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
    im.pack()
    return im

# Wire pre-generated 1024x1024 alpine mountain PBR maps into MAT_Env_MountainRock
mat_rock.use_nodes = True
nt = mat_rock.node_tree
nt.nodes.clear()
out = nt.nodes.new("ShaderNodeOutputMaterial")
bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

tb = nt.nodes.new("ShaderNodeTexImage")
tb.image = load_packed_img("tex_env_mountain_bc.png", non_color=False)
nt.links.new(tb.outputs["Color"], bsdf.inputs["Base Color"])

to = nt.nodes.new("ShaderNodeTexImage")
to.image = load_packed_img("tex_env_mountain_orm.png", non_color=True)
sep = nt.nodes.new("ShaderNodeSeparateColor")
nt.links.new(to.outputs["Color"], sep.inputs["Color"])
nt.links.new(sep.outputs["Green"], bsdf.inputs["Roughness"])
nt.links.new(sep.outputs["Blue"], bsdf.inputs["Metallic"])

tn = nt.nodes.new("ShaderNodeTexImage")
tn.image = load_packed_img("tex_env_mountain_nrm.png", non_color=True)
nm = nt.nodes.new("ShaderNodeNormalMap")
nm.inputs["Strength"].default_value = 0.90
nt.links.new(tn.outputs["Color"], nm.inputs["Color"])
nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])

def remove_obj(name):
    o = bpy.data.objects.get(name)
    if o:
        bpy.data.objects.remove(o, do_unlink=True)
    m = bpy.data.meshes.get(name)
    if m and m.users == 0:
        bpy.data.meshes.remove(m)

def natural_ridge(a, rn, seed):
    # Broad natural coastal/alpine massif silhouette (no conical shark-tooth spikes)
    w1 = 0.50 + 0.50 * math.sin(a * 2.0 + seed)
    w2 = 0.50 + 0.50 * math.cos(a * 3.0 - seed * 1.1 + rn * 0.4)
    w3 = 0.50 + 0.50 * math.sin(a * 5.0 + seed * 0.7 - rn * 0.7)
    w4 = 0.50 + 0.50 * math.cos(a * 9.0 - seed * 1.7 + rn * 1.1)
    w5 = 0.50 + 0.50 * math.sin(a * 14.0 + seed * 2.3 + rn * 1.5)
    h = 0.36 * w1 + 0.28 * w2 + 0.18 * w3 + 0.11 * w4 + 0.07 * w5
    shoulder = 0.09 * math.sin(a * 7.0 + rn * 4.2 + seed) * (1.0 - abs(rn - 0.38))
    return max(0.08, h + shoulder)

def build_natural_range(name, inner_r, outer_r, base_h, peak_amp, seed, segs, radial_steps, mat, hero_balance=False):
    remove_obj(name)
    verts = []
    faces = []
    heights = []
    max_z = 1.0

    for i in range(segs):
        a = (i / segs) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        mod = 1.0
        if hero_balance:
            d_l = abs(math.atan2(math.sin(a - 2.15), math.cos(a - 2.15)))
            d_r = abs(math.atan2(math.sin(a - 0.65), math.cos(a - 0.65)))
            mod += 0.26 * math.exp(-(d_l * d_l) / 0.45)
            mod += 0.22 * math.exp(-(d_r * d_r) / 0.42)
        if sa < -0.55 and ca < -0.2:
            mod *= 0.68

        spine_r = (inner_r + outer_r) * 0.50 + math.sin(a * 3.0 + seed) * 16.0 + math.cos(a * 5.0 - seed) * 8.0
        crest_rn = 0.48 + 0.07 * math.sin(a * 4.0 + seed)

        for j in range(radial_steps):
            rn = j / (radial_steps - 1)
            if rn <= crest_rn:
                t = rn / crest_rn
                r = inner_r + (spine_r - inner_r) * t
                profile = (t * t * (3.0 - 2.0 * t)) ** 0.92
            else:
                t = (rn - crest_rn) / (1.0 - crest_rn)
                r = spine_r + (outer_r - spine_r) * t
                profile = 1.0 - (t * t * (3.0 - 2.0 * t))
            nr = natural_ridge(a, rn, seed)
            crag = 0.94 + 0.06 * math.sin(a * 19.0 + rn * 5.0 + seed)
            z = -3.0 if (j == 0 or j == radial_steps - 1) else max(-1.5, (base_h + nr * peak_amp) * mod * profile * crag - 1.5)
            max_z = max(max_z, z)
            verts.append((ca * r, sa * r - 4.0, z))
            heights.append(z)

    for i in range(segs):
        inext = (i + 1) % segs
        for j in range(radial_steps - 1):
            a0 = i * radial_steps + j
            b0 = inext * radial_steps + j
            faces.append((a0, b0, b0 + 1, a0 + 1))

    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))

    uv_layer = mesh.uv_layers.new(name="UVMap")
    uvs = []
    for i in range(segs):
        u0 = (i / segs) * 12.0
        u1 = ((i + 1) / segs) * 12.0
        inext = (i + 1) % segs
        for j in range(radial_steps - 1):
            a0 = i * radial_steps + j
            b0 = inext * radial_steps + j
            uvs.extend([
                u0, max(0.02, min(0.98, (heights[a0] + 2.0) / (max_z + 2.0))),
                u1, max(0.02, min(0.98, (heights[b0] + 2.0) / (max_z + 2.0))),
                u1, max(0.02, min(0.98, (heights[b0 + 1] + 2.0) / (max_z + 2.0))),
                u0, max(0.02, min(0.98, (heights[a0 + 1] + 2.0) / (max_z + 2.0))),
            ])
    uv_layer.data.foreach_set("uv", uvs)
    mesh.materials.append(mat)
    obj = bpy.data.objects.new(name, mesh)
    obj.parent = grp_env
    col_env.objects.link(obj)
    return len(mesh.polygons) * 2, round(max_z, 2)

t1 = build_natural_range("MESH_Env_MountainFoothills", 72.0, 138.0, 6.0, 15.0, 1.4, 160, 10, mat_lawn, hero_balance=False)
t2 = build_natural_range("MESH_Env_MountainRange", 122.0, 210.0, 14.0, 32.0, 4.7, 192, 12, mat_rock, hero_balance=True)
t3 = build_natural_range("MESH_Env_MountainDistantPeaks", 195.0, 315.0, 24.0, 48.0, 9.2, 192, 12, mat_rock, hero_balance=True)

for o in bpy.data.objects:
    if o.type == "CAMERA":
        o.data.clip_end = 600.0

bpy.ops.wm.save_as_mainfile(filepath=CKPT_V12)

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

out_glb = os.path.join(V111, "villa_environment_backdrop.glb")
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

for fn in ("villa_exterior_shell.glb", "villa_interior_ground.glb", "villa_interior_first.glb", "villa_interior_terrace.glb"):
    shutil.copy2(os.path.join(V110, fn), os.path.join(V111, fn))

print(json.dumps({
    "status": "OK",
    "saved": CKPT_V12,
    "exported": out_glb,
    "sizeBytes": os.path.getsize(out_glb),
    "foothills": t1,
    "midRange": t2,
    "distantPeaks": t3,
    "totalMaterials": len(bpy.data.materials),
}, indent=2))
