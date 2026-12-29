// Интерфейс: комнаты, свет, вид, план, подсказки. Все кнопки доступны с клавиатуры.
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const NOTE = {
  liv: 'Диван из букле с оттоманкой, столик из тёмного мрамора, телевизор с камином.', kit: 'Графитовые фасады, ореховые шкафы, мраморный фартук, барная стойка из слэба.', bed: 'Мягкое изголовье, ореховые рейки, шкаф с дымчатыми створками и подсветкой.',
  bath: 'Круглое зеркало с подсветкой, душ за дымчатым стеклом, стиральная машина в колонне.', hall: 'Зеркало в рост, банкетка с крючками, полка для ключей.', log: 'Кресло, столик и олива у панорамного остекления.',
};
const SHORT = { liv: 'Гостиная', kit: 'Кухня', bed: 'Спальня', bath: 'Санузел', hall: 'Прихожая', log: 'Лоджия' }, ORDER = ['liv', 'kit', 'bed', 'bath', 'hall', 'log'];
const LAB = { liv: [2.45, 4.75], kit: [4.95, 5.0], bed: [2.1, 1.75], bath: [5.35, 1.2], hall: [5.0, 2.6], log: [.45, 4.75] };
import { SWATCH, kindOf, hexLin } from './things.js';
const f1 = (v) => v.toFixed(1).replace('.', ',');
export function initUI(o) {
  const { S } = o, el = { bar: $('#rooms'), card: $('#card'), toast: $('#toast'), tip: $('#tip'), map: $('#map'), labels: $('#labels'), panel: $('#panel'), help: $('#help') }; let tT, cT;
  el.bar.innerHTML = ORDER.map((r) => `<button type="button" data-r="${r}">${SHORT[r]}</button>`).join('');
  el.labels.innerHTML = ORDER.map((r) => `<button type="button" class="lab" data-l="${r}" tabindex="-1"><b>${SHORT[r]}</b>${r === 'kit' ? '' : `<i>${f1(o.ROOMS[r].area)} м²</i>`}</button>`).join('');
  $('#sw').innerHTML = ORDER.map((r) => `<div class="row"><span>${SHORT[r]}</span>${r === 'log' ? '<em></em>' : `<button type="button" class="sw" role="switch" data-s="${r}" data-k="led" aria-label="${SHORT[r]}: подсветка"><u></u>Подсветка</button>`}<button type="button" class="sw" role="switch" data-s="${r}" data-k="main" aria-label="${SHORT[r]}: основной свет"><u></u>Свет</button></div>`).join('');
  $('.chips').innerHTML = [...o.WALLS, ...o.LOGW].map((w) => `<button type="button" class="chip" data-w="${w}"><u></u>${o.WNAME[w]}</button>`).join('');
  // план
  const R = o.ROOMS, rects = ORDER.filter((r) => r !== 'kit').map((r) => `<g data-m="${r}">${(r === 'liv' ? [[1.205, 3.23, 5.44, 6.28], [5.44, 4.09, 6.02, 6.28], [6.02, 5.63, 6.37, 6.28]] : r === 'hall' ? [[4.26, 2.09, 6.78, 3.13], [5.52, 3.13, 6.78, 3.86]] : r === 'log' ? [[.06, 3.56, .86, 6.46]] : R[r].r).map((q) => `<rect x="${q[0]}" y="${q[1]}" width="${q[2] - q[0]}" height="${q[3] - q[1]}"/>`).join('')}</g>`).join('');
  el.map.innerHTML = `<svg viewBox="-.1 0 7.17 6.7" aria-hidden="true"><path class="w" d="M0 0H6.97V6.54H0V3.4H0Z"/>${rects}<g id="drs"></g><g id="dot"><path d="M0 0L-.62 -1.05A1.22 1.22 0 0 1 .62 -1.05Z"/><circle r=".17"/></g></svg>`;
  el.map.addEventListener('click', (e) => { const b = el.map.querySelector('svg').getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 7.17 - .1, z = (e.clientY - b.top) / b.height * 6.7; o.mapGo(x, z); });
  const dot = $('#dot'), drs = $('#drs'); let dk = '';
  document.addEventListener('click', (e) => {
    // путь берём из события: после выбора цвета образцы перерисованы, и сама кнопка уже не в панели
    const own = e.composedPath().some((n) => n.matches?.('#panel,#obj,.like')), b = e.target.closest('button'); if (!b) { if (!own) shut(); return; } const d = b.dataset; o.wake(3);
    if (d.r) o.goRoom(d.r); else if (d.l) o.setView('walk', d.l); else if (d.light) o.setLight(d.light); else if (d.s) o.toggleSwitch(d.s, d.k); else if (d.tv) o.setTV(+d.tv); else if (d.w) o.setWall(d.w, S.view === 'walk' ? S.room : null); else if (d.a) act[d.a](b);
    if (!own && d.a !== 'panel' && d.a !== 'walls') shut();
  });
  const PB = { light: '[data-a=panel]', walls: '[data-a=walls]' }, mark = () => { for (const k in PB) $(PB[k]).setAttribute('aria-expanded', el.panel.classList.contains('on') && el.panel.dataset.tab === k); };
  const shut = () => { el.panel.classList.remove('on'); mark(); }, open = (k) => { const same = el.panel.dataset.tab === k; el.panel.classList.toggle('on', same ? undefined : true); el.panel.dataset.tab = k; el.panel.setAttribute('aria-label', { walls: 'Обои, цвета и вещи', paint: 'Цвет' }[k] || 'Свет и экран'); if (k === 'walls') ui.changes(); mark(); };
  // На весь экран: Android и планшеты разворачиваются сразу, айфон умеет это только с экрана «Домой»
  const D = document, fsOn = () => D.fullscreenElement || D.webkitFullscreenElement, alone = () => navigator.standalone || (!fsOn() && matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches), fsync = () => { const b = $('#full'), on = !!fsOn(); b.hidden = alone(); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Выйти из полного экрана' : 'На весь экран'); };
  const full = async () => {
    if (fsOn()) return (D.exitFullscreen || D.webkitExitFullscreen).call(D); const e = D.documentElement, f = (D.fullscreenEnabled || D.webkitFullscreenEnabled) && (e.requestFullscreen || e.webkitRequestFullscreen);
    try { if (!f) throw 0; await f.call(e, { navigationUI: 'hide' }); } catch { const h = $('#home'); h.showModal ? h.showModal() : h.setAttribute('open', ''); }
  };
  for (const k of ['fullscreenchange', 'webkitfullscreenchange']) D.addEventListener(k, fsync); fsync();
  const act = {
    view: () => o.setView(S.view === 'top' ? 'walk' : 'top', S.view === 'top' ? S.room || 'liv' : null), panel: () => open('light'), walls: () => open('walls'), hide: () => ui.hide(), look: () => ui.look(), tour: () => o.toggleTour(), photo: () => o.photo(),
    share: () => o.share(), backall: () => { o.TH.restoreAll(); ui.toast('Все вещи на местах'); }, resetall: () => { for (const z in S.wall) S.wall[z] = o.wall0[z]; for (const r in S.sw) S.sw[r] = { main: null, led: null }; o.TH.resetAll(); o.rewall(); ui.sync(); ui.changes(); ui.toast('Квартира как в начале'); }, unpaint: () => shut(), unobj: () => ui.obj(null), uncolor: () => paint(null, true),
    help: () => { el.help.showModal ? el.help.showModal() : el.help.setAttribute('open', ''); }, close: () => el.help.close(), unhome: () => $('#home').close(), full: () => full(), reset: () => o.reset(), alloff: () => { const any = ORDER.some((r) => o.swOn(r, 'main') || o.swOn(r, 'led')); for (const r of ORDER) for (const k of ['main', 'led']) o.toggleSwitch(r, k, !any); }, start: () => o.setView('walk', 'liv'), reload: () => location.reload(),
  };
  // ───── Выбранный предмет: что с ним можно сделать ─────
  const ob = $('#obj'), IC = { act: '<path d="M12 3v9M7.5 6.2a7.5 7.5 0 1 0 9 0"/>', color: '<path d="M12 3.5s6 6.2 6 10.4a6 6 0 0 1-12 0C6 9.7 12 3.5 12 3.5z"/>', swap: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>', del: '<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"/>', open: '<path d="M5 20.5V5l9-1.8v18.6zM14 5h5v14h-5M11 12v1"/>', turn: '<path d="M19 12.5a7 7 0 1 1-2-5M19 4v4h-4"/>' }; let sel = null, pt = null, hsv = [0, 0, 0], oT;
  const btn = (k, t) => `<button type="button" data-o="${k}"><svg class="i" viewBox="0 0 24 24">${IC[k !== 'act' ? k : /^(Откр|Закр|Разд|Зад)/.test(t) ? 'open' : /^Пов/.test(t) ? 'turn' : 'act']}</svg><span>${t}</span></button>`;
  const short = (t) => t.replace(/^(Открыть|Закрыть|Включить|Выключить|Повернуть|Задёрнуть|Раздвинуть|Остановить|Сменить|Сварить|Смыть).*/, '$1');
  function drawObj() {
    if (!sel) return; const T = o.TH, I = T.I[sel.it] || {}, act = sel.act && o.act && sel.lbl(sel.act), paintable = sel.lamp || T.mats(sel.it).length; const b = []; if (act) b.push(btn('act', short(act))); if (paintable) b.push(btn('color', 'Цвет')); if (T.alts(sel.it).length) b.push(btn('swap', 'Заменить')); if (I.rm || I.alt) b.push(btn('del', 'Убрать'));
    if (!b.length) return ui.obj(null); ob.querySelector('h3 span').textContent = sel.title || T.name(sel.it); const h = b.join(''); if (ob.dataset.h !== h) { ob.dataset.h = h; ob.querySelector('.acts').innerHTML = h; }
  }
  let aimH = '', last = null;
  ob.addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (!b || !sel) return; const T = o.TH, k = b.dataset.o; clearTimeout(oT); if (k === 'act') { o.act(sel); o.dotted ? ui.obj(null) : drawObj(); } else if (k === 'color') openPaint(); else if (k === 'swap') { if (ob.dataset.wait) return; const q0 = sel; ob.dataset.wait = 1; o.ready(sel.it, () => { delete ob.dataset.wait; const n = T.swap(q0.it); if (!n) return; if (sel === q0) { const q = T.base(n), keep = q === sel.it; sel = { ...sel, it: q, act: keep ? sel.act : null, mat: T.mats(q)[0] }; drawObj(); if (el.panel.dataset.tab === 'paint') shut(); } ui.toast(n.includes('~') ? T.name(n) : 'Как в проекте'); }); } else if (k === 'del') { const it = sel.it; ui.obj(null); shut(); o.ready(it, () => { const id = T.remove(it), n = T.name(id); last = id; if (o.dotted) ui.toast(n + ': убрано. Клавиша Z вернёт', 5200); else ui.toast(n + ': убрано', 5200, 'Вернуть', () => T.restore(id)); }); } });
  // ───── Цвет: готовые варианты и полная палитра ─────
  const toRGB = ([h, s, v]) => [5, 3, 1].map((n) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }), hexOf = (c) => '#' + toRGB(c).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join(''), toHSV = (x) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(x.substr(i, 2), 16) / 255), m = Math.max(r, g, b), d = m - Math.min(r, g, b), h = !d ? hsv[0] : m === r ? ((g - b) / d + 6) % 6 * 60 : m === g ? ((b - r) / d + 2) * 60 : ((r - g) / d + 4) * 60; return [h, m ? d / m : 0, m]; };
  const sv = $('#sv'), hu = $('#hue'), likeI = $('.like input'), ids = () => (pt.lamp ? [] : likeI.checked ? o.TH.like(pt.it) : [pt.it]);
  function openPaint(q = sel) { if (!q) return; const T = o.TH, ms = q.lamp ? [] : T.mats(q.it); pt = { ...q, mat: ms.includes(q.mat) ? q.mat : ms[0] }; likeI.checked = false; el.panel.classList.add('on'); el.panel.dataset.tab = 'paint'; el.panel.setAttribute('aria-label', 'Цвет'); mark(); drawPaint(); o.clearOf(q.at, el.panel); }
  function drawPaint() {
    const T = o.TH, ms = pt.lamp ? [] : T.mats(pt.it), cur = pt.lamp ? S.mod.glow[pt.lamp] || '#ffd9ad' : T.colorOf(pt.it, pt.mat), set = SWATCH[pt.lamp ? 'light' : kindOf(pt.mat)], sk = pt.lamp ? null : T.skins(pt.it), own = sk && T.skinOwn(pt.it);
    $('#paint h3 span').textContent = pt.lamp ? 'Цвет света' : T.name(pt.it); $('.parts').innerHTML = ms.length > 1 ? ms.slice(0, 7).map((m) => `<button type="button" data-pm="${m}" aria-pressed="${m === pt.mat}"><u style="background:${T.colorOf(pt.it, m)}"></u>${T.PART[m] || 'Деталь'}</button>`).join('') : '';
    $('.skins').innerHTML = sk && own === pt.mat ? sk.map((m) => `<button type="button" data-sk="${m}" aria-pressed="${(S.mod.skin[pt.it] || own) === m}">${T.SKINN[m] || m}</button>`).join('') : ''; $('.sws').innerHTML = set.map((q) => `<button type="button" data-c="${q.c}" aria-label="${q.n}" title="${q.n}" aria-pressed="${q.c === cur}"><u style="background:${q.c}"></u></button>`).join('');
    $('.like').hidden = pt.lamp || T.like(pt.it).length < 2; hsv = toHSV(cur); knobs();
  }
  function knobs() { sv.style.setProperty('--h', `hsl(${hsv[0]} 100% 50%)`); sv.firstChild.style.cssText = `left:${hsv[1] * 100}%;top:${(1 - hsv[2]) * 100}%;background:${hexOf(hsv)}`; hu.firstChild.style.left = hsv[0] / 3.6 + '%'; hu.firstChild.style.background = `hsl(${hsv[0]} 100% 50%)`; }
  function paint(c, redraw) { if (!pt) return; if (pt.lamp) o.setGlow(pt.lamp, c); else o.TH.tint(ids(), pt.mat, c); if (redraw) { drawPaint(); o.relight(); } }
  $('#paint').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !pt) return; const d = b.dataset; if (d.c) paint(d.c, true); else if (d.pm) { pt.mat = d.pm; drawPaint(); } else if (d.sk) { o.TH.skin(ids(), d.sk); drawPaint(); } });
  const drag = (n, f) => { const go = (e) => { const b = n.getBoundingClientRect(); f(Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)), Math.max(0, Math.min(1, (e.clientY - b.top) / b.height))); knobs(); paint(hexOf(hsv)); }; n.addEventListener('pointerdown', (e) => { n.setPointerCapture(e.pointerId); go(e); }); n.addEventListener('pointermove', (e) => { if (n.hasPointerCapture(e.pointerId)) go(e); }); n.addEventListener('pointerup', () => paint(hexOf(hsv), true)); };
  drag(sv, (x, y) => { hsv[1] = x; hsv[2] = 1 - y; }); drag(hu, (x) => { hsv[0] = x * 359.9; if (hsv[1] < .06) { hsv[1] = .5; hsv[2] = Math.max(.5, hsv[2]); } });
  const kb = (n, f) => n.addEventListener('keydown', (e) => { const a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!a) return; e.preventDefault(); e.stopPropagation(); f(...a); knobs(); paint(hexOf(hsv), true); }); kb(sv, (x, y) => { hsv[1] = Math.max(0, Math.min(1, hsv[1] + x * .04)); hsv[2] = Math.max(0, Math.min(1, hsv[2] + y * .04)); }); kb(hu, (x) => { hsv[0] = (hsv[0] + x * 6 + 360) % 360; });
  $('#gone .list').addEventListener('click', (e) => { const b = e.target.closest('[data-back]'); if (b) o.TH.restore(b.dataset.back); });
  $('#quick').addEventListener('click', (e) => { const b = e.target.closest('[data-q]'); if (b) { const it = b.dataset.q; sel = null; openPaint({ it, mat: o.TH.mats(it)[0] }); } });
  for (const h of [el.help, $('#home')]) h.addEventListener('click', (e) => { if (e.target === h) h.close(); });
  // джойстик
  const J = $('#joy'), K = $('#joy i'); let jp = null; const jm = (e) => { const b = J.getBoundingClientRect(), r = b.width / 2; let x = (e.clientX - b.left - r) / (r * .72), y = (e.clientY - b.top - r) / (r * .72); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } o.joy.x = x; o.joy.z = y; K.style.transform = `translate(${x * r * .5}px,${y * r * .5}px)`; o.wake(2); };
  J.addEventListener('pointerdown', (e) => { jp = e.pointerId; J.setPointerCapture(jp); jm(e); }); J.addEventListener('pointermove', (e) => { if (e.pointerId === jp) jm(e); }); const je = () => { jp = null; o.joy.x = o.joy.z = 0; K.style.transform = ''; }; J.addEventListener('pointerup', je); J.addEventListener('pointercancel', je);
  const v = { x: 0, y: 0, z: 0 };
  const ui = {
    progress(p) { $('#load u').style.transform = `scaleX(${Math.min(1, p)})`; $('#load span').textContent = Math.round(Math.min(1, p) * 100) + ' %'; },
    ready() { document.body.classList.add('ready'); setTimeout(() => { $('#load').remove(); document.body.classList.add('in'); }, 900); ui.sync(); setTimeout(() => { if (S.view === 'top') ui.toast(o.coarse ? 'Крутите пальцем. Нажмите на комнату, чтобы войти' : 'Крутите мышью. Нажмите на комнату, чтобы войти', 5200); }, 2600); },
    fail(e) { $('#load').innerHTML = `<p>${/webgl2|WebGL/i.test(e.message || '') ? 'Браузер не поддерживает 3D-графику. Откройте ссылку в свежей версии Chrome или Safari.' : 'Не удалось загрузить тур. Проверьте интернет и попробуйте ещё раз.'}</p><button type="button" data-a="reload">Повторить</button>`; },
    look() { o.toggleLook(); ui.toast(S.look ? 'Взгляд идёт за мышью' : 'Чтобы осмотреться, зажмите кнопку мыши'); },
    sync() {
      document.body.dataset.view = S.view; $('#look').setAttribute('aria-pressed', S.look); document.body.dataset.light = S.light; for (const b of $$('[data-light]')) if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', b.dataset.light === S.light); for (const b of $$('[data-r]')) b.setAttribute('aria-current', S.view === 'walk' && b.dataset.r === S.room ? 'true' : 'false');
      const z = S.view === 'walk' ? o.WZ[S.room] : 'all', cur = z === 'all' ? (S.wall.liv === S.wall.bed && S.wall.bed === S.wall.hall ? S.wall.liv : '') : S.wall[z]; $('#walls h3').textContent = z === 'all' ? 'Стены во всей квартире' : z ? 'Стены: ' + { liv: 'гостиная и кухня', bed: 'спальня', hall: 'прихожая', log: 'торцы лоджии' }[z] : 'Стены: здесь керамогранит'; $('.chips').hidden = !z; for (const b of $$('[data-w]')) { b.hidden = !o.wallsOf(z).includes(b.dataset.w); b.setAttribute('aria-pressed', b.dataset.w === cur); }
      for (const b of $$('[data-s]')) b.setAttribute('aria-checked', o.swOn(b.dataset.s, b.dataset.k)); for (const b of $$('[data-tv]')) b.setAttribute('aria-pressed', +b.dataset.tv === S.tv); $('[data-a=tour]').setAttribute('aria-pressed', S.tour); $('[data-a=tour] span').textContent = S.tour ? 'Стоп' : 'Прогулка'; $('[data-a=view] span').textContent = S.view === 'top' ? 'Войти' : 'Макет'; const any = ORDER.some((r) => o.swOn(r, 'main') || o.swOn(r, 'led')); $('[data-a=alloff]').textContent = any ? 'Выключить всё' : 'Включить всё';
      if (el.panel.dataset.tab === 'walls') ui.changes(); drawObj(); if (S.view === 'top') el.card.classList.remove('on'); else if (S.room && el.card.dataset.r !== S.room) ui.room(S.room);
    },
    room(r) { el.card.dataset.r = r; const R2 = o.ROOMS[r]; el.card.innerHTML = `<h2>${R2.name}</h2><p class="n">${f1(R2.area)} м²<i>${R2.size}</i></p><p>${NOTE[r]}</p>`; el.card.classList.add('on'); clearTimeout(cT); cT = setTimeout(() => el.card.classList.remove('on'), 6500); for (const b of $$('[data-r]')) { const on = b.dataset.r === r; b.setAttribute('aria-current', on); if (on) { const c = el.bar; c.scrollTo({ left: b.offsetLeft - c.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } } },
    // подпись под предметом: появляется по нажатию, прячется сама, если человек занялся другим
    obj(q, stay) { clearTimeout(oT); const was = !!sel; sel = q && o.TH ? q : null; const on = !!sel; if (was && !on && !stay) queueMicrotask(() => sel || el.panel.classList.contains('on') || o.lock()); ob.classList.toggle('on', on); document.body.classList.toggle('sel', on); if (on) { drawObj(); if (sel && el.panel.classList.contains('on')) el.panel.dataset.tab === 'paint' ? openPaint() : shut(); if (!o.dotted) oT = setTimeout(() => { if (el.panel.dataset.tab !== 'paint' || !el.panel.classList.contains('on')) ui.obj(null); }, 9000); } else if (el.panel.dataset.tab === 'paint') shut(); },
    objSync() { drawObj(); },
    changes() {
      if (!o.TH) return; const T = o.TH, L = Object.keys(S.mod.off), g = $('#gone'); g.hidden = !L.length; g.querySelector('h3 span').textContent = 'Убрано: ' + L.length; g.querySelector('.list').innerHTML = L.map((id) => `<button type="button" data-back="${id}"><span>${T.name(id)}</span><b>Вернуть</b></button>`).join('');
      const r = S.view === 'walk' ? S.room : 'liv', z = r === 'kit' ? 'liv' : r, q = [['wall_' + z, 'Стены'], ['fl_' + r, 'Пол'], ['ceil', 'Потолок'], [r === 'bath' ? 'd_bath' : r === 'log' ? 'd_bal' : r === 'bed' ? 'd_bed' : 'd_hall', 'Двери'], ...(r === 'liv' || r === 'kit' ? [['k_low', 'Кухня']] : r === 'bed' ? [['curt', 'Шторы']] : r === 'hall' ? [['hall_w', 'Шкаф']] : r === 'bath' ? [['van', 'Тумба']] : [])].filter(([id]) => T.byItem[id]);
      $('#quick').innerHTML = q.map(([id, n]) => `<button type="button" data-q="${id}"><u style="background:${T.colorOf(id, T.mats(id)[0])}"></u>${n}</button>`).join('');
    },
    toast(t, ms = 2400, bt, fn) { const [sp, b] = el.toast.children; sp.textContent = t; b.hidden = !bt; if (bt) { b.textContent = bt; b.onclick = () => { fn(); el.toast.classList.remove('on'); }; } el.toast.classList.toggle('btn', !!bt); el.toast.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => el.toast.classList.remove('on'), ms); },
    undo() { const T = o.TH; if (!last || !T.M.off[last]) return; T.restore(last); ui.toast(T.name(last) + ': на месте'); last = null; },
    aim(n) { if (aimH === n) return; aimH = n; if (n) $('#aim').textContent = n; $('#aim').classList.toggle('on', !!n); },
    tip(t, x, y) { el.tip.classList.toggle('on', !!t); if (t) { el.tip.textContent = t; el.tip.style.transform = `translate(${x + 14}px,${y + 16}px)`; } },
    chips(m) { for (const b of $$('[data-w]')) b.querySelector('u').style.backgroundImage = `url(${m[b.dataset.w]})`; },
    hide() { const on = document.body.classList.toggle('bare'), b = $('#eye'); if (on) { shut(); ui.obj(null); } b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Показать кнопки' : 'Спрятать кнопки'); },
    frame(cam, W, H, fly) {
      const show = S.view === 'top' && !fly; el.labels.classList.toggle('on', show);
      if (show) for (const b of el.labels.children) { const [x, z] = LAB[b.dataset.l], m = cam.matrixWorldInverse.elements, p = cam.projectionMatrix.elements, y = .9; const X = m[0] * x + m[4] * y + m[8] * z + m[12], Y = m[1] * x + m[5] * y + m[9] * z + m[13], Z = m[2] * x + m[6] * y + m[10] * z + m[14]; b.style.transform = `translate(${((X * p[0] / -Z) * .5 + .5) * W}px,${(.5 - (Y * p[5] / -Z) * .5) * H}px) translate(-50%,-50%)`; }
      else dot.setAttribute('transform', `translate(${o.me.x.toFixed(3)} ${o.me.z.toFixed(3)}) rotate(${(-o.me.yaw * 180 / Math.PI).toFixed(1)})`);
      let k = ''; for (const d of Object.values(o.doors)) k += d.cur.toFixed(2); if (k !== dk) { dk = k; drs.innerHTML = Object.values(o.doors).map((d) => { const s = d.w, a = d.cur, x = d.ax === 'Z' ? Math.sin(a) * s : Math.cos(a) * s, z = d.ax === 'Z' ? Math.cos(a) * s : -Math.sin(a) * s; return `<path d="M${d.x} ${d.z}l${x.toFixed(3)} ${z.toFixed(3)}"/>`; }).join(''); }
    },
  };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); }); return ui;
}
