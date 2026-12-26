/* ---------- 13. 轨道相机 ---------- */
const orbit = { th: 0.66, ph: 1.29, r: 11280, tgt: new T.Vector3(200, 1900, -300), tth: 0.66, tph: 1.29, tr: 11280, ttgt: new T.Vector3(200, 1900, -300) };
function orbitSet(px, py, pz, tx, ty, tz, snapNow) {
  const dx = px - tx, dy = py - ty, dz = pz - tz, r = Math.hypot(dx, dy, dz);
  orbit.tth = Math.atan2(dx, dz); orbit.tph = Math.acos(clamp(dy / r, -1, 1)); orbit.tr = r; orbit.ttgt.set(tx, ty, tz);
  if (snapNow) { orbit.th = orbit.tth; orbit.ph = orbit.tph; orbit.r = orbit.tr; orbit.tgt.copy(orbit.ttgt); }
}
function orbitUpdate(dt) {
  const k = Math.min(1, dt * 5.5);
  orbit.th += (orbit.tth - orbit.th) * k; orbit.ph += (orbit.tph - orbit.ph) * k; orbit.r += (orbit.tr - orbit.r) * k; orbit.tgt.lerp(orbit.ttgt, k);
  const s = Math.sin(orbit.ph);
  camera.position.set(orbit.tgt.x + orbit.r * s * Math.sin(orbit.th), orbit.tgt.y + orbit.r * Math.cos(orbit.ph), orbit.tgt.z + orbit.r * s * Math.cos(orbit.th));
  camera.lookAt(orbit.tgt);
}
const VIEWS = {
  all: [8600, 6300, 10400, 300, 1900, -300], main: [4600, 3700, 6200, 100, 2000, -150], car: [-2800, 4500, 3800, 200, 2750, 0],
  out: [4700, 4300, 4200, 3000, 2400, 0], robot: [-3600, 5400, -5200, -750, 2600, -1500], conv: [-5600, 3200, 4600, -1800, 900, 0],
  palletmag: [3900, 3200, 5200, 5200, 1000, 0], top: [60, 15200, 1300, 0, 300, 0], cab: [-2700, 2600, 6800, -250, 1300, 1950],
};
let curView = 'all';
function applyView(name, snapNow) { curView = name; const v = VIEWS[name] || VIEWS.all; orbitSet(v[0], v[1], v[2], v[3], v[4], v[5], snapNow); $$('.toolbar [data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === name)); }

/* ---------- 14. 交互：旋转/平移/缩放、悬停、选中 ---------- */
const dom = renderer.domElement;
let drag = null; const ray = new T.Raycaster(); const ndc = new T.Vector2();
let selected = null, hovered = null, hoverHelper = null, selHelper = null, cabCur = 0, cabOpen = false;
function hitPart(e) {
  const r = dom.getBoundingClientRect();
  ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1; ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(root.children, true);
  for (const h of hits) {
    if (!h.object.visible) continue;
    let o = h.object;
    while (o) { if (o.userData && o.userData.part) return o.userData.part; o = o.parent; }
  }
  return null;
}
dom.addEventListener('contextmenu', e => e.preventDefault());
dom.addEventListener('pointerdown', e => {
  dom.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, btn: e.button, pan: e.button === 2 || e.shiftKey, moved: 0 };
});
dom.addEventListener('pointermove', e => {
  if (drag) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    if (drag.pan) {
      const m = camera.matrixWorld.elements, f = orbit.r * 0.0011;
      orbit.ttgt.x += (-m[0] * dx + m[4] * dy) * f; orbit.ttgt.y += (-m[1] * dx + m[5] * dy) * f; orbit.ttgt.z += (-m[2] * dx + m[6] * dy) * f;
    } else { orbit.tth -= dx * 0.005; orbit.tph = clamp(orbit.tph - dy * 0.005, 0.1, 1.52); }
    hideTip(); return;
  }
  const k = hitPart(e);
  setHover(k, e);
});
dom.addEventListener('pointerup', e => {
  const d = drag; drag = null;
  if (d && d.moved < 6 && d.btn === 0) { const k = hitPart(e); if (k) selectPart(k); }
});
dom.addEventListener('pointerleave', () => { setHover(null); });
dom.addEventListener('wheel', e => { e.preventDefault(); orbit.tr = clamp(orbit.tr * Math.pow(1.0011, e.deltaY), 1600, 32000); }, { passive: false });
dom.addEventListener('dblclick', () => applyView(curView, false));

const tip = $('#hovertip');
function hideTip() { tip.style.display = 'none'; }
function setHover(k, e) {
  if (k !== hovered) {
    hovered = k;
    if (hoverHelper) { scene.remove(hoverHelper); hoverHelper.dispose && hoverHelper.dispose(); hoverHelper = null; }
    if (k && P[k] && P[k].group && k !== 'load') { hoverHelper = new T.BoxHelper(P[k].group, 0xffb020); hoverHelper.material.depthTest = false; hoverHelper.material.transparent = true; hoverHelper.renderOrder = 900; scene.add(hoverHelper); }
    dom.style.cursor = k ? 'pointer' : '';
    $$('#labels .lbltag').forEach(el => el.classList.toggle('on', el.dataset.k === selected));
  }
  if (k && P[k] && e) {
    const r = dom.getBoundingClientRect();
    tip.style.display = 'block';
    tip.style.left = Math.min(r.width - 260, e.clientX - r.left + 14) + 'px'; tip.style.top = Math.max(6, e.clientY - r.top - 12) + 'px';
    tip.innerHTML = '<b>' + P[k].name + '</b><span>' + P[k].code + '</span>' + (k === 'load' ? '' : '<em>点击查看部件详情</em>');
  } else hideTip();
}
function selectPart(k) {
  selected = k; hovered = k;
  if (selHelper) { scene.remove(selHelper); selHelper = null; }
  if (k && P[k].group && k !== 'load') { selHelper = new T.BoxHelper(P[k].group, 0x38bdf8); selHelper.material.depthTest = false; selHelper.material.transparent = true; selHelper.renderOrder = 901; scene.add(selHelper); }
  renderDetail(k); setMini(k);
  $$('#labels .lbltag').forEach(el => el.classList.toggle('on', el.dataset.k === k));
}
function renderDetail(k) {
  const p = P[k]; const box = $('#detailBody'); if (!p) return;
  const lines = [];
  if (k === 'fork') lines.push(['当前高度', S.liftY.toFixed(0) + ' mm（推送位 ' + pushLift(SKU, Math.max(1, S.n)).toFixed(0) + '）']);
  if (k === 'car') lines.push(['当前位置', S.carX.toFixed(0) + ' mm（0=瓶垛中心，' + PARK + '=停靠位）']);
  if (k === 'scan') lines.push(['感应板高度', (WORLD.scanRest + S.scanUp + S.scanRet * 340).toFixed(0) + ' mm（压升 ' + S.scanUp.toFixed(0) + ' / ' + WORLD.scanStroke.toFixed(0) + '）']);
  if (k === 'cw') lines.push(['当前位置', (3400 - (S.liftY - 550)).toFixed(0) + ' mm']);
  if (k === 'grip' || k === 'plates') lines.push(['当前状态', (k === 'grip' ? (S.grip > .5 ? '夹紧' : '打开') : '前 ' + (S.oF < .5 ? '合' : '开') + ' / 后 ' + (S.oB < .5 ? '合' : '开') + ' / 左 ' + (S.oL < .5 ? '合' : '开') + ' / 右 ' + (S.oR < .5 ? '合' : '开'))]);
  if (k === 'load') lines.push(['当前瓶型', '类型 ' + SKU.n + ' · 托盘 ' + SKU.pallet + ' · 层高 ' + SKU.LH + ' mm'], ['每层瓶数（推算）', SKU.nx + ' × ' + SKU.nz + ' = ' + SKU.perLayer + ' 瓶（瓶径 ' + SKU.dia + ' 示意）'], ['层数', '演示 ' + SKU.N + ' 层（实际由层扫描逐层计数）']);
  const specs = (lines.concat(p.specs || [])).map(s => '<div class="spec"><div class="k">' + s[0] + '</div><div class="v">' + s[1] + '</div></div>').join('');
  box.innerHTML = '<div class="pname">' + p.name + '</div><div class="pcode">' + p.code + '</div><div class="desc">' + p.desc + '</div>' + specs;
  box.scrollTop = 0;
}
function scrollDetailDynamic() { if (selected && ['fork', 'car', 'scan', 'cw', 'grip', 'plates'].includes(selected)) { /* 仅状态变化时刷新数值行 */ const box = $('#detailBody'); if (!box.querySelector('.pname')) renderDetail(selected); } }

/* ---------- 15. 单部件 3D 预览 ---------- */
const miniHost = $('#mini3d');
const miniRenderer = new T.WebGLRenderer({ antialias: true, alpha: true });
miniRenderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); miniRenderer.setClearColor(0x000000, 0);
miniRenderer.setSize(miniHost.clientWidth, miniHost.clientHeight);
miniHost.appendChild(miniRenderer.domElement);
const miniScene = new T.Scene();
const miniCam = new T.PerspectiveCamera(34, 1, 0.1, 200);
miniScene.add(new T.HemisphereLight(0xcfe4ff, 0x223040, 1.0));
const md1 = new T.DirectionalLight(0xffffff, 1.9); md1.position.set(3, 5, 4); miniScene.add(md1);
const md2 = new T.DirectionalLight(0x7fb4ff, 0.8); md2.position.set(-4, 2, -3); miniScene.add(md2);
const miniPivot = new T.Group(); miniScene.add(miniPivot);
let miniTheta = 0.6;
function setMini(k) {
  while (miniPivot.children.length) { const c = miniPivot.children.pop(); miniPivot.remove(c); }
  const p = P[k]; if (!p || !p.group) { return; }
  const clone = p.group.clone(true);
  miniPivot.add(clone); miniPivot.rotation.set(0, 0, 0);
  const bb = new T.Box3().setFromObject(clone), c = bb.getCenter(new T.Vector3()), sz = bb.getSize(new T.Vector3());
  clone.position.sub(c);
  const mx = Math.max(sz.x, sz.y, sz.z) || 1; miniPivot.scale.setScalar(3.3 / mx);
}
function updateMini(dt) {
  miniTheta += dt * 0.55; const r = 6.4;
  miniCam.position.set(r * Math.sin(miniTheta) * Math.cos(0.42), r * Math.sin(0.92), r * Math.cos(miniTheta) * Math.cos(0.42));
  miniCam.lookAt(0, 0, 0); miniRenderer.render(miniScene, miniCam);
}

/* ---------- 16. 标签 ---------- */
const LABELS = [
  { k: 'col', n: '提升立柱', g: () => [0, 3850, 1180] },
  { k: 'drive', n: '提升装置', g: () => [0, 4680, 0] },
  { k: 'cw', n: '平衡重块', g: () => [230, 3400 - (S.liftY - 550), 1140] },
  { k: 'fork', n: '提升叉', g: () => [-690, S.liftY + 260, 930] },
  { k: 'pushbeam', n: '推送站', g: () => [-760, 3460, 800] },
  { k: 'car', n: '夹瓶车', g: () => [S.carX + 520, 3260, 760] },
  { k: 'scan', n: '层扫描', g: () => [30, WORLD.scanRest + S.scanUp + S.scanRet * 340 + 70, 0] },
  { k: 'walls', n: '侧对中墙', g: () => [0, 2000, S.palZ / 2 + 190] },
  { k: 'wall', n: '停止墙/挡板', g: () => [760, 2150, 830] },
  { k: 'outfeed', n: '出瓶台', g: () => [2500, 2560, 760] },
  { k: 'robot', n: '隔板机械手', g: () => [-650, 3820, -1080] },
  { k: 'mag', n: '隔板仓', g: () => [-650, 1650, -1520] },
  { k: 'conveyor', n: '输垛带 TP19–23', g: () => [-3400, 760, 880] },
  { k: 'palletmag', n: '垛盘仓', g: () => [LY.pilX, 1560, 760] },
  { k: 'cab', n: '电柜 / HMI', g: () => [-200, 2180, 2460] },
  { k: 'base', n: '底架', g: () => [-1000, 300, 1330] },
];
const labelEls = [];
(function buildLabels() {
  const host = $('#labels');
  LABELS.forEach(L => {
    const el = document.createElement('div'); el.className = 'lbltag'; el.textContent = L.n; el.dataset.k = L.k;
    el.addEventListener('click', () => selectPart(L.k)); host.appendChild(el); labelEls.push({ L, el });
  });
})();
let labelsOn = true; const _v = new T.Vector3();
function updateLabels() {
  const w = dom.clientWidth, h = dom.clientHeight;
  labelEls.forEach(({ L, el }) => {
    if (!labelsOn) { el.style.display = 'none'; return; }
    const p = L.g(); _v.set(p[0], p[1], p[2]).project(camera);
    if (_v.z > 1 || _v.z < -1 || Math.abs(_v.x) > 1.05 || Math.abs(_v.y) > 1.05) { el.style.display = 'none'; return; }
    el.style.display = 'block'; el.style.left = ((_v.x * .5 + .5) * w) + 'px'; el.style.top = ((-_v.y * .5 + .5) * h) + 'px';
  });
}

/* ---------- 17. 时间轴 / HUD ---------- */
let barEls = [];
function buildStageBar() {
  const bar = $('#stagebar'); bar.innerHTML = '';
  barEls = plan.map((ph, i) => {
    const d = document.createElement('div'); d.className = 's'; d.dataset.i = i;
    d.innerHTML = '<div class="fill"></div>' + (plan.length <= 26 ? '<span>' + ph.lab + '</span>' : '');
    d.title = ph.lab + (ph.n ? '（第 ' + ph.n + ' 层）' : '') + ' · ' + ph.dur.toFixed(1) + 's';
    bar.appendChild(d); return d;
  });
  const tk = $('#ticks'); tk.innerHTML = '';
  const total = plan.reduce((a, b) => a + b.dur, 0); const n = 5;
  for (let i = 0; i <= n; i++) { const s = document.createElement('span'); s.textContent = (total * i / n).toFixed(0) + 's'; s.style.left = (i / n * 100) + '%'; tk.appendChild(s); }
  $('#tlNote').textContent = '单托盘循环共 ' + plan.length + ' 段 / ' + total.toFixed(1) + ' s（' + SKU.N + ' 层 · 型号 ' + SKU.n + '）· 点阶段条可跳转';
}
function syncStageBar() {
  barEls.forEach((d, i) => {
    d.classList.toggle('pre', i < idx); d.classList.toggle('act', i === idx);
    const f = d.firstChild; if (f) f.style.width = i < idx ? '100%' : i === idx ? (clamp(pt / plan[i].dur, 0, 1) * 100).toFixed(1) + '%' : '0%';
  });
}
$('#stagebar').addEventListener('click', e => {
  const seg = e.target.closest('.s'); if (!seg) return; const i = +seg.dataset.i; if (i >= 0 && i < plan.length) seekTo(i);
});
function hudUpdate() {
  const ph = plan[idx];
  $('#hudStage').textContent = ph.lab + (ph.n ? ' · 第 ' + ph.n + ' 层' : '');
  $('#hudTime').textContent = (plan.slice(0, idx).reduce((a, b) => a + b.dur, 0) + pt).toFixed(1) + 's';
  $('#hudLift').textContent = S.liftY.toFixed(0) + ' mm';
  $('#hudCar').textContent = S.carX.toFixed(0) + ' mm';
  $('#hudScan').textContent = S.scanUp.toFixed(0) + ' / ' + WORLD.scanStroke.toFixed(0) + ' mm';
  $('#hudLayer').textContent = '第 ' + Math.max(1, S.n) + ' / ' + SKU.N + ' 层（已卸 ' + (SKU.N - S.n) + '）';
  $('#hudGrip').textContent = S.grip > .5 ? '夹紧' : '打开';
  $('#hudWall').textContent = S.wall > .5 ? '关闭（对中）' : '打开';
  $('#hudSku').textContent = '类型 ' + SKU.n + ' · ' + SKU.pallet + ' · 层高 ' + SKU.LH + ' mm · 每层 ' + SKU.perLayer + ' 瓶（推算）';
}

/* ---------- 18. HMI 触摸屏（按 TIA 导出 XML 1:1 复刻，代码在 hmi_view.js） ---------- */
// 与 3D 场景的联动钩子：类型选择画面点行 → setSKU；调整位置画面 → 填当前瓶型 DB 数据
if (window.DEPAL_HMI) DEPAL_HMI.attach({ setSku: (n) => setSKU(n), getSku: () => SKU.n, getSkuData: () => SKU });

/* ---------- 19. 顶栏按钮 ---------- */
function syncPlayBtn() { const b = $('#playBtn'); b.textContent = playing ? '⏸ 暂停' : '▶ 播放'; b.classList.toggle('on', !playing); }
$('#playBtn').addEventListener('click', () => { playing = !playing; syncPlayBtn(); });
$$('.toolbar [data-speed]').forEach(b => b.addEventListener('click', () => { speed = +b.dataset.speed; $$('.toolbar [data-speed]').forEach(x => x.classList.toggle('on', x === b)); }));
$$('.toolbar [data-view]').forEach(b => b.addEventListener('click', () => applyView(b.dataset.view, false)));
let xray = false; $('#tXray').addEventListener('click', () => {
  xray = !xray; $('#tXray').classList.toggle('on', xray);
  XRAY_MATS.forEach(m => { m.opacity = xray ? 0.28 : 1; m.depthWrite = !xray; m.needsUpdate = true; });
});
$('#tLabels').classList.add('on');
$('#tLabels').addEventListener('click', () => { labelsOn = !labelsOn; $('#tLabels').classList.toggle('on', labelsOn); });
$('#tCabDoor').addEventListener('click', () => { cabOpen = !cabOpen; $('#tCabDoor').classList.toggle('on', cabOpen); $('#tCabDoor').textContent = cabOpen ? '关电柜门' : '开电柜门'; });
$('#tDemo').addEventListener('click', () => { document.body.classList.toggle('demo'); $('#tDemo').classList.toggle('on', document.body.classList.contains('demo')); });

/* 瓶型下拉 */
const skuSel = $('#skuSel');
SKUS.forEach(s => { const o = document.createElement('option'); o.value = s.n; o.textContent = '类型 ' + s.n + ' · ' + s.pallet + ' · 层高 ' + s.LH; skuSel.appendChild(o); });
function setSKU(n) {
  const s = SKUS[n - 1]; if (!s) return;
  skuSel.value = n; layoutSKU(s); resetAll(false); selectPart('load'); hudUpdate(); if (selected === 'load') renderDetail('load');
}
skuSel.addEventListener('change', () => setSKU(+skuSel.value));

/* ---------- 20. 初始化与主循环 ---------- */
function resize() {
  const w = host.clientWidth, h = host.clientHeight || 1; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
  const mw = miniHost.clientWidth, mh = miniHost.clientHeight || 1; miniCam.aspect = mw / mh; miniCam.updateProjectionMatrix(); miniRenderer.setSize(mw, mh);
}
addEventListener('resize', resize);

finishParts();
layoutSKU(SKUS[0]);
resetAll(false);
applyScene();
resize(); applyView('all', true); orbitUpdate(0.016); applyScene();
hudUpdate(); syncPlayBtn(); selectPart('base');

let lastT = performance.now(), hudAcc = 0;
function anim(now) {
  requestAnimationFrame(anim);
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now; NOW += dt;
  tick(dt);
  cabCur += ((cabOpen ? 1 : 0) - cabCur) * Math.min(1, dt * 4.5);
  R.cabDoorL.rotation.y = 1.86 * cabCur; R.cabDoorR.rotation.y = -1.86 * cabCur;
  orbitUpdate(dt);
  if (hoverHelper) hoverHelper.update();
  if (selHelper) selHelper.update();
  updateLabels(); updateMini(dt);
  syncStageBar();
  hudAcc += dt; if (hudAcc > 0.09) { hudAcc = 0; hudUpdate(); if (selected && ['fork', 'car', 'scan', 'cw', 'grip', 'plates', 'load'].includes(selected)) renderDetail(selected); }
  renderer.render(scene, camera);
}
requestAnimationFrame(anim);
window.__DEPAL__ = { S, get idx() { return idx; }, get plan() { return plan; }, seekTo, setSKU, applyView, get SKU() { return SKU; }, P, selectPart, setSpeed: v => { speed = v; if (v > 1) playing = true; }, get emptyPile() { return emptyPile; }, get magPile() { return magPile; }, get outLayers() { return outLayers; } };
