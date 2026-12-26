/* ============================================================
 * AS1H 卸瓶垛机 3D · V1
 * 数据来源：BL5/BL6 卸瓶垛说明书、AS1H(KHS) 培训 PPT、广二轻培训 PPT、
 *           BL4 卸垛机 STEP7 工程 DB200~DB212、TIA V19 导出 HMI 画面
 * 单位：mm（场景坐标 X=推送方向，Z=托盘进机方向的反向，Y=高度）
 * ========================================================== */
'use strict';
const T = THREE;
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = p => p * p * (3 - 2 * p);
const easeOut = p => 1 - Math.pow(1 - p, 2.4);
const easeIn = p => Math.pow(p, 2.2);
const easeInOut = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

/* ---------- 1. SKU：12 种类型（STEP7 DB201~DB212 Data Sort 接口声明值） ---------- */
const SKU_DB = [
  // 类型, 层高, Lift_top, Lift_bottom, 夹瓶车→垛盘, 夹瓶车→出瓶台, 隔板释放位, Z_BAS_INIT, Cor_pad, Cor_layer, Pad_above_pal, 托盘
  [1, 223, 2848, 18, 70, 1383, 1280, 2895, 268, 268, 2957, 1200, 1000],
  [2, 222, 2895, 5, 140, 1440, 1390, 2895, 265, 265, 2912, 1200, 1000],
  [3, 270, 2895, 5, 140, 1440, 1390, 2895, 450, 360, 2912, 1200, 1000],
  [4, 270, 2848, 18, 17, 1405, 1390, 2895, 455, 362, 2936, 1200, 1000],
  [5, 270, 2895, 5, 140, 1440, 1390, 2895, 455, 365, 2912, 1200, 1000],
  [6, 270, 2848, 18, 17, 1405, 1390, 2895, 450, 360, 2936, 1200, 1000],
  [7, 270, 2895, 5, 44, 1440, 1390, 2895, 450, 360, 2912, 1100, 1100],
  [8, 270, 2895, 5, 44, 1440, 1390, 2895, 450, 360, 2912, 1100, 1100],
  [9, 270, 2848, 18, 44, 1440, 1390, 2895, 450, 360, 2912, 1100, 1100],
  [10, 270, 2895, 5, 44, 1440, 1390, 2895, 450, 360, 2912, 1100, 1100],
  [11, 270, 2895, 5, 44, 1440, 1390, 2895, 455, 365, 2912, 1100, 1100],
  [12, 270, 2895, 5, 44, 1440, 1390, 2895, 455, 365, 2912, 1100, 1100],
];
// 瓶径 / 瓶色为示意（DB 中无瓶径字段；每层瓶数按瓶径与托盘排布推算）
const SKU_LOOK = {
  1: { dia: 62, col: 0xa8621c, name: '0.33L 琥珀玻璃瓶' }, 2: { dia: 62, col: 0x9a5a1c, name: '0.33L 琥珀玻璃瓶' },
  3: { dia: 66, col: 0x2f6b3c, name: '0.5L 绿色玻璃瓶' }, 4: { dia: 66, col: 0x2f6b3c, name: '0.5L 绿色玻璃瓶' },
  5: { dia: 68, col: 0x2f6b3c, name: '0.5L 绿色玻璃瓶' }, 6: { dia: 68, col: 0x2f6b3c, name: '0.5L 绿色玻璃瓶' },
  7: { dia: 62, col: 0xa8621c, name: '0.33L 琥珀玻璃瓶' }, 8: { dia: 62, col: 0x2f6b3c, name: '0.33L 绿色玻璃瓶' },
  9: { dia: 64, col: 0x9fb8c8, name: '0.33L 无色玻璃瓶' }, 10: { dia: 64, col: 0x9fb8c8, name: '0.33L 无色玻璃瓶' },
  11: { dia: 66, col: 0x2f6b3c, name: '0.5L 绿色玻璃瓶' }, 12: { dia: 66, col: 0xa8621c, name: '0.5L 琥珀玻璃瓶' },
};
const SKUS = SKU_DB.map(r => {
  const o = {
    n: r[0], LH: r[1], liftTop: r[2], liftBot: r[3], carPal: r[4], carTab: r[5], relShaft: r[6], zBas: r[7],
    corPad: r[8], corLayer: r[9], padPal: r[10], palX: r[11], palZ: r[12],
  };
  const lk = SKU_LOOK[o.n]; o.dia = lk.dia; o.col = lk.col; o.bname = lk.name;
  o.pallet = o.palX + '×' + o.palZ;
  o.N = Math.floor(1700 / o.LH) + 1;              // 层数：使提升叉初始位仍能把顶层送到推送高度（实际层数由层扫描逐层计数）
  o.bottleH = o.LH - 12;                           // 瓶高 = 层高 − 隔板厚（层高=瓶高+一个隔板厚）
  o.nx = Math.floor((o.palX - 68) / o.dia); o.nz = Math.floor((o.palZ - 68) / o.dia);
  o.perLayer = o.nx * o.nz;
  o.border = o.n >= 7 ? true : false;              // 隔板是否带边框（示意：7~12 型默认带边框）
  return o;
});

/* ---------- 2. 布局常量 ---------- */
const LY = {
  colZ: 990, colTop: 4150, baseTop: 430, convY: 550, palH: 150, palletH: 150,
  tableY: 2400, parkX: 1320, beamY: 3300, liftMin: 550,
  liftX0: -6100, pilX: 5900, magX: -650, magZ: -2150,
  robPivot: new T.Vector3(-650, 3550, -1000), robReach: 1150,
  palAng: Math.atan2(1000, 650), magAng: -Math.PI / 2,
};
const pushLift = (sku, n) => LY.tableY - LY.palletH - (n - 1) * sku.LH;   // 顶层为第 n 层时，推送高度的提升叉位置

/* ---------- 3. 渲染器 / 场景 / 灯光 ---------- */
const host = $('#view3d');
const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
if (T.sRGBEncoding !== undefined) renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.06;
host.appendChild(renderer.domElement);

const scene = new T.Scene();
scene.background = new T.Color(0x0a1119);
scene.fog = new T.Fog(0x0a1119, 16000, 42000);

const camera = new T.PerspectiveCamera(36, 1, 40, 70000);

const hemi = new T.HemisphereLight(0xbcd8ff, 0x1a2230, 0.62); scene.add(hemi);
const sun = new T.DirectionalLight(0xfff4e2, 2.15);
sun.position.set(6500, 9500, 5200); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const sc = sun.shadow.camera; sc.left = -9500; sc.right = 9500; sc.top = 7500; sc.bottom = -7500; sc.near = 800; sc.far = 32000;
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 40; scene.add(sun); scene.add(sun.target); sun.target.position.set(600, 1200, -400);
const fill = new T.DirectionalLight(0x7fb4ff, 0.62); fill.position.set(-6500, 4200, -6000); scene.add(fill);
const rim = new T.DirectionalLight(0xffd9a0, 0.38); rim.position.set(-5000, 2600, 6500); scene.add(rim);

/* 地面 + 网格 + 区域标线 */
const floor = new T.Mesh(new T.PlaneGeometry(60000, 60000), new T.MeshStandardMaterial({ color: 0x0e151f, roughness: .95, metalness: 0 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const grid = new T.GridHelper(40000, 100, 0x27405a, 0x172738); grid.position.y = 2; grid.material.transparent = true; grid.material.opacity = .55; scene.add(grid);
const markMat = new T.MeshStandardMaterial({ color: 0xd9a622, roughness: .7, metalness: .1, emissive: 0x3a2a00, emissiveIntensity: .3 });
function markLine(cx, cz, w, d) { const m = new T.Mesh(new T.BoxGeometry(w, 6, d), markMat); m.position.set(cx, 5, cz); scene.add(m); }
markLine(400, 0, 16500, 36); markLine(400, 0, 36, 6200);
(function () { // 四角折线
  const gx = [-6650, 7100], gz = [-3300, 3300];
  gx.forEach(x => gz.forEach(z => { const m = new T.Mesh(new T.BoxGeometry(1200, 6, 36), markMat); m.position.set(x + (x < 0 ? 600 : -600), 5, z); scene.add(m); }));
  gz.forEach(z => gx.forEach(x => { const m = new T.Mesh(new T.BoxGeometry(36, 6, 1200), markMat); m.position.set(x, 5, z + (z < 0 ? 600 : -600)); scene.add(m); }));
})();

/* ---------- 4. 材质 ---------- */
function SM(color, o) { return new T.MeshStandardMaterial(Object.assign({ color, metalness: .78, roughness: .42 }, o || {})); }
const MAT = {
  steel: SM(0x8d99a8), steelHi: SM(0xb4c0cd, { roughness: .32 }), steelDark: SM(0x3b4654, { roughness: .5 }),
  paint: SM(0xc9d2dc, { metalness: .3, roughness: .55 }), paintDark: SM(0x5b6979, { metalness: .4, roughness: .55 }),
  blue: SM(0x2a66c4, { metalness: .45, roughness: .42 }), blueDark: SM(0x1d4487, { metalness: .45, roughness: .5 }),
  plastic: SM(0x3f8fd0, { metalness: .08, roughness: .48 }),
  rubber: SM(0x1a212b, { metalness: .05, roughness: .92 }),
  belt: SM(0x222a35, { metalness: .15, roughness: .82 }),
  pallet: SM(0x4f6f92, { metalness: .18, roughness: .72 }),
  palletDark: SM(0x3a5370, { metalness: .18, roughness: .75 }),
  wood: SM(0xb98b55, { metalness: .04, roughness: .82 }), woodEdge: SM(0x8a6437, { metalness: .05, roughness: .8 }),
  yellow: SM(0xf0b21a, { metalness: .35, roughness: .45, emissive: 0x3a2600, emissiveIntensity: .25 }),
  screen: SM(0x0b2233, { metalness: .2, roughness: .25, emissive: 0x0e5a7a, emissiveIntensity: .55 }),
  lampG: SM(0x0c2a1c, { metalness: .2, roughness: .3, emissive: 0x18d67a, emissiveIntensity: 1.6 }),
  lampA: SM(0x33260a, { metalness: .2, roughness: .3, emissive: 0xd98a0a, emissiveIntensity: .25 }),
  lampR: SM(0x33100f, { metalness: .2, roughness: .3, emissive: 0xd93a2a, emissiveIntensity: .25 }),
  white: SM(0xe8edf3, { metalness: .2, roughness: .5 }),
  pipe: SM(0x9fb4c9, { metalness: .6, roughness: .35 }),
};
const XRAY_MATS = [MAT.steel, MAT.steelDark, MAT.paint, MAT.paintDark, MAT.blue, MAT.blueDark, MAT.plastic, MAT.white];
XRAY_MATS.forEach(m => { m.transparent = true; m.opacity = 1; });

/* ---------- 5. 部件登记与几何工具 ---------- */
const root = new T.Group(); scene.add(root);
const P = {};   // key -> {key,name,code,desc,specs,group,cam,getAnchor}
function defPart(key, o) { const g = new T.Group(); g.name = key; root.add(g); P[key] = Object.assign({ key, group: g }, o); return g; }
function finishParts() { Object.keys(P).forEach(k => { if (P[k].group) P[k].group.traverse(ob => { if (ob.isMesh) ob.userData.part = k; }); }); }
function box(parent, w, h, d, mat, x, y, z, opt) {
  const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
  if (opt) { if (opt.rx) m.rotation.x = opt.rx; if (opt.ry) m.rotation.y = opt.ry; if (opt.rz) m.rotation.z = opt.rz; }
  m.castShadow = !(opt && opt.noShadow); m.receiveShadow = true; parent.add(m); return m;
}
function cyl(parent, rt, rb, h, mat, x, y, z, axis, seg) {
  const m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 20), mat); m.position.set(x, y, z);
  if (axis === 'x') m.rotation.z = Math.PI / 2; else if (axis === 'z') m.rotation.x = Math.PI / 2;
  m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function strut(parent, a, b, w, mat) { // 两点之间的方形连杆
  const va = new T.Vector3(...a), vb = new T.Vector3(...b); const len = va.distanceTo(vb);
  const m = new T.Mesh(new T.BoxGeometry(w, len, w), mat);
  m.position.copy(va).add(vb).multiplyScalar(.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  m.castShadow = true; parent.add(m); return m;
}
