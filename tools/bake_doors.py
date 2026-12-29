# Расчёт света в Cycles, сырые проходы без шумоподавления. Запуск: python tools/bake.py <A|I|S|B|L|C> <разрешение> <сэмплы> <номер>
# Несколько номеров считаются параллельно, tools/finish.py усредняет их, убирает шум и кодирует.
import sys, json, gzip, math, os, subprocess, time
import numpy as np, bpy
sys.path.insert(0, 'tools'); from states import rugmat
from mathutils import Vector, Matrix
SET, RES, SPP, SEED = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
J = json.load(open('doors/scene.json')); t0 = time.time()
log = lambda *a: print(f'{time.time()-t0:.0f}s', *a, flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles
cy.device = 'CPU'; cy.samples = SPP; cy.seed = SEED * 7919; cy.use_adaptive_sampling = False; cy.use_denoising = False
cy.max_bounces = 8; cy.diffuse_bounces = 8; cy.sample_clamp_indirect = 6; cy.sample_clamp_direct = 0; cy.caustics_reflective = cy.caustics_refractive = False
DT = np.dtype([('p', '<f4', 3), ('uv', '<u2', 2), ('n', 'i1', 3), ('m', 'u1')])
m = bpy.data.materials.new('d'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'alb'
nt.links.new(rugmat(nt, at.outputs['Color'], J['rugs']), d.inputs['Color']); nt.links.new(d.outputs[0], o.inputs[0])
img = bpy.data.images.new('lm', RES, RES, alpha=True, float_buffer=True); img.colorspace_settings.name = 'Non-Color'; img.generated_color = (0, 0, 0, 0)
ti = nt.nodes.new('ShaderNodeTexImage'); ti.image = img; nt.nodes.active = ti
ALB = np.array([a + [1.0] for a in J['alb']], np.float32); ALB[:, :3] = np.minimum(ALB[:, :3], .82)
def load(name):
    a = np.frombuffer(gzip.open(f'doors/{name}.bin.gz').read(), DT); n = len(a); me = bpy.data.meshes.new(name)
    me.vertices.add(n); me.vertices.foreach_set('co', a['p'].astype(np.float32).ravel()); me.loops.add(n); me.loops.foreach_set('vertex_index', np.arange(n, dtype=np.int32))
    me.polygons.add(n // 3); me.polygons.foreach_set('loop_start', np.arange(0, n, 3, dtype=np.int32)); me.polygons.foreach_set('use_smooth', np.ones(n // 3, bool))
    uv = me.uv_layers.new(name='lm'); q = a['uv'].astype(np.float32) / 65535; q[:, 1] = 1 - q[:, 1]; uv.data.foreach_set('uv', q.ravel())
    c = me.attributes.new('alb', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', ALB[a['m']].ravel()); me.materials.append(m); me.update(calc_edges=True); me.validate(clean_customdata=False)
    nn = a['n'].astype(np.float32); nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-6); me.normals_split_custom_set(nn)
    ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); log(name, n // 3); return ob
tgt, main, shell, cast, ceil, rtgt = load('tgt'), load('main'), load('shell'), load('cast'), (None if SET == 'C' else load('ceil')), load('rtgt'); rtgt.visible_shadow = rtgt.visible_diffuse = rtgt.visible_glossy = False
# наружные грани стен закрывают полости: без них полоса пола под отделкой видит небо
if SET != 'C': load('outer')
# свет для макета: наружные стены там спрятаны, поэтому тень они не дают
if SET == 'C': shell.visible_shadow = shell.visible_diffuse = shell.visible_glossy = False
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
else:
    for l in J['lights']:
        if l['set'] != SET or l.get('open'): continue
        p, q = Vector(l['pos']), Vector(l['to']); dr = q - p
        if l['t'] == 'spot': light('SPOT', p, basis(dr), l['p'], spot_size=math.radians(l['size']), spot_blend=.75, shadow_soft_size=.022, color=(1, .80, .60))
        else: light('AREA', p, basis(dr, dr.cross(Vector((0, 0, 1))).normalized() if l['c'] == 'halo' and l['w'] < .2 else None), l['p'], shape='RECTANGLE', size=l['w'], size_y=l['h'], color=WARM[l['c']])
b = sc.render.bake; b.use_pass_color = False; b.margin = 0; b.use_clear = False; b.target = 'IMAGE_TEXTURES'
os.makedirs('out', exist_ok=True)
def run(passes, spp):
    cy.samples = spp; img.pixels.foreach_set(np.zeros(RES * RES * 4, np.float32)); img.update()
    for ob in [tgt, rtgt]:
        if not ob: continue
        bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
        bpy.ops.object.bake(type='DIFFUSE', pass_filter=passes, margin=0, use_clear=False); log('готово', ob.name, passes)
    a = np.empty(RES * RES * 4, np.float32); img.pixels.foreach_get(a); a = a.reshape(RES, RES, 4)[::-1]  # строка 0 — верх
    return np.nan_to_num(a[..., :3].copy()), a[..., 3] > .5
def raw(name, passes, spp):
    a, m = run(passes, spp); np.save(f'out/{name}_{SEED}.npy', a.astype(np.float16)); np.save(f'out/{name}_mask.npy', m)
if SET in 'AIS':  # A — небо, I — отражённое солнце, S — прямое солнце
    sun = next(o for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type == 'SUN'); bgs = sc.world.node_tree.nodes['Background'].inputs[1]
    if SET == 'A': sun.hide_render = True
    else: bgs.default_value = 0
    raw(SET, {'A': {'DIRECT', 'INDIRECT'}, 'I': {'INDIRECT'}, 'S': {'DIRECT'}}[SET], SPP)
else: raw(SET, {'DIRECT', 'INDIRECT'}, SPP)
