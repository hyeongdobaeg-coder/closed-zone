# Blender 5.x headless: blender -b -P tree_cards.py -- <tree.gltf> <outdir> [res]
# For each tree object: low-poly trunk glb + 3 impostor card renders (ambient-lit albedo, RGBA) + meta json.
import bpy, bmesh, sys, os, json, math
from mathutils import Vector
argv = sys.argv[sys.argv.index('--') + 1:]
src, out = argv[0], argv[1]; RES = int(argv[2]) if len(argv) > 2 else 1024
os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
# GPU
try:
    pr = bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX', 'CUDA'):
        try:
            pr.compute_device_type = t; pr.get_devices()
            if any(d.type == t for d in pr.devices): break
        except Exception: pass
    for d in pr.devices: d.use = d.type != 'CPU'
    print('compute', pr.compute_device_type, [d.name for d in pr.devices if d.use])
except Exception as e: print('gpu setup', e)
sc.render.engine = 'CYCLES'; sc.cycles.device = 'GPU'; sc.cycles.samples = 64; sc.cycles.use_denoising = True
sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
w = bpy.data.worlds.new('W'); w.use_nodes = True; sc.world = w
bg = w.node_tree.nodes.get('Background'); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1.0
bpy.ops.import_scene.gltf(filepath=src)
trees = [o for o in sc.objects if o.type == 'MESH']
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.sensor_fit = 'VERTICAL'
meta = {}
for o in trees: o.hide_render = True
for o in trees:
    name = o.name.replace('_LOD0', '')
    bpy.context.view_layer.objects.active = o
    for x in sc.objects: x.select_set(x == o)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    vs = [v.co for v in o.data.vertices]
    zmin = min(v.z for v in vs); zmax = max(v.z for v in vs)
    # trunk centre = mean of low verts
    low = [v for v in vs if v.z < zmin + 0.5]; cx = sum(v.x for v in low) / len(low); cy = sum(v.y for v in low) / len(low)
    for v in o.data.vertices: v.co.x -= cx; v.co.y -= cy; v.co.z -= zmin
    o.data.update(); H = zmax - zmin
    R = max(math.hypot(v.co.x, v.co.y) for v in o.data.vertices)
    mats = [m.name if m else '' for m in o.data.materials]
    trunkIdx = {i for i, m in enumerate(mats) if 'trunk' in m}
    # trunk copy
    tr = o.copy(); tr.data = o.data.copy(); sc.collection.objects.link(tr)
    bm = bmesh.new(); bm.from_mesh(tr.data)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index not in trunkIdx], context='FACES')
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
    bm.to_mesh(tr.data); bm.free(); nf = len(tr.data.polygons)
    for x in sc.objects: x.select_set(x == tr)
    bpy.context.view_layer.objects.active = tr
    md = tr.modifiers.new('d', 'DECIMATE'); md.ratio = min(1, 500 / max(1, nf)); md.delimit = set()
    bpy.ops.object.modifier_apply(modifier='d')
    print(name, 'H', round(H, 2), 'R', round(R, 2), 'trunk', nf, '->', len(tr.data.polygons))
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, name + '_trunk.glb'), use_selection=True, export_format='GLB', export_image_format='JPEG', export_yup=True)
    # foliage copy for renders (no trunk)
    fo = o.copy(); fo.data = o.data.copy(); sc.collection.objects.link(fo)
    bm = bmesh.new(); bm.from_mesh(fo.data)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.material_index in trunkIdx], context='FACES')
    bm.to_mesh(fo.data); bm.free(); fo.hide_render = False
    # crown height range (for card placement)
    fz = [v.co.z for v in fo.data.vertices]; z0 = min(fz); z1 = max(fz)
    hh = (z1 - z0) * 1.03; zc = (z0 + z1) / 2
    cam.data.ortho_scale = hh
    sc.render.resolution_y = RES; sc.render.resolution_x = max(64, int(round(RES * (2 * R * 1.03) / hh / 16)) * 16)
    cw = hh * sc.render.resolution_x / sc.render.resolution_y
    views = []
    for i in range(3):
        a = i * math.pi / 3; d = Vector((math.sin(a), -math.cos(a), 0))
        cam.location = Vector((0, 0, zc)) + d * (R + 20); cam.data.clip_end = 2 * R + 60
        cam.rotation_euler = (math.pi / 2, 0, a)
        sc.render.filepath = os.path.join(out, f'{name}_v{i}.png'); bpy.ops.render.render(write_still=True)
        views.append(a)
    meta[name] = dict(H=H, R=R, cardW=cw, cardH=hh, cardZ=zc, views=views, res=[sc.render.resolution_x, RES])
    for x in (tr, fo): bpy.data.objects.remove(x, do_unlink=True)
json.dump(meta, open(os.path.join(out, os.path.basename(src).split('_1k')[0] + '_meta.json'), 'w'), indent=1)
print('DONE', meta)
