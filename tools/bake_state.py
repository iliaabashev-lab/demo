# Свет для других состояний квартиры: шкафы открыты, вещи убраны или заменены, лампы по отдельности.
# python tools/bake_state.py <состояние> <A|I|S|B|L|C> <сэмплы> <номер>. Геометрия одна (bake/all.bin.gz), состояние — список видимых деталей и повороты дверец.
import sys, json, math, os, time
import numpy as np, bpy
sys.path.insert(0, 'tools'); from states import States, Geo, DT, rugmat
from mathutils import Vector, Matrix
STATE, SET, SPP, SEED = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
J = json.load(open('bake/scene.json')); t0 = time.time()
log = lambda *a: print(f'{time.time()-t0:.0f}s', *a, flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles
cy.device = 'CPU'; cy.samples = SPP; cy.seed = SEED * 7919 + 31; cy.use_adaptive_sampling = False; cy.use_denoising = False
cy.max_bounces = 8; cy.diffuse_bounces = 8; cy.sample_clamp_indirect = 6; cy.sample_clamp_direct = 0; cy.caustics_reflective = cy.caustics_refractive = False
ALB = np.array([a + [1.0] for a in J['alb']], np.float32); ALB[:, :3] = np.minimum(ALB[:, :3], .82); ST = States(); GE = Geo(ST, sub=.3 if '_' in STATE and STATE[0] != 'i' else 0); T = GE.T; RUGS = GE.rugs(ALB)
def mat(img):
    m = bpy.data.materials.new('d'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'alb'
    nt.links.new(rugmat(nt, at.outputs['Color'], RUGS), d.inputs['Color']); nt.links.new(d.outputs[0], o.inputs[0])
    if img: ti = nt.nodes.new('ShaderNodeTexImage'); ti.image = img; nt.nodes.active = ti
    return m
def mesh(name, a, m):
    if not len(a): return None
    n = len(a); me = bpy.data.meshes.new(name)
    me.vertices.add(n); me.vertices.foreach_set('co', a['p'].astype(np.float32).ravel()); me.loops.add(n); me.loops.foreach_set('vertex_index', np.arange(n, dtype=np.int32))
    me.polygons.add(n // 3); me.polygons.foreach_set('loop_start', np.arange(0, n, 3, dtype=np.int32)); me.polygons.foreach_set('use_smooth', np.ones(n // 3, bool))
    uv = me.uv_layers.new(name='lm'); q = a['uv'].astype(np.float32) / 65535; q[:, 1] = 1 - q[:, 1]; uv.data.foreach_set('uv', q.ravel())
    c = me.attributes.new('alb', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', ALB[a['m']].ravel()); me.materials.append(m); me.update(calc_edges=True); me.validate(clean_customdata=False)
    nn = a['n'].astype(np.float32); nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-6); me.normals_split_custom_set(nn)
    ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); log(name, n // 3); return ob
show, tg, ghost = GE.plan(STATE, SET); cls = GE.cls
if ST.isopen(STATE):
    for i, m in enumerate(ST.MV):
        if not (m.get('in') or m['id'] in ('mv_lid', 'mv_wash')) or m['id'].startswith('mv_ward'): continue
        k = GE.mv == i; P, Nn = T['p'][k].astype(np.float64), T['n'][k].astype(np.float64); b = m.get('bo', 1) or 1
        if 'v' in m: P = P + np.array(m['v']) * b
        else:
            a, u, c = m['a'] * b, np.array(m['ax'], float), np.array(m['p'], float); K = np.array([[0, -u[2], u[1]], [u[2], 0, -u[0]], [-u[1], u[0], 0]]); M = np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K; P = (P - c) @ M.T + c; Nn = Nn @ M.T
        T['p'][k] = P; T['n'][k] = np.round(np.clip(Nn, -127, 127))
RES = {1: 2048 if STATE[:4] == 'lamp' else 4096, 2: 2048}; IMG = {}; OB = {}; used = np.zeros(GE.N, bool)
def hide(ob): ob.visible_shadow = ob.visible_diffuse = ob.visible_glossy = False
for a, k in tg.items():
    IMG[a] = bpy.data.images.new(f'lm{a}', RES[a], RES[a], alpha=True, float_buffer=True); IMG[a].colorspace_settings.name = 'Non-Color'; IMG[a].generated_color = (0, 0, 0, 0); m = mat(IMG[a]); used |= k
    sh = (cls == 1) & (SET == 'C')  # макет: наружные стены там спрятаны и тень не дают
    OB[a] = [o for o in (mesh(f'tgt{a}', T[k & ~ghost & ~sh].ravel(), m), mesh(f'rug{a}', T[k & ghost].ravel(), m), mesh(f'shl{a}', T[k & ~ghost & sh].ravel(), m)) if o]
    for o in OB[a]:
        if not o.name.startswith('tgt'): hide(o)
rest = show & ~used; plain = mat(None); mesh('main', T[rest & ((cls == 0) | (cls == 3))].ravel(), plain); shell = mesh('shell', T[rest & (cls == 1)].ravel(), plain)
if SET != 'C': mesh('ceil', T[rest & (cls == 2)].ravel(), plain); mesh('outer', T[rest & (cls == 4)].ravel(), plain)
elif shell: hide(shell)
log(STATE, SET, 'граней', int(show.sum()), {a: int(k.sum()) for a, k in tg.items()})
# свет
def light(kind, pos, mat, p, **k):
    l = bpy.data.lights.new('l', kind); l.energy = p
    for a, b in k.items(): setattr(l, a, b)
    ob = bpy.data.objects.new('l', l); ob.matrix_world = Matrix.Translation(pos) @ mat.to_4x4(); sc.collection.objects.link(ob); return l
def basis(d, w=None):
    d = d.normalized(); z = -d
    x = w if w else (Vector((1, 0, 0)) if abs(d.y) > .7 else Vector((0, 1, 0)).cross(z)); x = (x - z * x.dot(z)).normalized(); y = z.cross(x)
    return Matrix((x, y, z)).transposed()
def world(top, hor, low, s):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; n = w.node_tree; bg = n.nodes['Background']; tc = n.nodes.new('ShaderNodeTexCoord'); sp = n.nodes.new('ShaderNodeSeparateXYZ'); mr = n.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; r = n.nodes.new('ShaderNodeValToRGB')
    n.links.new(tc.outputs['Generated'], sp.inputs[0]); n.links.new(sp.outputs[1], mr.inputs[0]); n.links.new(mr.outputs[0], r.inputs[0]); n.links.new(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = s
    e = r.color_ramp.elements; e[0].position = .47; e[0].color = (*low, 1); e[1].position = 1; e[1].color = (*top, 1); q = e.new(.505); q.color = (*hor, 1)
WARM = {'led': (1, .70, .42), 'halo': (1, .80, .60), 'tv': (1, .62, .36)}
if SET in 'AIS':
    world((.42, .62, 1), (.95, .97, 1), (.30, .28, .25), 5.0)
    light('SUN', Vector((0, 5, 0)), basis(Vector((.80, -.47, .27))), 34, color=(1, .80, .58), angle=math.radians(1.1))
    for y, z, w, h in [(1.58, 1.69, 1.48, 1.68), (1.80, 4.73, 2.30, 1.75)]:
        l = light('AREA', Vector((-.02, y, z)), basis(Vector((1, 0, 0))), 1, shape='RECTANGLE', size=w, size_y=h); l.cycles.is_portal = True
elif SET == 'C':
    world((1, .985, .96), (.62, .62, .64), (.02, .02, .02), 1.0)
    light('AREA', Vector((-3.0, 8.5, 9.5)), basis(Vector((6.6, -8.5, -6.4))), 2600, shape='DISK', size=2.6, color=(1, .93, .84))
# Подсветка, встроенная в вещь, уходит вместе с ней (замена светит так же)
LOST = {lamp for it, lamp in (('ward', 'bed_ward'), ('tvs', 'tv_led'), ('bar', 'bar_led'), ('key', 'hall_key')) if it in ST.gone(STATE) and not any(ST.I[k].get('alt') == it for k in ST.add(STATE))} if STATE[:4] != 'lamp' else set(); log('без ламп', sorted(LOST))
def lamps(GRP=0):
    for l in J['lights']:
        if l['lamp'] in LOST or l['set'] != SET or (l.get('open') and not ST.isopen(STATE)) or (STATE[:4] == 'lamp' and l.get('k', 0) != GRP): continue
        p, q = Vector(l['pos']), Vector(l['to']); dr = q - p
        if l['t'] == 'spot': light('SPOT', p, basis(dr), l['p'], spot_size=math.radians(l['size']), spot_blend=.75, shadow_soft_size=.022, color=(1, .80, .60))
        else: light('AREA', p, basis(dr, dr.cross(Vector((0, 0, 1))).normalized() if l['c'] == 'halo' and l['w'] < .2 else None), l['p'], shape='RECTANGLE', size=l['w'], size_y=l['h'], color=WARM[l['c']])
if SET in 'BL' and STATE[:4] != 'lamp': lamps()
b = sc.render.bake; b.use_pass_color = False; b.margin = 0; b.use_clear = False; b.target = 'IMAGE_TEXTURES'
os.makedirs('out', exist_ok=True)
def run(passes, spp, a):
    R, img = RES[a], IMG[a]; cy.samples = spp * (2 if a == 2 else 1); img.pixels.foreach_set(np.zeros(R * R * 4, np.float32)); img.update()
    for ob in OB[a]:
        bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
        bpy.ops.object.bake(type='DIFFUSE', pass_filter=passes, margin=0, use_clear=False); log('готово', ob.name, passes)
    x = np.empty(R * R * 4, np.float32); img.pixels.foreach_get(x); x = x.reshape(R, R, 4)[::-1]; k = np.flatnonzero(x[..., 3] > .5).astype(np.uint32)
    return k, np.nan_to_num(x[..., :3].reshape(-1, 3)[k])
def raw(name, passes):
    for a in tg: k, v = run(passes, SPP, a); np.savez(f'out/{STATE}.{name}@{a}_{SEED}.npz', i=k, v=(v * 64).astype(np.float16), r=RES[a])
if SET in 'AIS':  # A — небо, I — отражённое солнце, S — прямое солнце
    sun = next(o for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type == 'SUN'); bgs = sc.world.node_tree.nodes['Background'].inputs[1]
    if SET == 'A': sun.hide_render = True
    else: bgs.default_value = 0
    raw(SET, {'A': {'DIRECT', 'INDIRECT'}, 'I': {'INDIRECT'}, 'S': {'DIRECT'}}[SET])
elif STATE[:4] == 'lamp':
    for g in range(4 if SET == 'B' else 3):
        for ob in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(ob)
        lamps(g); raw(f'{SET}{g}', {'DIRECT', 'INDIRECT'})
else: raw(SET, {'DIRECT', 'INDIRECT'})
