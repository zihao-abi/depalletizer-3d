/* ---------- 6. 建模：静态几何 + 动态部件的初始位姿 ---------- */
const R = {};                      // 运行期引用（可动部件、材质、灯光等）
let WORLD = null;                  // 当前瓶型的尺寸集合

function regPart(key, group, o) { P[key] = Object.assign({ key, group }, o); }

/* ===== 底架 ===== */
(function buildBase() {
  const g = defPart('base', { cam: [5200, 2600, 3600, 0, 900, 0] });
  for (const sx of [-1, 1]) box(g, 180, 250, 2500, MAT.steel, sx * 900, 305, 0);
  for (const sz of [-1, 1]) box(g, 1980, 220, 170, MAT.steel, 0, 320, sz * 1215);
  box(g, 1980, 130, 110, MAT.steelDark, 0, 295, 0);
  box(g, 110, 90, 2050, MAT.steelDark, 810, 470, 0);           // 横柱上的线槽
  for (const sx of [-1, 1]) box(g, 26, 110, 1100, MAT.paintDark, sx * 990, 320, 0, { noShadow: true });
  const feet = [[-900, -1150], [-900, 0], [-900, 1150], [900, -1150], [900, 0], [900, 1150]];
  for (const [fx, fz] of feet) {
    cyl(g, 115, 115, 34, MAT.steelDark, fx, 17, fz);
    cyl(g, 52, 52, 150, MAT.steel, fx, 105, fz);
    cyl(g, 62, 62, 22, MAT.steelHi, fx, 185, fz);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(g, 46, 46, 90, MAT.rubber, sx * 520, 475, sz * 380);
  for (const sz of [-1, 1]) box(g, 70, 34, 2360, MAT.steelHi, sz * 990, 468, 0);  // 侧梁顶面导轨
})();

/* ===== 提升立柱（左右各一，外侧开槽可见配重块） ===== */
(function buildCols() {
  const g = defPart('col', { cam: [3900, 3000, 4300, 0, 2300, 0] });
  const H = LY.colTop - LY.baseTop;
  for (const sz of [-1, 1]) {
    const zc = sz * LY.colZ;
    box(g, 340, H, 18, MAT.steel, 0, LY.baseTop + H / 2, zc - sz * 116);         // 内侧腹板
    for (const sx of [-1, 1]) box(g, 18, H, 250, MAT.steel, sx * 161, LY.baseTop + H / 2, zc);
    box(g, 390, 28, 300, MAT.steelDark, 0, LY.baseTop + 14, zc);                 // 底部法兰
    box(g, 410, 30, 320, MAT.steelDark, 0, LY.colTop - 15, zc);                  // 顶部法兰
    for (const sx of [-1, 1]) box(g, 64, H - 320, 16, MAT.steelHi, sx * 108, LY.baseTop + H / 2, zc - sz * 133); // 导轨
    for (const sx of [-1, 1]) box(g, 24, H - 900, 22, MAT.blue, sx * 172, LY.baseTop + H / 2 + 380, zc + sz * 110, { noShadow: true }); // 外侧涂装边
    for (let i = 0; i < 6; i++) cyl(g, 16, 16, 30, MAT.steelDark, -150 + i * 60, LY.baseTop + 34, zc - sz * 116, 'z'); // 底法兰螺栓
    box(g, 120, 60, 40, MAT.yellow, -sz * 0, LY.baseTop + 760, zc + sz * 126, { noShadow: true }); // 提升叉安全闩
  }
})();

/* ===== 平衡重块（左右立柱内，与提升叉反向运动） ===== */
(function buildCW() {
  const g = defPart('cw', { cam: [2600, 3600, 4200, 0, 3000, 0] });
  for (const sz of [-1, 1]) {
    box(g, 150, 560, 180, MAT.steelDark, 140, 0, sz * 1035);
    box(g, 200, 44, 200, MAT.steel, 140, 286, sz * 1035);            // 顶部夹板（连同步带）
    box(g, 164, 26, 186, MAT.paintDark, 140, 150, sz * 1035);
    box(g, 164, 26, 186, MAT.paintDark, 140, 60, sz * 1035);
    for (const sx of [-1, 1]) box(g, 16, 520, 150, MAT.white, 140 + sx * 80, 0, sz * 1035, { noShadow: true }); // 滑动板
  }
  g.position.y = 3400;
})();

/* ===== 提升装置（顶部伺服 + 双减速机 + 同步带轮 + 压辊） ===== */
(function buildDrive() {
  const g = defPart('drive', { cam: [3200, 5200, 3600, 0, 4300, 0] });
  box(g, 420, 180, 2340, MAT.steel, 0, 4330, 0);                    // 顶部横梁
  for (const sz of [-1, 1]) {
    box(g, 300, 110, 240, MAT.steelDark, 0, 4470, sz * 1000);
    cyl(g, 140, 140, 84, MAT.steelDark, 0, 4370, sz * 1035, 'z', 28);   // 同步带轮
    cyl(g, 60, 60, 120, MAT.steelHi, 0, 4370, sz * 1035, 'z');
    cyl(g, 52, 52, 76, MAT.rubber, -122, 4478, sz * 1035, 'z');        // 压辊
    cyl(g, 52, 52, 76, MAT.rubber, 122, 4478, sz * 1035, 'z');
    box(g, 250, 240, 190, MAT.blue, 0, 4540, sz * 760);               // 减速机 ×2
    cyl(g, 92, 92, 60, MAT.steelHi, 0, 4540, sz * 660, 'z');
    box(g, 110, 110, 60, MAT.steelDark, 0, 4620, sz * 760);
  }
  cyl(g, 104, 104, 430, MAT.steelDark, 0, 4520, -70, 'z', 24);        // 伺服电机
  box(g, 130, 130, 70, MAT.steelDark, 0, 4520, -320);
  cyl(g, 34, 34, 250, MAT.steelHi, 0, 4540, 420, 'z');                // 关节连接轴
  box(g, 200, 90, 30, MAT.white, 0, 4330, 1180);                      // 铭牌
  R.beltF = []; R.beltC = [];
  for (const sz of [-1, 1]) {
    const bf = box(g, 70, 1, 10, MAT.rubber, -140, 0, sz * 1035); bf.castShadow = false; R.beltF.push(bf);
    const bc = box(g, 70, 1, 10, MAT.rubber, 140, 0, sz * 1035); bc.castShadow = false; R.beltC.push(bc);
  }
})();

/* ===== 提升叉（随 liftY 升降，原点 = 托盘底面） ===== */
(function buildFork() {
  const g = defPart('fork', { cam: [3400, 2200, 3900, 0, 1300, 0] });
  for (const sz of [-1, 1]) {
    box(g, 1400, 40, 150, MAT.steel, 0, -20, sz * 380);              // 货叉梁（压在辊道面上）
    box(g, 1340, 980, 26, MAT.steel, 0, 210, sz * 856);              // 侧板
    box(g, 1340, 40, 40, MAT.blue, 0, 690, sz * 860, { noShadow: true });
    for (const sx of [-1, 1]) {
      cyl(g, 52, 52, 40, MAT.steelDark, sx * 430, -90, sz * 836, 'z');   // 下导向轮
      cyl(g, 52, 52, 40, MAT.steelDark, sx * 430, 610, sz * 836, 'z');   // 上导向轮
      cyl(g, 30, 30, 56, MAT.steelHi, sx * 430, -90, sz * 830, 'z');
      box(g, 90, 70, 70, MAT.rubber, sx * 520, -85, sz * 380);           // 下部缓冲块
    }
    box(g, 130, 120, 46, MAT.blue, -140, 140, sz * 884);             // 同步带夹板
  }
  box(g, 230, 120, 1000, MAT.steel, 0, -62, 0);                      // 横梁（窄 60mm 级结构）
  for (const sx of [-1, 1]) box(g, 60, 200, 60, MAT.steelDark, sx * 150, 120, 0);
  g.position.y = LY.liftMin;
})();

/* ===== 推送站（输送支架 M 型材 + 驱动单元 + 支架） ===== */
(function buildPushBeam() {
  const g = defPart('pushbeam', { cam: [3600, 4100, 3400, 600, 3200, 0] });
  for (const sz of [-1, 1]) {
    box(g, 3760, 170, 150, MAT.steel, 900, LY.beamY, sz * 690);       // M 型材导轨梁
    box(g, 3760, 24, 110, MAT.steelHi, 900, LY.beamY + 98, sz * 690);
    box(g, 3760, 34, 30, MAT.steelDark, 900, LY.beamY + 126, sz * 690);
    box(g, 3760, 64, 18, MAT.paint, 900, LY.beamY - 54, sz * 782);    // 外罩板
    box(g, 150, 200, 320, MAT.steel, 0, LY.beamY, sz * 900);          // 托架（锁在立柱上）
    for (const sx of [-1, 1]) box(g, 80, 150, 90, MAT.steelDark, sx * 420, LY.beamY, sz * 900);
  }
  box(g, 260, 220, 1660, MAT.steelDark, -990, LY.beamY, 0);           // 前端驱动座
  for (const sz of [-1, 1]) {
    box(g, 250, 240, 200, MAT.blue, -990, LY.beamY + 10, sz * 690);   // 夹瓶车驱动减速机 ×2
    cyl(g, 100, 100, 70, MAT.steelHi, -990, LY.beamY, sz * 560, 'z');
  }
  cyl(g, 92, 92, 380, MAT.steelDark, -990, LY.beamY + 190, 0, 'z', 20); // 夹瓶车伺服电机
  cyl(g, 30, 30, 260, MAT.steelHi, -990, LY.beamY + 10, -380, 'z');
  for (const sx of [-1, 1]) box(g, 60, 90, 1200, MAT.rubber, sx * 520, LY.beamY - 36, 0, { noShadow: true }); // 缓冲块
})();

/* ===== 感应气缸（层扫描）：感应板 + 导杆，原点 = 感应板底面 ===== */
(function buildScan() {
  const g = defPart('scan', { cam: [-1700, 3500, 2300, 40, 2650, 0] });
  cyl(g, 74, 74, 16, MAT.plastic, 0, 6, 0, null, 24);
  cyl(g, 60, 60, 6, MAT.steelHi, 0, 16, 0, null, 24);
  cyl(g, 34, 34, 30, MAT.steelDark, 0, 22, 0, null, 16);
  const rod = box(g, 28, 1, 28, MAT.steelHi, 0, 0, 0); R.scanRod = rod;
  R.gScan = g;
})();

/* ===== 夹瓶车（原点 x = 车中心，随 carX 水平移动） ===== */
(function buildCar() {
  const g = defPart('car', { cam: [-1900, 3900, 2800, 300, 2850, 0] });
  R.gCar = g;
  for (const sx of [-1, 1]) box(g, 160, 120, 1340, MAT.steel, sx * 545, 3175, 0);   // 顶框
  for (const sz of [-1, 1]) box(g, 1250, 120, 90, MAT.steel, 0, 3175, sz * 625);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    box(g, 230, 110, 160, MAT.steelDark, sx * 470, 3392, sz * 690);                 // 行走台车（在导轨上）
    cyl(g, 44, 44, 60, MAT.steelHi, sx * 470, 3392, sz * 640, 'z');
    cyl(g, 44, 44, 60, MAT.rubber, sx * 470, 3262, sz * 640, 'z');
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(g, 44, 44, 64, MAT.plastic, sx * 470, 3274, sz * 770, 'z'); // 塑料导向滚轮
  box(g, 150, 520, 150, MAT.steel, 30, 3000, 40);                                   // 感应气缸缸体
  box(g, 110, 90, 110, MAT.blue, 30, 3272, 40);
  cyl(g, 36, 36, 120, MAT.steelHi, 30, 2800, 40);
  box(g, 100, 80, 100, MAT.steelDark, 30, 2732, 40);
  g.position.x = LY.parkX;
})();

/* ===== 夹瓶架夹板（四块，子组可平移开合） ===== */
function makePlate(dir) {
  // dir: 'F'(+X) 'B'(-X) 'L'(+Z) 'R'(-Z)，原点 = 夹紧时内侧面中心（y=2660，局部 y=0）
  const g = new T.Group();
  const sx = dir === 'F' ? 1 : dir === 'B' ? -1 : 0, sz = dir === 'L' ? 1 : dir === 'R' ? -1 : 0;
  const W = sx ? 1096 : 1192, HY = 252;
  if (sx) {   // 前/后夹板：宽沿 Z
    box(g, 12, HY, W, MAT.plastic, sx * 6, 0, 0);
    box(g, 34, HY + 20, W + 44, MAT.steel, sx * 29, 0, 0);
    for (const k of [-1, 1]) box(g, 60, 330, 26, MAT.steel, 20, 292, k * 250);   // 吊挂板（连到顶框）
    box(g, 40, 26, W + 30, MAT.steel, sx * 34, HY / 2 + 12, 0);
  } else {    // 左/右夹板：宽沿 X
    box(g, W, HY, 12, MAT.plastic, 0, 0, sz * 6);
    box(g, W + 44, HY + 20, 34, MAT.steel, 0, 0, sz * 29);
    for (const k of [-1, 1]) box(g, 26, 330, 60, MAT.steel, k * 250, 292, 20);
    box(g, W + 30, 26, 40, MAT.steel, 0, HY / 2 + 12, sz * 34);
  }
  g.userData.dir = dir;
  return g;
}
(function buildPlates() {
  const g = new T.Group(); R.gCar.add(g); regPart('plates', g, { cam: [1500, 3500, 2600, 0, 2700, 0] });
  R.plF = makePlate('F'); R.plB = makePlate('B'); R.plL = makePlate('L'); R.plR = makePlate('R');
  [R.plF, R.plB, R.plL, R.plR].forEach(p => { p.position.y = 2660; g.add(p); });
  P.plates.group = g;
})();

/* ===== 隔板夹（后对中装置横梁上的两套上下夹头，中心距 323 mm；固定在推送站横向输送装置上，不随夹瓶车移动；原点 = 隔板高度中心） ===== */
(function buildGrip() {
  // clamp assembly per catalog 048: beam 780 wide + two slide blocks on guide rods; 2 clamp brackets (pitch 323) + center block;
  // 3 cylinders along X under the beam front; each clamp has upper and lower jaw (rubber pads on plate top/bottom)
  const g = defPart('grip', { cam: [-2100, 3000, 1900, -560, 2700, 0] });
  R.jawU = []; R.jawD = []; R.gripRodU = []; R.gripRodD = [];
  for (const sz of [-1, 1]) {
    cyl(g, 17, 17, 430, MAT.steelHi, -180, 175, sz * 390, 'x');
    box(g, 60, 92, 86, MAT.steelDark, -392, 175, sz * 390);
    cyl(g, 21, 21, 14, MAT.steelDark, 40, 175, sz * 390, 'x');
    box(g, 96, 98, 84, MAT.steelDark, -95, 175, sz * 390);
    for (const dy of [-1, 1]) for (const dz of [-1, 1])
      cyl(g, 9, 9, 8, MAT.steelHi, -46, 175 + dy * 28, sz * 390 + dz * 22, 'x');
  }
  box(g, 64, 54, 780, MAT.steel, -95, 175, 0);
  box(g, 46, 12, 800, MAT.steelDark, -95, 208, 0);
  box(g, 124, 96, 124, MAT.steel, -95, 236, 0);
  for (const dy of [-1, 1]) for (const dz of [-1, 1])
    cyl(g, 10, 10, 10, MAT.steelHi, -29, 236 + dy * 34, dz * 34, 'x');
  cyl(g, 30, 30, 34, MAT.steelDark, -18, 236, 0, 'x');
  cyl(g, 17, 17, 12, MAT.steelHi, -1, 236, 0, 'x');
  box(g, 46, 82, 82, MAT.steelDark, -24, 112, 0);
  cyl(g, 33, 33, 230, MAT.blue, 112, 112, 0, 'x');
  cyl(g, 25, 25, 14, MAT.steelDark, 232, 112, 0, 'x');
  cyl(g, 14, 14, 86, MAT.steelHi, 280, 112, 0, 'x');
  box(g, 44, 46, 44, MAT.steelDark, 328, 112, 0);
  cyl(g, 12, 12, 56, MAT.steelHi, 328, 112, 0, 'z');
  for (const sz of [-1, 1]) cyl(g, 19, 19, 22, MAT.steelHi, -24, 112, sz * 52, 'z');
  for (const sz of [-1, 1]) {
    const z0 = sz * 161.5;
    box(g, 110, 30, 96, MAT.steel, -95, 224, z0);
    for (const e of [-1, 1]) box(g, 62, 76, 16, MAT.steel, -95, 272, z0 + e * 30);
    cyl(g, 28, 28, 74, MAT.steelHi, -95, 274, z0, 'z');
    for (const e of [-1, 1]) cyl(g, 11, 11, 6, MAT.steelDark, -95, 274, z0 + e * 38, 'z');
    for (const e of [-1, 1]) box(g, 38, 148, 14, MAT.steel, -18, 74, z0 + e * 36);
    cyl(g, 26, 26, 60, MAT.steelHi, -18, 0, z0, 'z');
    box(g, 40, 76, 76, MAT.steelDark, -52, 112, z0);
    cyl(g, 32, 32, 150, MAT.blue, 32, 112, z0, 'x');
    cyl(g, 25, 25, 14, MAT.steelDark, 112, 112, z0, 'x');
    cyl(g, 13, 13, 54, MAT.steelHi, 145, 112, z0, 'x');
    box(g, 46, 42, 46, MAT.steelDark, 178, 112, z0);
    cyl(g, 11, 11, 54, MAT.steelHi, 178, 112, z0, 'z');
    for (const e of [-1, 1]) cyl(g, 19, 19, 22, MAT.steelHi, -52, 112, z0 + e * 52, 'z');
    const ju = new T.Group(); ju.position.set(0, 0, z0); g.add(ju);
    box(ju, 190, 22, 100, MAT.steel, 36, 0, 0);
    box(ju, 58, 34, 62, MAT.steelDark, -48, 0, 0);
    box(ju, 108, 14, 92, MAT.rubber, 74, -17, 0);
    box(ju, 116, 18, 96, MAT.steelDark, 74, 12, 0);
    R.jawU.push(ju);
    const jd = new T.Group(); jd.position.set(0, 0, z0); g.add(jd);
    box(jd, 190, 22, 100, MAT.steel, 36, 0, 0);
    box(jd, 58, 34, 62, MAT.steelDark, -48, 0, 0);
    box(jd, 108, 14, 92, MAT.rubber, 74, 17, 0);
    box(jd, 116, 18, 96, MAT.steelDark, 74, -12, 0);
    R.jawD.push(jd);
  }
  R.gGrip = g;
})();

/* ===== 侧对中墙（左右两侧，沿 Z 开合；含固定在底架上的导轨） ===== */
(function buildWalls() {
  const g = defPart('walls', { cam: [2900, 3000, -3700, 0, 1500, 0] });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    box(g, 70, 110, 520, MAT.steelDark, sx * 560, 55, sz * 900);   // 底架上的滑轨
    box(g, 110, 70, 520, MAT.steel, sx * 560, 135, sz * 900);
  }
  R.gWall = {};
  for (const sz of [-1, 1]) {
    const w = new T.Group();
    box(w, 1300, 1700, 16, MAT.plastic, 0, 1500, sz * 8);
    box(w, 1340, 1740, 70, MAT.steel, 0, 1500, sz * 51);
    for (const sx of [-1, 1]) box(w, 70, 1700, 40, MAT.steelDark, sx * 500, 1500, sz * 96);
    box(w, 1420, 90, 250, MAT.steelDark, 0, 590, sz * 60);          // 支撑滑架
    for (const sx of [-1, 1]) cyl(w, 42, 42, 130, MAT.steelHi, sx * 600, 480, sz * 60, 'x');
    for (const sx of [-1, 1]) box(w, 60, 150, 430, MAT.blue, sx * 660, 760, sz * 200); // 推动气缸
    g.add(w); R.gWall[sz] = w;
  }
})();

/* ===== 停止墙 + 垛盘挡板（后对中墙；下部开口两气缸控制） ===== */
(function buildStopWall() {
  const g = defPart('wall', { cam: [2700, 2900, 3000, 660, 1500, 0] });
  for (const sz of [-1, 1]) box(g, 130, 1970, 130, MAT.steel, 700, 1415, sz * 700);   // 立柱
  box(g, 130, 130, 1530, MAT.steel, 700, 2330, 0);                                      // 顶梁
  box(g, 50, 1630, 1400, MAT.steel, 674, 1575, 0);                                       // 墙板（顶 2390）
  box(g, 14, 1610, 1360, MAT.plastic, 642, 1575, 0);                                     // 货层接触面
  for (const sz of [-1, 1]) for (const k of [-1, 1]) box(g, 20, 1500, 90, MAT.steelDark, 654, 1575, sz * 560 + k * 60, { noShadow: true });
  box(g, 130, 130, 1540, MAT.steelDark, 700, 500, 0);                                    // 底部横梁（挡板铰座）
  for (const sz of [-1, 1]) { cyl(g, 44, 44, 130, MAT.steelHi, 700, 480, sz * 560, 'z'); box(g, 70, 130, 420, MAT.blue, 760, 560, sz * 420); }
  const gate = new T.Group(); gate.position.set(676, 566, 0); g.add(gate); R.gGate = gate;
  box(gate, 30, 146, 1380, MAT.blue, 0, 73, 0);
  box(gate, 40, 30, 1420, MAT.steel, 0, 142, 0);
  for (const sz of [-1, 1]) box(gate, 36, 60, 60, MAT.steelHi, 0, 73, sz * 640);
})();

/* ===== 出瓶台（皮带，台面 y = tableY = 2400） ===== */
(function buildOutfeed() {
  const g = defPart('outfeed', { cam: [4300, 3700, 3500, 3000, 2450, 0] });
  const x0 = 700, x1 = 4320, cx = (x0 + x1) / 2, len = x1 - x0;
  box(g, len, 26, 1210, MAT.belt, cx, LY.tableY - 13, 0);
  for (const sz of [-1, 1]) {
    box(g, len + 40, 250, 100, MAT.steel, cx, LY.tableY - 150, sz * 660);
    box(g, len, 120, 16, MAT.plastic, cx, LY.tableY + 70, sz * 588);                 // 侧护栏（塑料）
    for (let x = 860; x < x1; x += 620) box(g, 40, 130, 60, MAT.steelDark, x, LY.tableY + 66, sz * 630);
    for (const x of [1000, 2250, 3500, 4230]) {
      box(g, 90, LY.tableY - 240, 90, MAT.steel, x, (LY.tableY - 240) / 2, sz * 660);
      cyl(g, 110, 110, 30, MAT.steelDark, x, 15, sz * 660);
    }
    for (const x of [1000, 2250, 3500, 4230]) box(g, 70, 60, 640, MAT.steel, x, 520, sz * 330, { noShadow: true });
  }
  cyl(g, 66, 66, 1230, MAT.steelHi, x0 + 24, LY.tableY - 66, 0, 'z', 20);
  cyl(g, 66, 66, 1230, MAT.steelDark, x1 - 24, LY.tableY - 66, 0, 'z', 20);
  box(g, 170, 250, 400, MAT.blue, x1 + 60, LY.tableY - 170, -430);     // 出瓶台驱动
  cyl(g, 84, 84, 180, MAT.steelDark, x1 + 130, LY.tableY - 280, -430, 'z');
})();

/* ===== 输垛带 TP19~TP23（辊道，顶面 550） ===== */
(function buildConveyor() {
  const g = defPart('conveyor', { cam: [-4400, 2500, 3500, -1400, 800, 0] });
  const SEG = [['TP19', -6100, -4500], ['TP20', -4500, -2900], ['TP21', -2900, 1100], ['TP22', 1100, 3300], ['TP23', 3300, 5500]];
  R.SEG = SEG;
  for (const [nm, a, b] of SEG) {
    const cx = (a + b) / 2, len = b - a;
    for (const sz of [-1, 1]) {
      box(g, len - 20, 160, 80, MAT.steelDark, cx, 470, sz * 720);
      box(g, len - 20, 20, 90, MAT.yellow, cx, 552, sz * 726, { noShadow: true });
    }
    for (const x of [a + 60, cx, b - 60]) for (const sz of [-1, 1]) {
      box(g, 70, 390, 70, MAT.steel, x, 195, sz * 720);
      cyl(g, 80, 80, 26, MAT.steelDark, x, 13, sz * 720);
    }
    for (const x of [a + 60, cx, b - 60]) box(g, 60, 50, 1400, MAT.steel, x, 380, 0, { noShadow: true });
  }
  const xs = []; for (let x = -6040; x <= 5440; x += 200) xs.push(x);
  const rg = new T.CylinderGeometry(44, 44, 1250, 14); rg.rotateX(Math.PI / 2);
  const im = new T.InstancedMesh(rg, MAT.steelHi, xs.length); const m4 = new T.Matrix4();
  xs.forEach((x, i) => { m4.makeTranslation(x, 506, 0); im.setMatrixAt(i, m4); });
  im.castShadow = true; im.receiveShadow = true; g.add(im); R.rollers = im;
  // 进垛/出垛 光栅
  for (const x of [-2920, 5400]) { box(g, 30, 260, 30, MAT.steelDark, x, 300, 830); box(g, 30, 24, 90, MAT.yellow, x, 430, 790); }
})();

/* ===== 垛盘仓（出垛口前，收集空垛盘） ===== */
(function buildPalletMag() {
  const g = defPart('palletmag', { cam: [3900, 2900, 4300, 5100, 1100, 0] });
  const cx = LY.pilX;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 120, 1420, 120, MAT.steel, cx + sx * 600, 710, sz * 640);
  for (const sz of [-1, 1]) box(g, 1320, 110, 110, MAT.steel, cx, 1420, sz * 640);
  for (const sx of [-1, 1]) box(g, 110, 110, 1390, MAT.steel, cx + sx * 600, 1420, 0);
  for (const sz of [-1, 1]) box(g, 70, 1300, 70, MAT.steelDark, cx, 650, sz * 600);      // 升降导轨柱
  box(g, 180, 120, 1320, MAT.blueDark, cx, 1300, 0);                                     // 升降平台
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) box(g, 220, 90, 80, MAT.blue, cx + sx * 200, 1390, sz * 380); // 支撑叉
  box(g, 90, 240, 70, MAT.steelDark, cx - 600, 1050, 690);                               // 满仓检测
  box(g, 40, 40, 40, MAT.lampA, cx - 600, 1200, 690, { noShadow: true });
  R.gEmptyPile = new T.Group(); R.gEmptyPile.position.set(cx, 0, 0); g.add(R.gEmptyPile);
})();

/* ===== 隔板取放机械手（托架 + 伺服减速机 + 270° 回转臂 + 8 吸盘框架） ===== */
(function buildRobot() {
  const g = defPart('robot', { cam: [-2700, 4500, -4100, -700, 2800, -1400] });
  const pv = LY.robPivot;
  box(g, 340, 320, 380, MAT.steelDark, pv.x, pv.y, pv.z - 70);                // 减速机座
  cyl(g, 150, 150, 150, MAT.blue, pv.x, pv.y - 95, pv.z, null, 28);
  box(g, 200, 200, 220, MAT.steel, pv.x, pv.y + 40, pv.z - 260);
  strut(g, [-160, pv.y, -990], [pv.x + 140, pv.y, pv.z - 60], 170, MAT.steel);         // 悬臂托架（连立柱）
  strut(g, [-160, pv.y - 420, -990], [pv.x + 120, pv.y - 70, pv.z - 60], 110, MAT.steel);
  box(g, 220, 160, 260, MAT.steel, -170, pv.y, -980);

  const arm = new T.Group(); arm.position.copy(pv); g.add(arm); R.gArm = arm;
  box(arm, 1150, 110, 190, MAT.steel, 575, 70, 0);              // 回转臂
  box(arm, 1000, 60, 110, MAT.steelDark, 540, 10, 0);
  for (let i = 0; i < 4; i++) cyl(arm, 40, 40, 200, MAT.paintDark, 260 + i * 200, 70, 0, 'z'); // 减重孔
  box(arm, 40, 200, 220, MAT.steel, 10, 90, 0);
  box(arm, 240, 190, 260, MAT.steelDark, 1140, 55, 0);          // 臂端头
  box(arm, 150, 260, 150, MAT.blue, 1140, -110, 0);             // 升降气缸
  R.robRod = [];
  for (const z of [-80, 80]) { const rd = box(arm, 28, 1, 28, MAT.steelHi, 1140, 0, z); R.robRod.push(rd); }

  const cups = new T.Group(); arm.add(cups); R.gCups = cups;
  cups.position.set(1140, 0, 0);
  // 吸盘框架：中心轮毂 + 4 根径向臂（十字形，±X / ±Z），每根端部 2 个真空吸盘，共 8 个
  cyl(cups, 74, 74, 34, MAT.steelDark, 0, 34, 0, null, 22);          // 中心轮毂（接气缸推杆）
  cyl(cups, 40, 40, 48, MAT.steelHi, 0, 66, 0, null, 18);            // 导向套
  box(cups, 150, 26, 150, MAT.steel, 0, 16, 0);                      // 中心座板
  R.cupsPos = [];
  for (let k = 0; k < 4; k++) {
    const ga = new T.Group(); ga.rotation.y = k * Math.PI / 2; cups.add(ga);
    box(ga, 420, 26, 54, MAT.steel, 270, 12, 0);                     // 径向臂
    box(ga, 74, 20, 176, MAT.steelDark, 480, 12, 0);                 // 端部横座
    for (const sgn of [-1, 1]) {
      const cx = 486, cz = sgn * 58;
      cyl(ga, 12, 12, 26, MAT.steelHi, cx, 38, cz, null, 10);        // 吸盘杆
      cyl(ga, 27, 23, 26, MAT.rubber, cx, 12, cz, null, 16);         // 真空吸盘
      R.cupsPos.push([cx, cz]);
    }
  }
})();

/* ===== 隔板仓（机械手回转范围内的隔板/顶盖存放架） ===== */
(function buildMag() {
  const g = defPart('mag', { cam: [-3000, 3000, -3900, -650, 1500, -2100] });
  const cx = LY.magX, cz = LY.magZ;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 70, 1440, 70, MAT.steel, cx + sx * 680, 720, cz + sz * 630);
  for (const sz of [-1, 1]) { box(g, 1430, 70, 70, MAT.steel, cx, 1410, cz + sz * 630); box(g, 1430, 60, 60, MAT.steelDark, cx, 180, cz + sz * 630); }
  for (const sx of [-1, 1]) { box(g, 70, 60, 1330, MAT.steel, cx + sx * 680, 1410, cz); box(g, 60, 60, 1330, MAT.steel, cx + sx * 680, 660, cz); }
  box(g, 1360, 26, 1250, MAT.steelDark, cx, 1436, cz);
  for (const sx of [-1, 1]) box(g, 60, 120, 120, MAT.blue, cx + sx * 690, 1480, cz);       // 挡边框
  box(g, 90, 70, 40, MAT.steelDark, cx + 680, 1260, cz + 640);
  box(g, 34, 34, 34, MAT.lampA, cx + 720, 1260, cz + 640, { noShadow: true });             // 满仓检测
  R.gMagStack = new T.Group(); R.gMagStack.position.set(cx, 1448, cz); g.add(R.gMagStack);
})();

/* ===== 电柜（独立于机台，1800×500×2000 含底座）+ 三色灯 + HMI 操作面板 ===== */
(function buildCab() {
  const g = defPart('cab', { cam: [-2300, 2300, 4700, -300, 1400, 2000] });
  box(g, 2060, 250, 520, MAT.steelDark, -200, 125, 2150);          // 底座
  // 柜体做成空心壳体（前侧敞开装门），便于开门后看到内部元件
  box(g, 2000, 1750, 26, MAT.paint, -200, 1125, 1913);             // 后壁
  for (const sx of [-1, 1]) box(g, 28, 1750, 500, MAT.paint, -200 + sx * 986, 1125, 2150); // 侧壁
  box(g, 2000, 28, 500, MAT.paint, -200, 2002, 2150);              // 顶板
  box(g, 2000, 40, 500, MAT.paint, -200, 270, 2150);               // 底板
  box(g, 2060, 50, 560, MAT.paintDark, -200, 2010, 2150);          // 顶盖
  box(g, 1990, 90, 30, MAT.blue, -200, 292, 2412, { noShadow: true });
  box(g, 1880, 1560, 16, MAT.white, -200, 1130, 1928);             // 安装板
  // 内部元件（朝 +Z）
  for (const y of [480, 830, 1180, 1520, 1830]) box(g, 1800, 60, 70, MAT.paintDark, -200, y, 1960);
  for (let i = 0; i < 9; i++) box(g, 40, 120, 80, MAT.white, -1010 + i * 56, 660, 1966);
  for (let i = 0; i < 10; i++) box(g, 46, 110, 80, i % 3 ? MAT.white : MAT.blue, -1020 + i * 76, 1010, 1966);
  for (let i = 0; i < 8; i++) box(g, 84, 110, 90, MAT.steelDark, -980 + i * 96, 1360, 1968);
  box(g, 430, 190, 100, MAT.steelDark, -760, 1690, 1970);          // PLC 机架
  for (let i = 0; i < 6; i++) box(g, 58, 150, 96, MAT.white, -900 + i * 62, 1690, 1982);
  for (const x of [60, 300, 540]) box(g, 200, 300, 130, MAT.steelDark, x, 1690, 1980); // 伺服驱动器
  for (const x of [60, 300, 540]) box(g, 90, 30, 16, MAT.lampG, x + 30, 1800, 2050, { noShadow: true });
  box(g, 160, 220, 100, MAT.steelDark, -1010, 1680, 1975);         // 开关电源
  box(g, 240, 300, 180, MAT.steelDark, 250, 660, 1980);            // 变压器/电抗
  for (let i = 0; i < 3; i++) box(g, 1200 - i * 120, 30, 60, MAT.paintDark, -200, 1100 + i * 170, 1936, { noShadow: true }); // 线槽
  // 柜门（左/右）
  const dl = new T.Group(); dl.position.set(-1193, 1125, 2404); g.add(dl); R.cabDoorL = dl;
  box(dl, 985, 1710, 26, MAT.paint, 493, 0, 13);
  box(dl, 985, 100, 8, MAT.blue, 493, -780, 28); box(dl, 985, 36, 8, MAT.blue, 493, -710, 28, { noShadow: true });
  box(dl, 40, 160, 40, MAT.steelDark, 900, -20, 40); box(dl, 30, 280, 30, MAT.steelHi, 900, 60, 42);
  box(dl, 220, 110, 10, MAT.yellow, 500, 520, 28);                 // 安全警示牌
  box(dl, 300, 70, 10, MAT.white, 500, 720, 28);
  const dr = new T.Group(); dr.position.set(793, 1125, 2404); g.add(dr); R.cabDoorR = dr;
  box(dr, 985, 1710, 26, MAT.paint, -493, 0, 13);
  box(dr, 985, 100, 8, MAT.blue, -493, -780, 28);
  box(dr, 40, 160, 40, MAT.steelDark, -900, -20, 40); box(dr, 30, 280, 30, MAT.steelHi, -900, 60, 42);
  box(dr, 300, 70, 10, MAT.white, -500, 720, 28);
  box(dr, 130, 130, 12, MAT.screen, -500, 560, 28);                 // 柜门仪表
  // HMI 操作面板（右侧旋臂，屏幕朝 +Z）
  box(g, 60, 220, 60, MAT.steelDark, 820, 1450, 2330);
  box(g, 330, 60, 60, MAT.steelDark, 990, 1560, 2380);
  box(g, 50, 50, 60, MAT.steelHi, 1050, 1560, 2420);
  const hp = new T.Group(); hp.position.set(1100, 1560, 2450); hp.rotation.x = -0.16; hp.rotation.y = -0.22; g.add(hp);
  box(hp, 470, 370, 46, MAT.paintDark, 0, 0, 0);
  box(hp, 400, 270, 8, MAT.screen, 0, 28, 27);
  box(hp, 400, 60, 20, MAT.steelDark, 0, -130, 32);
  for (let i = 0; i < 5; i++) box(hp, 52, 34, 14, i === 0 ? MAT.lampG : MAT.steelDark, -160 + i * 80, -132, 44, { noShadow: true });
  box(hp, 60, 60, 40, MAT.lampR, 200, -150, 36, { noShadow: true });  // 急停
  // 三色运行指示灯
  cyl(g, 34, 34, 60, MAT.steelDark, -950, 2060, 2150);
  cyl(g, 22, 22, 190, MAT.steelHi, -950, 2180, 2150);
  cyl(g, 62, 62, 68, MAT.lampG, -950, 2210, 2150, null, 24);
  cyl(g, 62, 62, 68, MAT.lampA, -950, 2282, 2150, null, 24);
  cyl(g, 62, 62, 68, MAT.lampR, -950, 2354, 2150, null, 24);
  cyl(g, 66, 66, 14, MAT.steelDark, -950, 2398, 2150);
  R.cabLampG = MAT.lampG; R.cabLampA = MAT.lampA; R.cabLampR = MAT.lampR;
})();
