"""C4GAN sitesi için dört farklı ev (Blender).
- Her ev ayrı ayrı ışığı dokuya pişirilir → out/evler.glb (3D şehir halkası için)
- Evler yan yana dizilip şeffaf arka planla render alınır → out/sokak.webp (açılış ekranı için)
Çalıştırma: python3 houses.py
"""
import os, math, random, time
from math import radians, pi

SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'modelleri_olustur.py'), encoding='utf-8').read()
exec(SRC.split('# ------------------------------------------------------------------ ATÖLYE')[0])      # malzemeler + yardımcılar
exec(SRC[SRC.index('# ------------------------------------------------------------------ LAMBA'):SRC.index('t0 = time.time()')])

_finish0 = finish
def finish(o, mat, bevel=0.0, segs=1):   # evlerde tek kademeli pah: daha az köşe, daha küçük dosya
    return _finish0(o, mat, bevel, 1)

OUT = os.environ.get('OUT', '/home/claude/blender/out')
RES = int(os.environ.get('HOUSE_RES', '1024'))
SAMPLES = int(os.environ.get('SAMPLES', '64'))
RENDER_SAMPLES = int(os.environ.get('RENDER_SAMPLES', '64'))
os.makedirs(OUT, exist_ok=True)

# ------------------------------------------------------------------ ek malzemeler
def plaster(name, c1, c2):
    m, nt, b = new_mat(name)
    v = obj_coords(nt)
    f = ramp(nt, noise(nt, v, 1.6, 4.0), .3, .7)
    link(nt, mix_rgb(nt, f, c1, c2), b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .7
    return m

def roof_mat(name, c1, c2):
    m, nt, b = new_mat(name)
    v = obj_coords(nt)
    w = nt.nodes.new('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = 'Z'
    w.inputs['Scale'].default_value = 2.4; w.inputs['Distortion'].default_value = 0
    link(nt, v, w.inputs['Vector'])
    link(nt, mix_rgb(nt, ramp(nt, w.outputs['Fac'], .15, .35), c1, c2), b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .3
    return m

def awning_mat(name, c1, c2):
    m, nt, b = new_mat(name)
    sep = nt.nodes.new('ShaderNodeSeparateXYZ'); link(nt, obj_coords(nt), sep.inputs['Vector'])
    mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 6.0
    s = nt.nodes.new('ShaderNodeMath'); s.operation = 'SINE'
    gt = nt.nodes.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = 0
    link(nt, sep.outputs['X'], mul.inputs[0]); link(nt, mul.outputs[0], s.inputs[0]); link(nt, s.outputs[0], gt.inputs[0])
    link(nt, mix_rgb(nt, gt.outputs[0], c1, c2), b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .6
    return m

M.update(
    p_cream=plaster('SivaKrem', (0.66, 0.57, 0.42, 1), (0.76, 0.68, 0.53, 1)),
    p_blue=plaster('SivaMavi', (0.36, 0.45, 0.52, 1), (0.45, 0.55, 0.62, 1)),
    p_sage=plaster('SivaAdacayi', (0.42, 0.52, 0.42, 1), (0.52, 0.62, 0.50, 1)),
    p_ochre=plaster('SivaHardal', (0.62, 0.40, 0.18, 1), (0.72, 0.50, 0.25, 1)),
    r_terra=roof_mat('KiremitKirmizi', (0.22, 0.05, 0.03, 1), (0.58, 0.17, 0.07, 1)),
    r_slate=roof_mat('KurşunGri', (0.06, 0.07, 0.09, 1), (0.20, 0.22, 0.26, 1)),
    glass_dark=mat_flat('CamKaranlik', (0.03, 0.05, 0.08, 1), .08, 0.3),
    shop=mat_flat('Vitrin', (0.05, 0.04, 0.03, 1), .1, 0, (1.0, 0.78, 0.48, 1), 1.6),
    aw_green=awning_mat('TenteYesil', (0.05, 0.35, 0.22, 1), (0.9, 0.88, 0.82, 1)),
    aw_blue=awning_mat('TenteMavi', (0.08, 0.2, 0.5, 1), (0.9, 0.88, 0.82, 1)),
    rail=mat_flat('Korkuluk', (0.04, 0.05, 0.06, 1), .35, .6),
)

# ------------------------------------------------------------------ parçalar
FH, BASE = 3.0, .5          # kat yüksekliği, kaide

def win_front(P, cx, cz, fy, w, h, lit, shutters=None):
    P.append(box('Cerceve', (w + .28, .26, h + .28), (cx, fy - .05, cz), M['frame'], bevel=.02))
    P.append(box('Cam', (w, .1, h), (cx, fy - .14, cz), M['glass'] if lit else M['glass_dark'], bevel=0))
    P.append(box('Kayit', (.07, .09, h), (cx, fy - .21, cz), M['frame'], bevel=0))
    P.append(box('Kayit', (w, .09, .07), (cx, fy - .21, cz + h * .15), M['frame'], bevel=0))
    P.append(box('Denizlik', (w + .5, .38, .12), (cx, fy - .2, cz - h / 2 - .14), M['stone'], bevel=.02))
    if shutters:
        for s in (-1, 1):
            P.append(box('Kepenk', (w * .48, .07, h + .15), (cx + s * (w / 2 + w * .24 + .16), fy - .08, cz), shutters, bevel=.01))

def win_side(P, cx, cy, cz, w, h, lit):
    sx = 1 if cx > 0 else -1
    P.append(box('Cerceve', (.26, w + .28, h + .28), (cx + sx * .05, cy, cz), M['frame'], bevel=.02))
    P.append(box('Cam', (.1, w, h), (cx + sx * .14, cy, cz), M['glass'] if lit else M['glass_dark'], bevel=0))
    P.append(box('Denizlik', (.38, w + .5, .12), (cx + sx * .2, cy, cz - h / 2 - .14), M['stone'], bevel=.02))

def door(P, cx, fy, w=1.3, h=2.5):
    P.append(box('KapiCerceve', (w + .4, .28, h + .25), (cx, fy - .05, BASE + h / 2), M['frame'], bevel=.02))
    P.append(box('Kapi', (w, .18, h), (cx, fy - .15, BASE + h / 2 - .05), M['wood'], bevel=.02))
    P.append(box('KapiPanel', (w * .7, .05, h * .3), (cx, fy - .26, BASE + h * .7), M['wood'], bevel=.01))
    P.append(sphere('Tokmak', .06, (cx + w * .35, fy - .28, BASE + h * .45), M['brass'], seg=8, ring=6))
    P.append(box('Basamak', (w + 1.0, .8, .25), (cx, fy - .4, .125), M['stone'], bevel=.02))

def balcony(P, cx, fy, zf, w):
    P.append(box('BalkonDoseme', (w, 1.1, .16), (cx, fy - .55, zf), M['stone'], bevel=.02))
    P.append(box('BalkonKupesteMn', (w, .05, .05), (cx, fy - 1.07, zf + 1.0), M['rail'], bevel=0))
    for s in (-1, 1):
        P.append(box('BalkonKupesteYan', (.05, 1.05, .05), (cx + s * (w / 2 - .03), fy - .55, zf + 1.0), M['rail'], bevel=0))
    n = int(w / .22)
    for i in range(n + 1):
        x = cx - w / 2 + .05 + i * (w - .1) / n
        P.append(box('Parmaklik', (.03, .03, .92), (x, fy - 1.07, zf + .54), M['rail'], bevel=0))

def walls(P, W, D, floors, wall):
    H = BASE + floors * FH
    P.append(box('Duvar', (W, D, H - BASE), (0, 0, BASE + (H - BASE) / 2), wall, bevel=.04))
    P.append(box('Kaide', (W + .25, D + .25, BASE), (0, 0, BASE / 2), M['stone'], bevel=.03))
    for i in range(1, floors):
        P.append(box('KatSilme', (W + .16, D + .16, .16), (0, 0, BASE + i * FH), M['stone'], bevel=.02))
    return H

def gable(P, W, D, z0, rh, over, roofm, wall):
    half = D / 2 + over
    L = math.hypot(half, rh); ang = math.atan2(rh, half)
    for s in (-1, 1):
        P.append(box('CatiYuzu', (W + 2 * over, L + .05, .22), (0, s * half / 2, z0 + rh / 2 - .05), roofm, rot=(-s * ang, 0, 0), bevel=.02))
    P.append(box('Mahya', (W + 2 * over + .1, .3, .25), (0, 0, z0 + rh + .02), roofm, bevel=.03))
    for sx in (-1, 1):   # alın üçgenleri
        bm = bmesh.new()
        x0, x1 = sx * (W / 2 - .02), sx * (W / 2 + .02)
        vs = [bm.verts.new(v) for v in [(x0, -D / 2, z0), (x0, D / 2, z0), (x0, 0, z0 + rh * D / 2 / half),
                                        (x1, -D / 2, z0), (x1, D / 2, z0), (x1, 0, z0 + rh * D / 2 / half)]]
        bm.faces.new([vs[0], vs[1], vs[2]]); bm.faces.new([vs[3], vs[5], vs[4]])
        for a, b in ((0, 1), (1, 2), (2, 0)):
            bm.faces.new([vs[a], vs[b], vs[b + 3], vs[a + 3]])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        me = bpy.data.meshes.new('Alin'); bm.to_mesh(me); bm.free()
        o = bpy.data.objects.new('Alin', me); scene.collection.objects.link(o)
        P.append(finish(o, wall))
    P.append(box('Sacak', (W + .3, D + .3, .2), (0, 0, z0 - .1), M['frame'], bevel=.02))

def hip(P, W, D, z0, rh, over, roofm):
    rw, rd = W + 2 * over, D + 2 * over
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=1, radius2=0, depth=1, location=(0, 0, z0 + rh / 2), rotation=(0, 0, pi / 4))
    r = bpy.context.active_object; r.name = 'Cati'
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    r.scale = (rw / math.sqrt(2), rd / math.sqrt(2), rh)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    P.append(finish(r, roofm))
    P.append(box('Sacak', (W + .5, D + .5, .25), (0, 0, z0 - .1), M['frame'], bevel=.02))

def flat_roof(P, W, D, z0):
    P.append(box('DamDoseme', (W + .2, D + .2, .25), (0, 0, z0 + .12), M['stone'], bevel=.02))
    for s in (-1, 1):
        P.append(box('Parapet', (W + .3, .3, .7), (0, s * (D / 2 + .0), z0 + .6), M['stone'], bevel=.02))
        P.append(box('Parapet', (.3, D + .3, .7), (s * (W / 2 + .0), 0, z0 + .6), M['stone'], bevel=.02))

def chimney(P, x, y, ztop):
    P.append(box('Baca', (.7, .7, 2.0), (x, y, ztop - .6), M['brick'], bevel=.02))
    P.append(box('BacaKapak', (.9, .9, .14), (x, y, ztop + .45), M['stone'], bevel=.02))

def corners(P, W, D, H):
    for sx in (-1, 1):
        for sy in (-1, 1):
            P.append(box('Kose', (.45, .45, H - BASE), (sx * (W / 2 - .15), sy * (D / 2 - .15), BASE + (H - BASE) / 2), M['brick'], bevel=.02))

def finish_house(P, name, roof_z):
    P[0]['roof_z'] = roof_z
    return join(P, name)

# ------------------------------------------------------------------ evler
def ev_a(rng):      # 2 katlı, beşik çatı, krem
    P = []; W, D, F = 8.0, 7.0, 2
    H = walls(P, W, D, F, M['p_cream']); corners(P, W, D, H); fy = -D / 2
    door(P, 0, fy)
    for x in (-2.6, 2.6): win_front(P, x, BASE + 1.6, fy, 1.4, 1.6, rng.random() < .6)
    for x in (-2.6, 0, 2.6): win_front(P, x, BASE + FH + 1.5, fy, 1.3, 1.7, rng.random() < .6, M['frame'])
    for sx in (-W / 2, W / 2):
        for f in range(F): win_side(P, sx, .3, BASE + f * FH + 1.6, 1.2, 1.5, rng.random() < .5)
    gable(P, W, D, H, 2.6, .5, M['r_terra'], M['p_cream'])
    chimney(P, 2.4, 1.6, H + 2.4)
    return finish_house(P, 'ev_a', (H - .3, H + .3, W / 2 + .2, D / 2 + .2))

def ev_b(rng):      # 3 katlı apartman, düz çatı, dükkan
    P = []; W, D, F = 7.0, 7.0, 3
    H = walls(P, W, D, F, M['p_blue']); fy = -D / 2
    P.append(box('VitrinCerceve', (4.4, .28, 2.3), (-.9, fy - .05, BASE + 1.35), M['frame'], bevel=.02))
    P.append(box('Vitrin', (4.1, .1, 2.0), (-.9, fy - .14, BASE + 1.35), M['shop'], bevel=0))
    P.append(box('Tente', (4.8, 1.5, .08), (-.9, fy - .72, BASE + 2.85), M['aw_green'], rot=(radians(-20), 0, 0), bevel=.01))
    door(P, 2.5, fy, 1.1, 2.4)
    for f in (1, 2):
        z = BASE + f * FH
        for x in (-1.7, 1.7): win_front(P, x, z + 1.5, fy, 1.3, 1.8, rng.random() < .6)
        balcony(P, -1.7, fy, z + .05, 2.2)
    for sx in (-W / 2, W / 2):
        for f in range(1, F): win_side(P, sx, 0, BASE + f * FH + 1.6, 1.2, 1.5, rng.random() < .5)
    flat_roof(P, W, D, H)
    return finish_house(P, 'ev_b', (H - .3, H + .4, W / 2 + .2, D / 2 + .2))

def ev_c(rng):      # 2 katlı, kırma çatı, adaçayı yeşili
    P = []; W, D, F = 10.0, 7.5, 2
    H = walls(P, W, D, F, M['p_sage']); fy = -D / 2
    door(P, 0, fy, 1.4, 2.6)
    P.append(box('GirisSacak', (2.8, 1.3, .14), (0, fy - .6, BASE + 2.95), M['r_slate'], rot=(radians(-12), 0, 0), bevel=.02))
    for x in (-3.4, -1.9, 1.9, 3.4)[::3]: pass
    for x in (-3.2, 3.2): win_front(P, x, BASE + 1.6, fy, 1.6, 1.6, rng.random() < .6, M['frame'])
    for x in (-3.2, 0, 3.2): win_front(P, x, BASE + FH + 1.5, fy, 1.4, 1.7, rng.random() < .6)
    for sx in (-W / 2, W / 2):
        for f in range(F): win_side(P, sx, 0, BASE + f * FH + 1.6, 1.3, 1.5, rng.random() < .5)
    hip(P, W, D, H, 2.8, .6, M['r_slate'])
    return finish_house(P, 'ev_c', (H - .3, H + .3, W / 2 + .2, D / 2 + .2))

def ev_d(rng):      # 3 katlı, beşik çatı, hardal
    P = []; W, D, F = 9.0, 8.0, 3
    H = walls(P, W, D, F, M['p_ochre']); corners(P, W, D, H); fy = -D / 2
    door(P, 0, fy)
    for x in (-2.9, 2.9): win_front(P, x, BASE + 1.6, fy, 1.4, 1.6, rng.random() < .6)
    P.append(box('DukkanTente', (2.4, 1.1, .08), (2.9, fy - .55, BASE + 2.75), M['aw_blue'], rot=(radians(-20), 0, 0), bevel=.01))
    for f in (1, 2):
        for x in (-2.9, 0, 2.9): win_front(P, x, BASE + f * FH + 1.5, fy, 1.3, 1.8, rng.random() < .6, M['frame'] if f == 2 else None)
    balcony(P, 0, fy, BASE + FH + .05, 2.4)
    for sx in (-W / 2, W / 2):
        for f in range(F): win_side(P, sx, .4, BASE + f * FH + 1.6, 1.2, 1.5, rng.random() < .5)
    gable(P, W, D, H, 3.0, .5, M['r_slate'], M['p_ochre'])
    chimney(P, -2.6, 1.8, H + 2.8)
    return finish_house(P, 'ev_d', (H - .3, H + .3, W / 2 + .2, D / 2 + .2))

rng = random.Random(7)
t0 = time.time()
HOUSES = [ev_a(rng), ev_b(rng), ev_c(rng), ev_d(rng)]
for h in HOUSES:
    print(h.name, 'tris', sum(len(p.vertices) - 2 for p in h.data.polygons), flush=True)

# ------------------------------------------------------------------ gece ışığı (atölyeyle aynı)
world = bpy.data.worlds.new('Gece'); scene.world = world
try:
    world.use_nodes = True
except Exception:
    pass
bg = world.node_tree.nodes.get('Background')
bg.inputs['Color'].default_value = (0.035, 0.055, 0.095, 1); bg.inputs['Strength'].default_value = 1.0
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0))
ground = bpy.context.active_object; ground.name = 'Zemin'; ground.data.materials.append(M['ground'])
ground.scale = (40, 30, 1); ground.location = (0, -10, 0)
bpy.ops.object.light_add(type='SUN', rotation=(radians(55), 0, radians(-35)))
moon = bpy.context.active_object; moon.data.energy = 0.8; moon.data.color = (0.55, 0.68, 1.0)
bpy.ops.object.light_add(type='AREA', location=(0, -22, 18), rotation=(radians(52), 0, 0))
fill = bpy.context.active_object; fill.data.energy = 1500; fill.data.size = 14; fill.data.color = (0.6, 0.72, 1.0)
WARM = (1.0, 0.68, 0.36)
bpy.ops.object.light_add(type='POINT', location=(3.5, -7.5, 5.2))
street = bpy.context.active_object; street.data.energy = 800; street.data.color = WARM; street.data.shadow_soft_size = .25

scene.render.engine = 'CYCLES'; scene.cycles.device = 'CPU'
scene.cycles.samples = SAMPLES; scene.cycles.use_denoising = False
scene.render.bake.margin = 8
try:
    scene.render.bake.margin_type = 'EXTEND'
except Exception:
    pass

EXPOSURE = float(os.environ.get('EXPOSURE', '2.2'))
def tonemap(lin):
    v = 1.0 - np.exp(-lin * EXPOSURE)
    v = np.where(v <= 0.0031308, v * 12.92, 1.055 * np.power(np.clip(v, 0, 1), 1 / 2.4) - 0.055)
    bgr = (np.clip(v, 0, 1) * 255 + .5).astype(np.uint8)[:, :, ::-1]
    return cv2.fastNlMeansDenoisingColored(bgr, None, 7, 7, 5, 15)

def bake(obj, res, name):
    bpy.ops.object.select_all(action='DESELECT'); obj.select_set(True); bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=radians(66), island_margin=0.004)
    bpy.ops.object.mode_set(mode='OBJECT')
    img = bpy.data.images.new(name + '_raw', res, res, alpha=False, float_buffer=True)
    nodes = []
    for slot in obj.material_slots:
        nt = slot.material.node_tree
        n = nt.nodes.new('ShaderNodeTexImage'); n.image = img; nt.nodes.active = n; nodes.append((nt, n))
    t = time.time(); bpy.ops.object.bake(type='COMBINED')
    print('bake', name, round(time.time() - t, 1), 's', flush=True)
    px = np.array(img.pixels[:], dtype=np.float32).reshape(res, res, 4)[::-1, :, :3]
    path = os.path.join(OUT, name + '.png'); cv2.imwrite(path, tonemap(px))
    for nt, n in nodes:
        nt.nodes.remove(n)
    bpy.data.images.remove(img)
    return bpy.data.images.load(path)

# her evi tek başına merkezde pişir, diğerleri uzakta beklesin
imgs = {}
for i, h in enumerate(HOUSES):
    for j, o in enumerate(HOUSES):
        o.location = (0, 0, 0) if o is h else (500 + j * 50, 500, 0)
    W = h.dimensions.x
    street.location = (W / 2 + 1.0, -h.dimensions.y / 2 - 3.5, 5.2)
    imgs[h.name] = bake(h, RES, h.name + '_bake')

# glb: dört ev tek dosyada, her biri kendi pişmiş dokusuyla
dups = []
for h in HOUSES:
    m, nt, b = new_mat(h.name + '_baked')
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = imgs[h.name]
    link(nt, tex.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 1.0
    d = h.copy(); d.data = h.data.copy(); d.name = h.name; scene.collection.objects.link(d)
    h.name = h.name + '_kaynak'; d.name = d.name.replace('.001', '')
    d.location = (0, 0, 0); d.data.materials.clear(); d.data.materials.append(m)
    for p in d.data.polygons:
        p.material_index = 0
    dups.append(d)
bpy.ops.object.select_all(action='DESELECT')
for d in dups:
    d.select_set(True)
kw = dict(filepath=os.path.join(OUT, 'evler.glb'), export_format='GLB', use_selection=True, export_yup=True,
          export_apply=True, export_materials='EXPORT', export_lights=False, export_cameras=False)
try:
    bpy.ops.export_scene.gltf(export_image_format='JPEG', export_image_quality=84, **kw)
except TypeError:
    bpy.ops.export_scene.gltf(**kw)
for d in dups:
    bpy.data.objects.remove(d)
print('glb evler', os.path.getsize(os.path.join(OUT, 'evler.glb')) // 1024, 'KB', flush=True)

# ------------------------------------------------------------------ açılış ekranı için sokak
bpy.data.objects.remove(street)
order = [HOUSES[0], HOUSES[1], HOUSES[3], HOUSES[2], HOUSES[1], HOUSES[0]]
placed, x, gap = [], 0.0, 2.6
for k, h in enumerate(order):
    o = h if h not in placed else h.copy()
    if o is not h:
        scene.collection.objects.link(o)
    W = h.dimensions.x
    o.location = (x + W / 2, 0, 0); placed.append(h)
    x += W + gap
total = x - gap
lamps = []
for k in range(len(order) - 1):
    pass
lamba = build_lamba()
lx = 0.0
for k, h in enumerate(order[:-1]):
    lx += h.dimensions.x + gap
    if k % 2 == 0:
        L = lamba.copy(); scene.collection.objects.link(L); L.location = (lx - gap / 2, -5.2, 0)
        bpy.ops.object.light_add(type='POINT', location=(lx - gap / 2, -5.2, 5.15))
        pl = bpy.context.active_object; pl.data.energy = 700; pl.data.color = WARM; pl.data.shadow_soft_size = .25
bpy.data.objects.remove(lamba)

ground.scale = (total + 60, 22, 1); ground.location = (total / 2, -7.5, 0)   # sadece evlerin önündeki ıslak kaldırım
bpy.ops.object.camera_add(location=(total / 2, -62, 6.2), rotation=(radians(90), 0, 0))
cam = bpy.context.active_object; scene.camera = cam; cam.data.lens = 35
scene.render.resolution_x, scene.render.resolution_y = 2400, 700
scene.render.film_transparent = True
scene.cycles.samples = RENDER_SAMPLES; scene.cycles.use_denoising = True
try:
    scene.view_settings.view_transform = 'AgX'
except Exception:
    pass
scene.view_settings.exposure = 1.0
scene.render.image_settings.color_mode = 'RGBA'
scene.render.filepath = os.path.join(OUT, 'sokak.png')
t = time.time(); bpy.ops.render.render(write_still=True); print('render sokak', round(time.time() - t, 1), 's', flush=True)
rgba = cv2.imread(os.path.join(OUT, 'sokak.png'), cv2.IMREAD_UNCHANGED)
rows = np.where(rgba[:, :, 3].max(axis=1) > 8)[0]
rgba = rgba[max(0, rows[0] - 12):, :, :]     # üstteki boş gökyüzünü kırp
cv2.imwrite(os.path.join(OUT, 'sokak.webp'), rgba, [cv2.IMWRITE_WEBP_QUALITY, 82])
print('webp', os.path.getsize(os.path.join(OUT, 'sokak.webp')) // 1024, 'KB')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'c4gan_evler.blend'))
print('toplam', round(time.time() - t0, 1), 's')
