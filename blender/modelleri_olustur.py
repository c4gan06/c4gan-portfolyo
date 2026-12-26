"""C4GAN sitesi için atölye binası ve sokak lambası.
Çalıştırma: python3 build.py   (bpy paketiyle)
Çıktılar: out/c4gan_modeller.blend, out/atolye.glb, out/lamba.glb, out/*_bake.png, out/atolye_render.png
"""
import bpy, bmesh, os, math, sys, time
import numpy as np, cv2
from math import radians, pi

OUT = os.environ.get('OUT', '/home/claude/blender/out')
BAKE_RES = int(os.environ.get('BAKE_RES', '2048'))
LAMP_RES = int(os.environ.get('LAMP_RES', '1024'))
SAMPLES = int(os.environ.get('SAMPLES', '64'))
RENDER = os.environ.get('RENDER', '1') == '1'
RENDER_SAMPLES = int(os.environ.get('RENDER_SAMPLES', '64'))
os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'

# ------------------------------------------------------------------ malzemeler
def new_mat(name):
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    nt = m.node_tree
    bsdf = nt.nodes.get('Principled BSDF')
    return m, nt, bsdf

def link(nt, a, b):
    nt.links.new(a, b)

def obj_coords(nt):
    tc = nt.nodes.new('ShaderNodeTexCoord')
    return tc.outputs['Object']

def mix_rgb(nt, fac, c1, c2):
    mx = nt.nodes.new('ShaderNodeMix')
    mx.data_type = 'RGBA'
    link(nt, fac, mx.inputs['Factor'])
    mx.inputs['A'].default_value = c1
    mx.inputs['B'].default_value = c2
    return mx.outputs['Result']

def noise(nt, vec, scale, detail=4.0):
    n = nt.nodes.new('ShaderNodeTexNoise')
    n.inputs['Scale'].default_value = scale
    n.inputs['Detail'].default_value = detail
    link(nt, vec, n.inputs['Vector'])
    return n.outputs['Fac']

def ramp(nt, fac, lo, hi):
    r = nt.nodes.new('ShaderNodeMapRange')
    r.inputs['From Min'].default_value = lo
    r.inputs['From Max'].default_value = hi
    link(nt, fac, r.inputs['Value'])
    return r.outputs['Result']

def facade_vec(nt):
    """x+y yatayda, z dikeyde: hem ön hem yan duvarda düzgün desen."""
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    link(nt, obj_coords(nt), sep.inputs['Vector'])
    add = nt.nodes.new('ShaderNodeMath'); add.operation = 'ADD'
    link(nt, sep.outputs['X'], add.inputs[0]); link(nt, sep.outputs['Y'], add.inputs[1])
    comb = nt.nodes.new('ShaderNodeCombineXYZ')
    link(nt, add.outputs[0], comb.inputs['X']); link(nt, sep.outputs['Z'], comb.inputs['Y'])
    return comb.outputs['Vector']

def mat_plaster():
    m, nt, b = new_mat('Siva')
    v = obj_coords(nt)
    f = ramp(nt, noise(nt, v, 1.6, 4.0), .3, .7)
    link(nt, mix_rgb(nt, f, (0.62, 0.53, 0.40, 1), (0.74, 0.66, 0.52, 1)), b.inputs['Base Color'])
    stain = ramp(nt, noise(nt, v, 0.6, 2.0), .45, .75)
    rough = nt.nodes.new('ShaderNodeMath'); rough.operation = 'MULTIPLY_ADD'
    link(nt, stain, rough.inputs[0]); rough.inputs[1].default_value = .35; rough.inputs[2].default_value = .5
    link(nt, rough.outputs[0], b.inputs['Roughness'])
    return m

def mat_stone():
    m, nt, b = new_mat('Tas')
    br = nt.nodes.new('ShaderNodeTexBrick')
    br.inputs['Scale'].default_value = 2.2
    br.inputs['Mortar Size'].default_value = .025
    br.inputs['Color1'].default_value = (0.30, 0.29, 0.28, 1)
    br.inputs['Color2'].default_value = (0.40, 0.38, 0.35, 1)
    br.inputs['Mortar'].default_value = (0.12, 0.12, 0.12, 1)
    link(nt, facade_vec(nt), br.inputs['Vector'])
    link(nt, br.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .55
    return m

def mat_brick():
    m, nt, b = new_mat('Tugla')
    br = nt.nodes.new('ShaderNodeTexBrick')
    br.inputs['Scale'].default_value = 4.0
    br.inputs['Mortar Size'].default_value = .02
    br.inputs['Color1'].default_value = (0.42, 0.13, 0.07, 1)
    br.inputs['Color2'].default_value = (0.52, 0.19, 0.10, 1)
    br.inputs['Mortar'].default_value = (0.25, 0.22, 0.2, 1)
    link(nt, facade_vec(nt), br.inputs['Vector'])
    link(nt, br.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .7
    return m

def mat_roof():
    m, nt, b = new_mat('Kiremit')
    v = obj_coords(nt)
    w = nt.nodes.new('ShaderNodeTexWave')
    w.wave_type = 'BANDS'; w.bands_direction = 'Z'
    w.inputs['Scale'].default_value = 2.2
    w.inputs['Distortion'].default_value = 0.0
    link(nt, v, w.inputs['Vector'])
    rows = ramp(nt, w.outputs['Fac'], .15, .35)
    base = mix_rgb(nt, rows, (0.22, 0.05, 0.03, 1), (0.60, 0.17, 0.07, 1))
    var = ramp(nt, noise(nt, v, 5.0, 3.0), .3, .8)
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'
    mx.inputs['Factor'].default_value = .35
    link(nt, base, mx.inputs['A'])
    link(nt, mix_rgb(nt, var, (0.7, 0.7, 0.7, 1), (1, 1, 1, 1)), mx.inputs['B'])
    link(nt, mx.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .3   # ıslak kiremit
    return m

def mat_wood(dark=(0.10, 0.05, 0.025, 1), light=(0.22, 0.12, 0.06, 1)):
    m, nt, b = new_mat('Ahsap')
    w = nt.nodes.new('ShaderNodeTexWave')
    w.wave_type = 'BANDS'; w.bands_direction = 'X'
    w.inputs['Scale'].default_value = 3.0
    w.inputs['Distortion'].default_value = 6.0
    w.inputs['Detail'].default_value = 3.0
    link(nt, obj_coords(nt), w.inputs['Vector'])
    link(nt, mix_rgb(nt, w.outputs['Fac'], dark, light), b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .45
    return m

def mat_flat(name, col, rough=.5, metal=0.0, emit=None, strength=0.0):
    m, nt, b = new_mat(name)
    b.inputs['Base Color'].default_value = col
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = emit
        b.inputs['Emission Strength'].default_value = strength
    return m

def mat_awning():
    m, nt, b = new_mat('Tente')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    link(nt, obj_coords(nt), sep.inputs['Vector'])
    s = nt.nodes.new('ShaderNodeMath'); s.operation = 'SINE'
    mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 7.0
    link(nt, sep.outputs['X'], mul.inputs[0]); link(nt, mul.outputs[0], s.inputs[0])
    gt = nt.nodes.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = 0
    link(nt, s.outputs[0], gt.inputs[0])
    link(nt, mix_rgb(nt, gt.outputs[0], (0.85, 0.12, 0.06, 1), (0.95, 0.72, 0.15, 1)), b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .6
    return m

M = dict(
    plaster=mat_plaster(), stone=mat_stone(), brick=mat_brick(), roof=mat_roof(), wood=mat_wood(),
    frame=mat_wood((0.05, 0.08, 0.07, 1), (0.08, 0.12, 0.10, 1)),
    glass=mat_flat('Cam', (0.05, 0.04, 0.03, 1), .1, 0, (1.0, 0.70, 0.34, 1), 1.3),
    brass=mat_flat('Pirinc', (0.8, 0.6, 0.25, 1), .3, 1.0),
    awning=mat_awning(),
    sign=mat_flat('Tabela', (0.04, 0.16, 0.12, 1), .5),
    signtext=mat_flat('TabelaYazi', (0.9, 0.85, 0.7, 1), .4, 0, (1.0, 0.85, 0.55, 1), .6),
    pot=mat_flat('Saksi', (0.45, 0.16, 0.08, 1), .7),
    bush=mat_flat('Cali', (0.05, 0.18, 0.06, 1), .8),
    lampglow=mat_flat('LambaIsik', (0.9, 0.8, 0.6, 1), .2, 0, (1.0, 0.72, 0.38, 1), 2.2),
    metal=mat_flat('KoyuMetal', (0.03, 0.06, 0.05, 1), .32, .7),
    ground=mat_flat('Zemin', (0.03, 0.045, 0.06, 1), .2, 0),
)

# ------------------------------------------------------------------ yardımcılar
def finish(o, mat, bevel=0.0, segs=2):
    o.data.materials.append(mat)
    if bevel > 0:
        md = o.modifiers.new('Bevel', 'BEVEL'); md.width = bevel; md.segments = segs; md.limit_method = 'ANGLE'
    return o

def box(name, size, loc, mat, rot=(0, 0, 0), bevel=0.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o, mat, bevel)

def cyl(name, r, h, loc, mat, verts=24, r2=None, bevel=0.0):
    if r2 is None:
        bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc)
    else:
        bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r2, depth=h, location=loc)
    o = bpy.context.active_object; o.name = name
    bpy.ops.object.shade_smooth() if verts > 8 else None
    return finish(o, mat, bevel)

def sphere(name, r, loc, mat, seg=16, ring=10, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=ring, radius=r, location=loc)
    o = bpy.context.active_object; o.name = name; o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bpy.ops.object.shade_smooth()
    return finish(o, mat)

def apply_mods(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    for md in list(o.modifiers):
        bpy.ops.object.modifier_apply(modifier=md.name)

def cull_hidden(o, roof_z=None):
    """Kameranın hiç görmediği yüzleri sil (alt yüzler, çatının altında kalan üst yüzler): doku alanı boşa gitmesin."""
    bm = bmesh.new(); bm.from_mesh(o.data)
    kill = []
    for f in bm.faces:
        n = f.normal; c = f.calc_center_median()
        if n.z < -0.98 and c.z < 0.05:
            kill.append(f)
        elif o.get('roof_z') and n.z > 0.98 and o['roof_z'][0] <= c.z <= o['roof_z'][1] and abs(c.x) < o['roof_z'][2] and abs(c.y) < o['roof_z'][3]:
            kill.append(f)
    bmesh.ops.delete(bm, geom=kill, context='FACES')
    bm.to_mesh(o.data); bm.free()

def join(objs, name):
    for o in objs:
        apply_mods(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    j = bpy.context.active_object; j.name = name
    cull_hidden(j)
    return j

# ------------------------------------------------------------------ ATÖLYE
def build_atolye():
    P = []
    W, D, H = 11.0, 8.0, 6.0
    P.append(box('Duvar', (W, D, H), (0, 0, H / 2), M['plaster'], bevel=0.05))
    P.append(box('Kaide', (W + .3, D + .3, .7), (0, 0, .35), M['stone'], bevel=0.04))
    for sx in (-1, 1):
        for sy in (-1, 1):
            P.append(box('Kose', (.55, .55, H - .7), (sx * (W / 2 - .2), sy * (D / 2 - .2), .7 + (H - .7) / 2), M['stone'], bevel=0.03))
    P.append(box('Saçak', (W + .7, D + .7, .38), (0, 0, H + .19), M['frame'], bevel=0.04))
    # çatı (piramit)
    rw, rd, rh = W + 1.2, D + 1.2, 3.4
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=1, radius2=0, depth=1, location=(0, 0, H + .38 + rh / 2), rotation=(0, 0, pi / 4))
    roof = bpy.context.active_object; roof.name = 'Cati'
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    roof.scale = (rw / math.sqrt(2), rd / math.sqrt(2), rh)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    P.append(finish(roof, M['roof']))
    P.append(box('Baca', (.8, .8, 2.2), (3.0, 1.4, H + 2.6), M['brick'], bevel=0.03))
    P.append(box('BacaKapak', (1.0, 1.0, .15), (3.0, 1.4, H + 3.78), M['stone'], bevel=0.02))
    fy = -D / 2  # ön yüz (-Y)
    # kapı
    P.append(box('KapiCerceve', (2.3, .3, 3.45), (0, fy - .05, .7 + 3.45 / 2 - .1), M['frame'], bevel=0.03))
    P.append(box('Kapi', (1.8, .2, 3.1), (0, fy - .16, .7 + 1.55 - .1), M['wood'], bevel=0.02))
    for zz in (1.25, 2.55):
        P.append(box('KapiPanel', (1.3, .06, .9), (0, fy - .28, .7 + zz - .1), M['wood'], bevel=0.015))
    P.append(sphere('Tokmak', .07, (.62, fy - .32, .7 + 1.5), M['brass']))
    P.append(box('Basamak', (2.8, .9, .25), (0, fy - .45, .125), M['stone'], bevel=0.03))
    # pencereler: ön (2), yanlar (2)
    def window(cx, cy, cz, axis):
        parts = []
        if axis == 'y':   # ön yüz
            mk = lambda n, s, l, m, b=0.02: box(n, s, l, m, bevel=b)
            parts.append(mk('PencereCerceve', (2.6, .3, 2.2), (cx, cy - .05, cz), M['frame']))
            parts.append(mk('Cam', (2.25, .12, 1.85), (cx, cy - .14, cz), M['glass'], 0))
            parts.append(mk('Kayit', (.08, .1, 1.85), (cx, cy - .22, cz), M['frame'], 0))
            parts.append(mk('Kayit', (2.25, .1, .08), (cx, cy - .22, cz + .2), M['frame'], 0))
            parts.append(mk('Denizlik', (2.9, .45, .14), (cx, cy - .22, cz - 1.16), M['stone']))
            parts.append(mk('Kepenk', (.5, .08, 2.1), (cx - 1.6, cy - .1, cz), M['awning'] if False else M['frame']))
            parts.append(mk('Kepenk', (.5, .08, 2.1), (cx + 1.6, cy - .1, cz), M['frame']))
        else:             # yan yüz
            sx = 1 if cx > 0 else -1
            mk = lambda n, s, l, m, b=0.02: box(n, s, l, m, bevel=b)
            parts.append(mk('PencereCerceve', (.3, 2.2, 2.0), (cx + sx * .05, cy, cz), M['frame']))
            parts.append(mk('Cam', (.12, 1.85, 1.65), (cx + sx * .14, cy, cz), M['glass'], 0))
            parts.append(mk('Kayit', (.1, .08, 1.65), (cx + sx * .22, cy, cz), M['frame'], 0))
            parts.append(mk('Denizlik', (.45, 2.5, .14), (cx + sx * .22, cy, cz - 1.06), M['stone']))
        return parts
    for x in (-3.2, 3.2):
        P += window(x, fy, 3.4, 'y')
    for x in (-W / 2, W / 2):
        P += window(x, 0.6, 3.4, 'x')
    # tente
    aw = box('Tente', (3.4, 1.5, .08), (0, fy - .75, 4.25), M['awning'], rot=(radians(-22), 0, 0), bevel=0.01)
    P.append(aw)
    for sx in (-1, 1):
        P.append(cyl('TenteDemir', .03, 1.6, (sx * 1.6, fy - .7, 4.05), M['metal'], verts=6))
        P[-1].rotation_euler = (radians(68), 0, 0)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    # tabela
    P.append(box('Tabela', (3.6, .14, .8), (0, fy - .08, 5.25), M['sign'], bevel=0.03))
    bpy.ops.object.text_add(location=(0, fy - .16, 5.25), rotation=(pi / 2, 0, 0))
    t = bpy.context.active_object; t.name = 'TabelaYazi'
    t.data.body = 'ATÖLYE'; t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'
    t.data.size = .5; t.data.extrude = .02
    t.data.resolution_u = 3
    bpy.ops.object.convert(target='MESH')
    t = bpy.context.active_object
    P.append(finish(t, M['signtext']))
    # duvar lambası
    P.append(box('DuvarLambaKol', (.08, .4, .08), (1.5, fy - .2, 4.0), M['metal'], bevel=0))
    P.append(sphere('DuvarLamba', .16, (1.5, fy - .42, 3.9), M['lampglow']))
    # saksılar
    for sx in (-1, 1):
        P.append(cyl('Saksi', .38, .6, (sx * 1.75, fy - .6, .55), M['pot'], verts=16, r2=.3))
        P.append(sphere('Cali', .55, (sx * 1.75, fy - .6, 1.15), M['bush'], seg=12, ring=8, scale=(1, 1, .8)))
    P[0]['roof_z'] = (H - .05, H + .45, W / 2 + .4, D / 2 + .4)
    return join(P, 'Atolye')

# ------------------------------------------------------------------ LAMBA
def build_lamba():
    P = []
    P.append(cyl('Taban', .32, .3, (0, 0, .15), M['metal'], verts=16, r2=.28))
    P.append(cyl('Taban2', .24, .35, (0, 0, .47), M['metal'], verts=16, r2=.16))
    P.append(cyl('Direk', .12, 4.1, (0, 0, .62 + 2.05), M['metal'], verts=16, r2=.075))
    for z in (1.3, 4.45):
        bpy.ops.mesh.primitive_torus_add(major_radius=.12, minor_radius=.035, location=(0, 0, z), major_segments=16, minor_segments=6)
        o = bpy.context.active_object; o.name = 'Halka'; bpy.ops.object.shade_smooth(); P.append(finish(o, M['metal']))
    P.append(cyl('FenerAlt', .24, .12, (0, 0, 4.72), M['metal'], verts=6))
    P.append(cyl('FenerCam', .28, .72, (0, 0, 5.14), M['lampglow'], verts=6, r2=.33))
    for i in range(6):
        a = i * pi / 3
        b = box('FenerCubuk', (.035, .035, .74), (math.cos(a) * .3, math.sin(a) * .3, 5.14), M['metal'], rot=(0, 0, a), bevel=0)
        P.append(b)
    P.append(cyl('FenerSapka', .46, .34, (0, 0, 5.67), M['metal'], verts=6, r2=.05))
    P.append(sphere('Tepe', .07, (0, 0, 5.88), M['metal'], seg=8, ring=6))
    return join(P, 'Lamba')

t0 = time.time()
atolye = build_atolye()
lamba = build_lamba()
print('model', round(time.time() - t0, 1), 's', 'tris atolye', sum(len(p.vertices) - 2 for p in atolye.data.polygons), 'lamba', sum(len(p.vertices) - 2 for p in lamba.data.polygons))

# ------------------------------------------------------------------ sahne ve ışık (sitedeki gece)
world = bpy.data.worlds.new('Gece'); scene.world = world
try:
    world.use_nodes = True
except Exception:
    pass
bg = world.node_tree.nodes.get('Background')
bg.inputs['Color'].default_value = (0.035, 0.055, 0.095, 1)
bg.inputs['Strength'].default_value = 1.0

bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, 0))
ground = bpy.context.active_object; ground.name = 'Zemin'; ground.data.materials.append(M['ground'])

bpy.ops.object.light_add(type='SUN', rotation=(radians(55), 0, radians(-35)))
moon = bpy.context.active_object; moon.name = 'Ay'; moon.data.energy = 0.8; moon.data.color = (0.55, 0.68, 1.0); moon.data.angle = radians(3)

def point(name, loc, power, col, radius=.15):
    bpy.ops.object.light_add(type='POINT', location=loc)
    L = bpy.context.active_object; L.name = name
    L.data.energy = power; L.data.color = col; L.data.shadow_soft_size = radius
    return L

WARM = (1.0, 0.68, 0.36)
point('KapiIsigi', (0, -4 - 1.6, 4.6), 380, WARM, .3)
point('DuvarLambaIsigi', (1.5, -4 - .7, 3.7), 90, WARM, .1)
# sitedeki sokak lambası binanın sol önünde: (-4.8, +6) → Blender (-4.8, -6)
lamba.location = (-4.8, -6.0, 0)
point('SokakLambasi', (-4.8, -6.0, 5.15), 900, WARM, .25)
# sitedeki kameranın yönünden yumuşak, soğuk bir dolgu ışığı (gece gökyüzü)
bpy.ops.object.light_add(type='AREA', location=(0, -22, 18), rotation=(radians(52), 0, 0))
fill = bpy.context.active_object; fill.name = 'GeceDolgu'; fill.data.energy = 1500; fill.data.size = 14; fill.data.color = (0.6, 0.72, 1.0)
# pencere içleri (camların arkasında sıcak ışık ortama taşsın)
for x in (-3.2, 3.2):
    point('Ic', (x, -4 + .8, 3.4), 160, WARM, .6)

scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = False
scene.render.bake.margin = 8
try:
    scene.render.bake.margin_type = 'EXTEND'
except Exception:
    pass

# kaynak sahneyi (prosedürel malzemeli hali) kaydet
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'c4gan_modeller.blend'))

# ------------------------------------------------------------------ bake
EXPOSURE = float(os.environ.get('EXPOSURE', '2.2'))
def tonemap(lin):
    v = 1.0 - np.exp(-lin * EXPOSURE)            # yumuşak tavan, patlamayı önler
    v = np.where(v <= 0.0031308, v * 12.92, 1.055 * np.power(np.clip(v, 0, 1), 1 / 2.4) - 0.055)
    bgr = (np.clip(v, 0, 1) * 255 + .5).astype(np.uint8)[:, :, ::-1]
    h = int(os.environ.get('DENOISE', '7'))
    if h > 0:
        bgr = cv2.fastNlMeansDenoisingColored(bgr, None, h, h, 5, 15)
    return bgr

def bake(obj, res, name):
    bpy.ops.object.select_all(action='DESELECT'); obj.select_set(True); bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=radians(66), island_margin=0.004)
    bpy.ops.object.mode_set(mode='OBJECT')
    img = bpy.data.images.new(name + '_raw', res, res, alpha=False, float_buffer=True)
    nodes = []
    for slot in obj.material_slots:
        nt = slot.material.node_tree
        n = nt.nodes.new('ShaderNodeTexImage'); n.image = img
        nt.nodes.active = n; nodes.append((nt, n))
    t = time.time()
    bpy.ops.object.bake(type='COMBINED')
    print('bake', name, res, SAMPLES, 'spp', round(time.time() - t, 1), 's', flush=True)
    px = np.array(img.pixels[:], dtype=np.float32).reshape(res, res, 4)[::-1, :, :3]
    np.save(os.path.join(OUT, name + '_lin.npy'), px)
    path = os.path.join(OUT, name + '.png')
    cv2.imwrite(path, tonemap(px))
    for nt, n in nodes:
        nt.nodes.remove(n)
    return bpy.data.images.load(path)

img_a = bake(atolye, BAKE_RES, 'atolye_bake')
img_l = bake(lamba, LAMP_RES, 'lamba_bake')

if RENDER:
    # tanıtım görüntüsü: prosedürel malzemelerle gerçek Cycles render
    bpy.ops.object.camera_add(location=(10.5, -17.5, 3.2))
    cam = bpy.context.active_object; scene.camera = cam
    cam.data.lens = 32
    d = bpy.data.objects.new('Hedef', None); d.location = (-0.8, 0, 3.6); scene.collection.objects.link(d)
    c = cam.constraints.new('TRACK_TO'); c.target = d; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
    scene.render.resolution_x, scene.render.resolution_y = 1600, 900
    scene.cycles.samples = RENDER_SAMPLES
    scene.cycles.use_denoising = True
    try:
        scene.view_settings.view_transform = 'AgX'
    except Exception:
        pass
    scene.view_settings.exposure = 1.2
    scene.render.filepath = os.path.join(OUT, 'atolye_render.png')
    t = time.time(); bpy.ops.render.render(write_still=True); print('render', round(time.time() - t, 1), 's', flush=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'c4gan_modeller.blend'))

# ------------------------------------------------------------------ dışa aktarma: pişmiş dokuyla tek malzeme
def export(obj, img, fname):
    m, nt, b = new_mat(fname + '_baked')
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = img
    link(nt, tex.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 1.0; b.inputs['Metallic'].default_value = 0.0
    dup = obj.copy(); dup.data = obj.data.copy(); scene.collection.objects.link(dup)
    dup.location = (0, 0, 0)
    dup.data.materials.clear(); dup.data.materials.append(m)
    for p in dup.data.polygons:
        p.material_index = 0
    bpy.ops.object.select_all(action='DESELECT'); dup.select_set(True); bpy.context.view_layer.objects.active = dup
    kw = dict(filepath=os.path.join(OUT, fname + '.glb'), export_format='GLB', use_selection=True, export_yup=True,
              export_apply=True, export_materials='EXPORT', export_lights=False, export_cameras=False)
    try:
        bpy.ops.export_scene.gltf(export_image_format='JPEG', export_image_quality=86, **kw)
    except TypeError:
        bpy.ops.export_scene.gltf(**kw)
    bpy.data.objects.remove(dup)
    print('glb', fname, os.path.getsize(os.path.join(OUT, fname + '.glb')) // 1024, 'KB', flush=True)

export(atolye, img_a, 'atolye')
export(lamba, img_l, 'lamba')
print('toplam', round(time.time() - t0, 1), 's')
