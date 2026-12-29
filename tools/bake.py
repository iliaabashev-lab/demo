# Расчёт карт света в Cycles. Запуск: python tools/bake.py <A|B|L|C> <разрешение> <сэмплы>
import sys, json, gzip, math, os, subprocess, time
import numpy as np, bpy
from mathutils import Vector, Matrix
SET, RES, SPP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
J = json.load(open('bake/scene.json')); t0 = time.time()
log = lambda *a: print(f'{time.time()-t0:.0f}s', *a, flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles
cy.device = 'CPU'; cy.samples = SPP; cy.use_adaptive_sampling = False; cy.use_denoising = False
cy.max_bounces = 8; cy.diffuse_bounces = 8; cy.sample_clamp_indirect = 6; cy.sample_clamp_direct = 0; cy.caustics_reflective = cy.caustics_refractive = False
DT = np.dtype([('p', '<f4', 3), ('uv', '<u2', 2), ('n', 'i1', 3), ('m', 'u1')])
m = bpy.data.materials.new('d'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'alb'
nt.links.new(at.outputs['Color'], d.inputs['Color']); nt.links.new(d.outputs[0], o.inputs[0])
img = bpy.data.images.new('lm', RES, RES, alpha=True, float_buffer=True); img.colorspace_settings.name = 'Non-Color'; img.generated_color = (0, 0, 0, 0)
ti = nt.nodes.new('ShaderNodeTexImage'); ti.image = img; nt.nodes.active = ti
ALB = np.array([a + [1.0] for a in J['alb']], np.float32); ALB[:, :3] = np.minimum(ALB[:, :3], .82)
def load(name):
    a = np.frombuffer(gzip.open(f'bake/{name}.bin.gz').read(), DT); n = len(a); me = bpy.data.meshes.new(name)
    me.vertices.add(n); me.vertices.foreach_set('co', a['p'].astype(np.float32).ravel()); me.loops.add(n); me.loops.foreach_set('vertex_index', np.arange(n, dtype=np.int32))
    me.polygons.add(n // 3); me.polygons.foreach_set('loop_start', np.arange(0, n, 3, dtype=np.int32)); me.polygons.foreach_set('use_smooth', np.ones(n // 3, bool))
    uv = me.uv_layers.new(name='lm'); q = a['uv'].astype(np.float32) / 65535; q[:, 1] = 1 - q[:, 1]; uv.data.foreach_set('uv', q.ravel())
    c = me.attributes.new('alb', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', ALB[a['m']].ravel()); me.materials.append(m); me.update(calc_edges=True); me.validate(clean_customdata=False)
    nn = a['n'].astype(np.float32); nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-6); me.normals_split_custom_set(nn)
    ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); log(name, n // 3); return ob
main, cast, ceil = load('main'), load('cast'), (None if SET == 'C' else load('ceil'))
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
if SET == 'A':
    world((.42, .62, 1), (.95, .97, 1), (.30, .28, .25), 5.0)
    light('SUN', Vector((0, 5, 0)), basis(Vector((.80, -.47, .27))), 34, color=(1, .80, .58), angle=math.radians(1.1))
    for y, z, w, h in [(1.58, 1.69, 1.48, 1.68), (1.80, 4.73, 2.30, 1.75)]:
        l = light('AREA', Vector((-.02, y, z)), basis(Vector((1, 0, 0))), 1, shape='RECTANGLE', size=w, size_y=h); l.cycles.is_portal = True
elif SET == 'C':
    world((1, .985, .96), (.62, .62, .64), (.02, .02, .02), 1.0)
    light('AREA', Vector((-3.0, 8.5, 9.5)), basis(Vector((6.6, -8.5, -6.4))), 2600, shape='DISK', size=2.6, color=(1, .93, .84))
else:
    for l in J['lights']:
        if l['set'] != SET: continue
        p, q = Vector(l['pos']), Vector(l['to']); dr = q - p
        if l['t'] == 'spot': light('SPOT', p, basis(dr), l['p'], spot_size=math.radians(l['size']), spot_blend=.75, shadow_soft_size=.022, color=(1, .80, .60))
        else: light('AREA', p, basis(dr, dr.cross(Vector((0, 0, 1))).normalized() if l['c'] == 'halo' and l['w'] < .2 else None), l['p'], shape='RECTANGLE', size=l['w'], size_y=l['h'], color=WARM[l['c']])
b = sc.render.bake; b.use_pass_color = False; b.margin = 0; b.use_clear = False; b.target = 'IMAGE_TEXTURES'
from scipy.ndimage import distance_transform_edt
from PIL import Image
os.makedirs('out', exist_ok=True)
def run(passes, spp):
    cy.samples = spp; img.pixels.foreach_set(np.zeros(RES * RES * 4, np.float32)); img.update()
    for ob in [main, ceil]:
        if not ob: continue
        bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
        bpy.ops.object.bake(type='DIFFUSE', pass_filter=passes, margin=0, use_clear=False); log('готово', ob.name, passes)
    a = np.empty(RES * RES * 4, np.float32); img.pixels.foreach_get(a); a = a.reshape(RES, RES, 4)[::-1]  # строка 0 — верх
    return np.nan_to_num(a[..., :3].copy()), a[..., 3] > .5
def fill(x, k): idx = distance_transform_edt(~k, return_distances=False, return_indices=True); return x[idx[0], idx[1]]
def pfm(p, x): open(p, 'wb').write(f'PF\n{x.shape[1]} {x.shape[0]}\n-1.0\n'.encode() + x[::-1].astype('<f4').tobytes())
def rpfm(p):
    with open(p, 'rb') as f: f.readline(); w, h = map(int, f.readline().split()); f.readline(); return np.frombuffer(f.read(), '<f4').reshape(h, w, 3)[::-1]
from scipy.ndimage import label, binary_dilation
LAB = None
# среднее по окрестности внутри одного куска развёртки: соседние куски атласа не смешиваются
def local(x, good):
    global LAB
    if LAB is None: LAB = label(MASK, np.ones((3, 3)))[0].astype(np.int32)
    w = good.astype(np.float32); num = np.where(good[..., None], x, 0).astype(np.float32); K5 = [(-2, .0625), (-1, .25), (0, .375), (1, .25), (2, .0625)]
    for st in (1, 2, 4, 8):
        for ax in (0, 1):
            a = np.zeros_like(num); b = np.zeros_like(w)
            for d, k in K5:
                if d: q = (np.roll(LAB, d * st, ax) == LAB) * np.float32(k); a += np.roll(num, d * st, ax) * q[..., None]; b += np.roll(w, d * st, ax) * q
                else: a += num * k; b += w * k
            num, w = a, b
    ok = w > 1e-4; return fill(num / np.maximum(w, 1e-4)[..., None], ok & MASK)
def clean(rgb, good):
    m = local(rgb, good); floor = float(np.median(rgb[good])) * .02; m = np.maximum(m, floor); r = clean0(np.minimum(rgb / m, 12), good); return fill(r * m, good)
def clean0(rgb, good):
    pfm('in.pfm', fill(rgb, good)); subprocess.run(['oidn/bin/oidnDenoise', '-f', 'RTLightmap', '--hdr', 'in.pfm', '-o', 'dn.pfm'], check=True); log('шум убран'); return fill(np.maximum(rpfm('dn.pfm'), 0), good)
# логарифмическая кодировка: одинаковая относительная точность в тени и на свету, без пятен и квадратов
def save(name, rgb, mask, grey=False):
    med = float(np.median(rgb[mask])); eps = max(med * .25, 1e-6) if not grey else .02; mx = float(np.percentile(rgb[mask].max(-1), 99.97)); K = math.log(1 + mx / eps)
    half = rgb.reshape(RES // 2, 2, RES // 2, 2, 3).mean((1, 3)); rng = np.random.default_rng(1)
    for x, r in ((rgb, RES), (half, RES // 2)):
        e = np.log1p(np.minimum(x, mx) / eps) / K
        if grey: e = e.mean(-1)
        u = np.clip(e * 255 + .5 + (rng.random(e.shape[:2] + (() if grey else (1,))) - .5) * .7, 0, 255).astype(np.uint8); Image.fromarray(u).save(f'out/{name}_{r}.png', compress_level=1)
    json.dump({'eps': eps, 'K': K, 'max': mx, 'med': med, 'cover': float(mask.mean())}, open(f'out/{name}.json', 'w')); log(name, 'max', mx, 'med', med)
# «чёрные» тексели под примыкающими деталями не должны просачиваться наружу
def okmask(rgb, mask):
    global MASK; MASK = mask; lum = rgb.sum(-1); hid = mask & (lum <= np.percentile(lum[mask], 50) * .004); return mask & ~binary_dilation(hid, np.ones((3, 3)))
if SET == 'A':
    sun = next(o for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type == 'SUN'); bgs = sc.world.node_tree.nodes['Background'].inputs[1]
    sun.hide_render = True; sky, mask = run({'DIRECT', 'INDIRECT'}, SPP); good = okmask(sky, mask); sky = clean(sky, good)
    sun.hide_render = False; bgs.default_value = 0; ind, _ = run({'INDIRECT'}, SPP); ind = clean(ind, good); save('A', sky + ind, mask)
    d, _ = run({'DIRECT'}, 192); d /= np.array([1, .80, .58], np.float32); save('S', fill(d, good), mask, True)
else:
    rgb, mask = run({'DIRECT', 'INDIRECT'}, SPP); good = okmask(rgb, mask); save(SET, clean(rgb, good), mask)
