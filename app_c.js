/* ---------- 7. 部件说明（取自说明书《部件描述》与培训 PPT） ---------- */
Object.assign(P, {
  base: Object.assign(P.base, {
    name: '底架', code: '01 · 钢铁型材焊接底架', sum: '承载左右提升立柱的型材框架，6 个可调支撑脚找平',
    desc: '由坚固的钢铁型材框架组成，用于支撑左右提升立柱。底架放置在 6 个高度可调的支撑调整脚上（每脚承重约 1875 kg），横柱上安装电气线槽；底架上的缓冲器与提升叉侧板缓冲块相对，作为提升叉下降极限的停止缓冲。',
    specs: [['立柱中心距', '1980 mm（z = ±990）'], ['底架顶面', '430 mm'], ['支撑脚', '6 个球形调整脚，单脚约 1875 kg'], ['整机重量', '约 6250 kg'], ['机架总高', '约 4770 mm']],
  }),
  col: Object.assign(P.col, {
    name: '提升立柱', code: '03 · 左右矩形钢管立柱', sum: '矩形钢管立柱，内藏平衡重块，顶部法兰安装提升装置',
    desc: '左右提升立柱由矩形型材制成，为平衡重块提供支承和导向。下部法兰板通过 6 个带调节的固定螺栓锁在底架上，可调整立柱垂直度；顶部法兰板安装提升装置；焊接托架用于固定夹瓶推送装置。标准高度 4000 mm，立柱外侧封盖拆开后即可调整配重块。',
    specs: [['立柱高度', '约 4000 mm（顶面 4150）'], ['截面', '340 × 250 mm 矩形管'], ['导轨', '高合金钢轨 + 可换导向面'], ['安全件', '提升叉安全闩、横梁（维修支撑）']],
  }),
  cw: Object.assign(P.cw, {
    name: '平衡重块', code: '10 · 立柱内配重', sum: '在左右立柱内与提升叉反向运动，补偿提升重量',
    desc: '左右提升立柱中各有一块由焊接钢结构组成的平衡重块，顶部夹板与齿形带连接。平衡重补偿提升装置的重量，避免单边负载；顶部与底部装有塑料滑动板，在立柱内低噪音运行。本机配重级别 550 / 900 / 1200 kg（配重约等于 450 kg + 1/2 垛重），可用 8.9 kg 增重块微调。',
    specs: [['数量', '2 块（左右立柱各 1）'], ['配重级别', '550 / 900 / 1200 kg（按垛重选）'], ['增重块', '8.9 kg / 片'], ['运动关系', '与提升叉反向，行程 1:1']],
  }),
  drive: Object.assign(P.drive, {
    name: '提升装置', code: '06 · 顶部伺服 + 双减速机 + 齿形带', sum: '伺服电机经两台减速机驱动两侧同步带轮，牵引提升叉与平衡重块',
    desc: '提升装置安装在提升立柱顶部的法兰板上，由一台伺服电机和两台减速机组成，减速机由伺服电机通过关节连接轴驱动。齿形同步带一侧连接提升叉，另一侧连接平衡重块，以补偿单边重量。同步带轮上方两个压辊防止齿形带脱轨；同步带开关监测张紧度，一旦失张立即停机。',
    specs: [['驱动', '1 伺服电机 + 2 减速机（关节轴）'], ['传动', '两侧齿形同步带，1:1 反向'], ['压辊', '2 个 / 侧'], ['装机容量', '约 22 kVA'], ['工作压力', '5 bar，最大气耗 1.8 Nm³/h']],
  }),
  fork: Object.assign(P.fork, {
    name: '提升叉', code: '09 · 悬挂式垛盘提升货叉', sum: '悬挂在左右齿形带上，沿立柱导轨升降托盘',
    desc: '提升叉由牢固焊接的结构组成，左右两边各有一块侧板，侧板通过夹板固定在提升装置的齿形带上；钢滚轮（带偏心轴可调 ±5 mm）沿立柱导轨滚动。横向连接钢板结构紧凑（约 60 mm 高），为瓶垛提升留出足够空档。提升叉先降至略低于垛盘输送带处，待瓶垛进入并停稳后提升。',
    specs: [['下位', '550 mm（辊道面下）'], ['推送高度', '托盘顶面 = 台面 2400 − 层高'], ['导向', '钢滚轮 ×4 + 偏心可调'], ['安全件', '侧板缓冲块 / 下部限位']],
  }),
  pushbeam: Object.assign(P.pushbeam, {
    name: '推送站 / 输送支架', code: '05 · 两根 M 型材 + 夹瓶车驱动', sum: '横跨瓶垛并伸到出瓶台上方的导轨梁，内置齿形带驱动夹瓶车',
    desc: '推送站由输送支架（两根 M 型材）组成，通过托架牢靠地锁在两根提升立柱上，前端伸出到出瓶台上方。M 型材内容纳夹瓶车行走导轨与齿形同步带，前端两侧安装夹瓶车驱动单元（1 伺服 + 2 减速机，结构同提升装置）；型材内的缓冲块限制夹瓶车行程。',
    specs: [['导轨梁', '长约 3760 mm，中心高 3300 mm'], ['驱动', '伺服 + 2 减速机，双侧同步带'], ['行程', '停靠位 +1320 → 推送终点'], ['托架', '锁在提升立柱上，带水平调节螺母']],
  }),
  scan: Object.assign(P.scan, {
    name: '感应气缸（层扫描）', code: '09 · 层扫描感应板', sum: '感应板随顶层上升被顶起，磁环到位即停提升叉',
    desc: '感应气缸安装在夹瓶车上。提升叉托着瓶垛上升时，顶层货层顶面推动感应板，气缸杆缩回；当磁环退到磁性开关位置时，表示货层已达到推送高度，提升叉停止，夹瓶架四边夹板随即合上。因为每层高度都经层扫描实测，层数由层计数器逐层累加，不依赖预设层数。标准适应最高 400 mm 的产品。',
    specs: [['安装', '夹瓶车框架上，带多孔调节支架'], ['作用', '检测顶层高度、停提升叉'], ['层高修正', '由 HMI「层扫描高度修整」微调'], ['顶盖补偿', 'HMI「顶盖厚度补偿」']],
  }),
  car: Object.assign(P.car, {
    name: '夹瓶车', code: '05 · 夹瓶推送装置', sum: '沿输送支架导轨水平行走，推着瓶层移动到出瓶台',
    desc: '夹瓶推送装置由免维护的塑料滚轮支撑在输送支架导轨上，侧板通过夹板固定在同步带上，由驱动单元带动作水平运动。它把瓶垛最顶层夹紧后推送到出瓶台，再返回瓶垛上方等待下一层；前行/后退由齿形带轮转向决定。',
    specs: [['支承', '塑料滚轮 ×8 + 侧导向轮'], ['停靠位', '出瓶台侧（+1320 mm）'], ['推送位', '瓶垛中心（0 mm）'], ['驱动', '伺服 + 2 减速机，齿形带']],
  }),
  plates: Object.assign(P.plates, {
    name: '夹瓶架夹板', code: '08 · 前 / 后 / 左 / 右 四边夹板', sum: '夹持瓶层上部，推送前对中夹紧、到位后松开',
    desc: '夹瓶架由焊接钢管框架组成，四边夹板表面装蓝色塑料保护板。前夹板由气缸单独驱动，侧边与后夹板由另一气缸经连接板同步驱动；需要时前夹板可比其它三面更早松开（卸 PET 瓶时减小挤压力）。夹紧后四边贴合瓶层上部，推送到位后先松前侧挡边卸压，再开侧边和后侧。',
    specs: [['适用瓶层宽', '800–1200 mm / 800–1500 mm 两种机型'], ['驱动', '气缸 2 只（前夹板独立）'], ['夹持高度', '瓶层上部（约 2535–2787 mm）'], ['表面', '塑料保护板']],
  }),
  grip: Object.assign(P.grip, {
    name: '隔板夹', code: '11 · 上 / 下两套夹头（中心距 323）', sum: '推送顶层时夹住隔板，防止隔板随瓶层移动；由机械手随后取走',
    desc: '隔板夹装在后对中装置的横梁上（固定在推送站横向输送装置上，不随夹瓶车移动），两只夹头左右布置、中心距 323 mm、横梁宽 780 mm。每只夹头有顶夹和底夹，各由一只气缸驱动（共 4 只气缸），夹住隔板后缘的上下表面。一般上下夹头同时夹住隔板；当隔板直接放在托盘上时只用上夹头压住即可。瓶层推送完成后隔板夹打开，机械手随即把隔板取走，夹瓶车再返回。',
    specs: [['夹头', '上夹头 ×2 / 下夹头 ×2（中心距 323 mm，横梁宽 780 mm）'], ['驱动', '气缸 4 只（上、下各 2）'], ['夹持对象', '层隔板（12 mm）/ 顶盖（22 mm）'], ['安装', '后对中装置（横向输送装置）横梁上，固定不动']],
  }),
  walls: Object.assign(P.walls, {
    name: '侧对中墙', code: '12 · 左右对中墙', sum: '托盘进机时打开，停稳后关闭，预对中并保持下层货层不动',
    desc: '对中墙位于输送支架左右两侧，与停止墙（后对中墙）及夹瓶车上的后对中装置一起把瓶垛定中。瓶垛进入时两侧对中墙打开；瓶垛在停止墙前停住后，气缸推动对中墙关闭，关闭后的间距比层宽宽约 5 mm。推送顶层时，对中墙保持下面各层不被移动。底部支撑架安装在底架上。',
    specs: [['开合行程', '130 mm / 侧'], ['驱动', '气缸（每侧前后各 1）'], ['关闭间距', '层宽 + 约 5 mm'], ['高度', '至 2380 mm（低于推送面）']],
  }),
  wall: Object.assign(P.wall, {
    name: '停止墙 / 垛盘挡板', code: '13 · 后对中墙 + 底部开口', sum: '挡停进机托盘；推送时挡住下层货层；底部挡板打开放出空托盘',
    desc: '停止墙安装在提升立柱之间，与支撑杆、输送支架连成一体。它挡住进机托盘使其准确停在瓶垛工位；推送顶层时保持下方货层不动。墙下部的挡板由两个气缸控制开合——所有层卸完后挡板打开，降到底的空托盘从机台内输出，进入垛盘仓。',
    specs: [['墙面', '1300 × 1640 mm（顶 2390）'], ['挡板', '1380 × 146 mm，两气缸驱动'], ['作用', '托盘定位 + 下层止挡 + 空盘放行']],
  }),
  outfeed: Object.assign(P.outfeed, {
    name: '出瓶台', code: '14 · 输瓶台', sum: '皮带把推送过来的瓶层送向输瓶带',
    desc: '该台将容器输送出机台：输送带把推送过来的整层瓶子送往下一步操作位置。台面与推送平面齐平（2400 mm），两侧有塑料护栏；不同托盘规格（1200×1000 / 1100×1100）需增减延长块并调整护栏。',
    specs: [['台面高度', '2400 mm'], ['台面宽度', '约 1210 mm'], ['驱动', '减速电机 + 皮带'], ['护栏', '蓝色塑料，可加延长块']],
  }),
  robot: Object.assign(P.robot, {
    name: '隔板取放机械手', code: '14 · 270° 回转臂 + 8 真空吸盘', sum: '从瓶垛顶取走隔板/顶盖，放入隔板仓',
    desc: '机械手固定在提升立柱的托架上，由伺服减速机驱动中空轴，带动可旋转的伸缩臂（臂长随取放位置伸缩）。臂端气缸由两根导杆导向，带动十字形吸盘框架升降；框架上 4 根径向臂端共装 8 个真空吸盘（每臂 2 个），适配 800–1200 mm 的托盘。它把隔板从瓶垛上提起，转到隔板仓上方放下，再转回等待下一层。',
    specs: [['回转', '伺服减速机，中空轴，约 270°'], ['升降', '气缸 + 2 导杆'], ['吸盘', '8 个真空吸盘，可调 800–1200 mm'], ['托架', '安装在提升立柱上，可左右换装']],
  }),
  mag: Object.assign(P.mag, {
    name: '隔板仓', code: '15 · 隔板 / 顶盖存放架', sum: '位于机械手回转范围内，收集取下的隔板与顶盖',
    desc: '用于存放机械手取下的隔板（及垛顶盖板）的架体，位于机械手回转范围内。隔板仓设有满仓检测光电，仓满时 HMI 报警提示清空。',
    specs: [['位置', '机械手回转半径内（x −650, z −2150）'], ['台面高', '1448 mm'], ['容量', 'V1 演示 12 片'], ['检测', '满仓光电']],
  }),
  conveyor: Object.assign(P.conveyor, {
    name: '输垛带 TP19–TP23', code: '16 · 辊道输送（主机段 TP21）', sum: '托盘进机与空盘输出共用；进机经光栅减速、停在停止墙前',
    desc: '输垛带代号 TP，主机段为 TP21，往前往后分别增减（TP19/TP20 进机侧，TP22/TP23 出垛侧）。托盘（满载）进入时到达光栅位置输送速度降低，直到停稳在停止墙前；空托盘由停止墙下部挡板开口放出，经 TP22/TP23 输往垛盘仓。',
    specs: [['辊道面高', '550 mm'], ['辊子', 'Ø88 × 1250，间距 200'], ['分段', 'TP19 – TP23（共 11.6 m）'], ['驱动', '变频器 + 带刹车电机']],
  }),
  palletmag: Object.assign(P.palletmag, {
    name: '垛盘仓', code: '17 · 空托盘收集', sum: '位于出垛口前，收集卸完后的空托盘',
    desc: '用来收集空托盘的部件，一般位于出垛口前面。升降机构与四个支撑叉配合把输送线上送来的空托盘逐块码起，槽型光电检测满仓；仓满后由人工或叉车整垛运走。',
    specs: [['位置', 'x 5900（出垛口前）'], ['容量', 'V1 演示 7 只'], ['动作', '升降平台 + 4 支撑叉'], ['检测', '满仓光电']],
  }),
  cab: Object.assign(P.cab, {
    name: '电柜 / HMI 操作面板', code: '10-0 · 独立电控柜', sum: '独立于机台的电气柜，含 PLC、伺服、安全回路与 TP1200 操作面板',
    desc: '电力控制设置在独立的电气柜中，通过电缆与主机相连。柜内布置 PLC、伺服驱动器、变频器、安全继电器、接触器与接线端子；柜顶装三色运行状态指示灯（绿闪=手动或堵塞、绿常亮=自动运行、黄=等待、红=故障）。右侧旋臂安装西门子 SIMATIC HMI 触摸屏操作面板，可查看主画面、选择瓶型、修改层高等参数。',
    specs: [['柜体尺寸', '1800 × 500 × 2000 mm（含底座）'], ['装机容量', '约 22 kVA · 380V AC'], ['安全回路', '安全继电器 + 安全门 + 急停 + 安全光幕'], ['HMI', 'TP1200 Comfort 12.1″ 1280×800'], ['信号', 'DP 总线 / AS-i 网关']],
  }),
  load: Object.assign(P.load || { group: null }, {
    key: 'load', name: '瓶层 · 隔板 · 托盘', code: '物料（托盘 + 隔板 + 玻璃瓶）', sum: '每层瓶数按瓶径与托盘排布推算，层数由层扫描逐层计数',
    desc: '托盘（1200×1000 或 1100×1100）上逐层码放玻璃瓶，层与层之间垫层隔板。每层瓶数 = 按瓶径在托盘上排布推算（示意瓶径 62–68 mm）；层高 = 瓶高 + 一个隔板厚。STEP7 的 Sort 数据块只存机械位置与层高，不存“每层瓶数 / 层数”——层数由层扫描 + 层计数器逐层测得。',
    specs: [['层高', '层高 = 瓶高 + 隔板厚（见类型表）'], ['隔板', '厚度 12 mm，部分类型带边框'], ['顶盖', '放置于垛顶，首层推送前由机械手取走']],
  }),
});
P.load.group = null;

/* ---------- 8. 运行状态与 SKU 布局 ---------- */
const PARK = LY.parkX, REST = 3040, MODE_MAXPILE = 7, MAG_MAX = 12;
const GEO = {};
const S = {
  sku: 1, LH: 223, N: 8, palX: 1200, palZ: 1000, n: 8,
  liftY: 550, carX: PARK, palXpos: -4300, quXpos: -6100,
  wall: 0, oF: 1, oB: 1, oL: 1, oR: 1, grip: 0, gate: 0, scanUp: 0, scanRet: 0,
  robAng: LY.magAng, robCup: REST, robReach: 0, robVac: 0, magSlot: 1448,
  outX: 0, outY: 550, coverOn: true, pallet: false,
};
let SKU = SKUS[0];   // WORLD 已在建模段声明
let stack = null, queue = null, outLayers = [], magPile = [], emptyPile = [];

function layoutSKU(sku) {
  SKU = sku;
  WORLD = { scanRest: 550 + 150 + sku.N * sku.LH + 22 + 14 };
  WORLD.scanStroke = (LY.tableY + sku.LH) - WORLD.scanRest;
  GEO.body = new T.CylinderGeometry(sku.dia / 2, sku.dia / 2, sku.bottleH * 0.68, 10);
  GEO.neck = new T.CylinderGeometry(sku.dia * 0.22, sku.dia * 0.34, sku.bottleH * 0.24, 8);
  GEO.cap = new T.CylinderGeometry(sku.dia * 0.25, sku.dia * 0.25, sku.bottleH * 0.08, 8);
  MAT.glass = SM(sku.col, { metalness: .25, roughness: .22, transparent: true, opacity: .93, emissive: sku.col, emissiveIntensity: .07 });
  MAT.cap = SM(0xd9c592, { metalness: .65, roughness: .35 });
  S.sku = sku.n; S.LH = sku.LH; S.N = sku.N; S.n = sku.N; S.palX = sku.palX; S.palZ = sku.palZ;
}

function makePallet(sku) {
  const g = new T.Group();
  const X = sku.palX, Z = sku.palZ, m = (mm, x, y, z) => box(g, mm[0], mm[1], mm[2], mm[3], x, y, z);
  m([X, 26, Z, MAT.pallet], 0, 137, 0);                                 // 面板
  for (const x of [-X / 2 + 80, 0, X / 2 - 80]) m([130, 60, Z, MAT.palletDark], x, 94, 0);
  for (const z of [-Z / 2 + 75, 0, Z / 2 - 75]) m([X, 28, 130, MAT.pallet], 0, 50, z);  // 底板
  m([X - 20, 12, 110, MAT.steelDark], 0, 147, 0);
  g.traverse(o => { if (o.isMesh) o.userData.part = 'load'; });
  return g;
}
function makeDivider(sku, thick, border) {
  const g = new T.Group();
  box(g, sku.palX - 16, thick, sku.palZ - 16, MAT.wood, 0, thick / 2, 0);
  if (border) {
    for (const s of [-1, 1]) {
      box(g, sku.palX - 10, thick + 5, 34, MAT.woodEdge, 0, thick / 2, s * (sku.palZ / 2 - 20));
      box(g, 34, thick + 5, sku.palZ - 10, MAT.woodEdge, s * (sku.palX / 2 - 20), thick / 2, 0);
    }
  }
  g.traverse(o => { if (o.isMesh) o.userData.part = 'load'; });
  return g;
}
function buildBottles(lg, sku) {
  const hb = sku.bottleH, bodyH = hb * 0.68, neckH = hb * 0.24, capH = hb * 0.08;
  const nx = sku.nx, nz = sku.nz, n = nx * nz, d = sku.dia;
  const mk = (geo, mat, y) => {
    const im = new T.InstancedMesh(geo, mat, n); const m4 = new T.Matrix4();
    let i = 0;
    for (let ix = 0; ix < nx; ix++) for (let iz = 0; iz < nz; iz++) {
      m4.makeTranslation((ix - (nx - 1) / 2) * d, y, (iz - (nz - 1) / 2) * d);
      im.setMatrixAt(i++, m4);
    }
    im.instanceMatrix.needsUpdate = true; im.userData.part = 'load'; lg.add(im); return im;
  };
  mk(GEO.body, MAT.glass, bodyH / 2);
  mk(GEO.neck, MAT.glass, bodyH + neckH / 2);
  mk(GEO.cap, MAT.cap, bodyH + neckH + capH / 2);
}
function makeStack(sku) {
  const g = new T.Group(); const layers = [], divs = [];
  const pal = makePallet(sku); g.add(pal);
  for (let k = 1; k <= sku.N; k++) {
    const lg = new T.Group(); buildBottles(lg, sku); lg.position.set(0, 150 + (k - 1) * sku.LH, 0);
    g.add(lg); layers.push(lg);
  }
  for (let k = 1; k < sku.N; k++) {
    const d = makeDivider(sku, 12, sku.border); d.position.set(0, 150 + k * sku.LH - 12, 0); g.add(d); divs.push(d);
  }
  const cover = makeDivider(sku, 22, false); cover.position.set(0, 150 + sku.N * sku.LH, 0); g.add(cover);
  return { grp: g, pal, layers, divs, cover, coverOn: true };
}

/* ---------- 9. 工序计划（单托盘循环） ---------- */
let plan = [], idx = 0, pt = 0, playing = true, speed = 1, B = null;
function buildPlan() {
  const N = SKU.N, p = [];
  p.push({ k: 'IN', dur: 3.2, lab: '垛盘进机' });
  p.push({ k: 'CLAMP', dur: 0.9, lab: '对中墙关闭' });
  p.push({ k: 'COVER', dur: 3.2, lab: '取顶盖' });
  for (let n = N; n >= 1; n--) {
    p.push({ k: 'LIFT', dur: 1.7, n, lab: n === N ? '升垛·层扫描' : '提升一层·层扫描' });
    p.push({ k: 'GRIP', dur: 0.9, n, lab: '夹板/隔板夹夹紧' });
    p.push({ k: 'PUSH', dur: 2.2, n, lab: '夹瓶车推送货层' });
    p.push({ k: 'OPEN', dur: 0.7, n, lab: '夹板松开' });
    if (n >= 2) p.push({ k: 'ROBOT', dur: 2.8, n, lab: '机械手取隔板' });
    p.push({ k: 'BACK', dur: 1.3, n, lab: '夹瓶车返回' });
  }
  p.push({ k: 'GATE', dur: 1.0, lab: '垛盘挡板打开' });
  p.push({ k: 'OUT', dur: 3.0, lab: '空垛盘输出' });
  return p;
}
const snap = () => JSON.parse(JSON.stringify(S));
function kf(p, stops) {
  if (p <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) if (p <= stops[i][0]) {
    const a = stops[i - 1], b = stops[i], u = (p - a[0]) / Math.max(1e-6, b[0] - a[0]);
    return a[1] + (b[1] - a[1]) * smooth(u);
  }
  return stops[stops.length - 1][1];
}
const magSlotY = () => 1448 + magPile.reduce((a, b) => a + b.thick, 0);
function clearMag() { magPile.forEach(o => R.gMagStack.remove(o.mesh)); magPile = []; }
function clearPile() { emptyPile.forEach(m => R.gEmptyPile.remove(m)); emptyPile = []; }

/* ---------- 10. 位姿函数 ---------- */
function mountCover(onRobot) {
  const c = stack && stack.cover; if (!c) return;
  if (onRobot) { if (c.parent !== R.gCups) { R.gCups.add(c); c.position.set(0, 0, 0); } }
  else if (c.parent !== stack.grp) { stack.grp.add(c); c.position.set(0, 150 + S.N * S.LH, 0); }
}
function mountDiv(onRobot, n) {
  const d = stack && stack.divs[n - 1]; if (!d) return;
  if (onRobot) { if (d.parent !== R.gCups) { R.gCups.add(d); d.position.set(0, 0, 0); } }
  else if (d.parent !== stack.grp) { stack.grp.add(d); d.position.set(0, 150 + n * S.LH - 12, 0); }
}
const ROB_REST = REST;
const ROB_RPICK = Math.hypot(LY.robPivot.x, LY.robPivot.z);                        // 回转轴 → 垛栈中心（伸缩臂在取隔板位伸到垛中心）
const ROB_RMAG = Math.hypot(LY.magX - LY.robPivot.x, LY.magZ - LY.robPivot.z);   // 回转轴 → 隔板仓中心
const KEY_ANG = [[0, LY.magAng], [0.28, LY.palAng], [0.74, LY.palAng], [0.985, LY.magAng], [1, LY.magAng]];
const KEY_REACH = [[0, ROB_RMAG], [0.28, ROB_RPICK], [0.74, ROB_RPICK], [0.985, ROB_RMAG], [1, ROB_RMAG]];
const KEY_CUP_PICK = (pickY, placeY) => [[0, ROB_REST], [0.28, ROB_REST], [0.42, pickY], [0.47, pickY], [0.60, ROB_REST], [0.74, ROB_REST], [0.885, placeY], [1, placeY]];

function applyPose(ph, p, b) {
  const N = SKU.N;
  switch (ph.k) {
    case 'IN': {
      const e = easeOut(p);
      S.palXpos = lerp(-4300, 0, e); S.quXpos = lerp(-6100, -4300, clamp(p * 1.05, 0, 1));
      S.pallet = false; S.wall = 0; S.gate = 0; S.carX = PARK; S.liftY = 550;
      S.oF = S.oB = S.oL = S.oR = 1; S.grip = 0; S.scanUp = 0; S.scanRet = 0;
      S.robAng = LY.magAng; S.robCup = ROB_REST; S.robReach = ROB_RMAG; S.robVac = 0; S.n = N;
      break;
    }
    case 'CLAMP': S.wall = smooth(p); break;
    case 'COVER': {
      const pickY = 550 + 150 + N * S.LH, placeY = b.magSlot;
      S.robAng = kf(p, KEY_ANG); S.robCup = kf(p, KEY_CUP_PICK(pickY, placeY)); S.robReach = kf(p, KEY_REACH);
      S.robVac = (p >= 0.43 && p < 0.925) ? 1 : 0;
      mountCover(p >= 0.48);
      break;
    }
    case 'LIFT': {
      const tgt = pushLift(SKU, ph.n), t1 = Math.max(b.liftY, tgt - 130);
      if (b.liftY < t1) S.liftY = p < 0.7 ? lerp(b.liftY, t1, smooth(p / 0.7)) : lerp(t1, tgt, (p - 0.7) / 0.3);
      else S.liftY = lerp(b.liftY, tgt, smooth(p));
      const contact = WORLD.scanRest - 150 - ph.n * S.LH;
      S.scanUp = clamp(S.liftY - contact, 0, WORLD.scanStroke); S.scanRet = 0;
      S.wall = 1; S.carX = PARK; S.robAng = LY.magAng; S.robReach = ROB_RMAG; S.robVac = 0; S.grip = 0;
      S.robCup = lerp(b.robCup, ROB_REST, smooth(Math.min(1, p * 2.6)));
      break;
    }
    case 'GRIP': {
      const c = 1 - smooth(p);
      S.oF = S.oB = S.oL = S.oR = c;
      S.grip = ph.n >= 2 ? smooth(p) : 0;
      S.scanRet = smooth(p); S.carX = 0;
      break;
    }
    case 'PUSH': {
      S.carX = lerp(0, PARK, easeInOut(p));
      S.oF = p > 0.8 ? smooth((p - 0.8) / 0.2) : 0; S.oB = S.oL = S.oR = 0;
      S.grip = ph.n >= 2 ? 1 : 0; S.scanRet = 1; S.scanUp = WORLD.scanStroke;
      if (stack && stack.layers[ph.n - 1]) stack.layers[ph.n - 1].position.x = S.carX;
      break;
    }
    case 'OPEN': {
      const o = smooth(p);
      S.oF = 1; S.oB = S.oL = S.oR = o; S.grip = ph.n >= 2 ? 1 - o : 0; S.carX = PARK; S.scanRet = 1;
      break;
    }
    case 'ROBOT': {
      const n = ph.n - 1, pickY = LY.tableY - 12, placeY = b.magSlot;
      S.robAng = kf(p, KEY_ANG); S.robCup = kf(p, KEY_CUP_PICK(pickY, placeY)); S.robReach = kf(p, KEY_REACH);
      S.robVac = (p >= 0.43 && p < 0.925) ? 1 : 0;
      mountDiv(p >= 0.48, n);
      break;
    }
    case 'BACK': {
      const tgt = ph.n >= 2 ? pushLift(SKU, ph.n - 1) : 550;
      S.carX = lerp(PARK, 0, smooth(p)); S.liftY = lerp(b.liftY, tgt, smooth(p));
      S.scanRet = 1 - smooth(p); S.scanUp = 0;
      S.oF = S.oB = S.oL = S.oR = 1; S.grip = 0; S.wall = 1;
      S.robAng = LY.magAng; S.robReach = ROB_RMAG; S.robCup = lerp(b.robCup, ROB_REST, smooth(Math.min(1, p * 2.6))); S.robVac = 0;
      break;
    }
    case 'GATE': {
      S.gate = smooth(p); S.carX = 0; S.liftY = 550; S.gate > 0 && (S.oF = S.oB = S.oL = S.oR = 1);
      S.wall = 1 - smooth(clamp((p - 0.55) / 0.45, 0, 1));
      break;
    }
    case 'OUT': {
      const slot = 160 + 180 * emptyPile.length;
      S.outX = lerp(0, LY.pilX, smooth(clamp(p / 0.62, 0, 1)));
      S.outY = lerp(550, slot, smooth(clamp((p - 0.62) / 0.38, 0, 1)));
      S.gate = 1; S.wall = 0; S.carX = 0; S.liftY = 550;
      break;
    }
  }
}
function settle(ph) {
  switch (ph.k) {
    case 'IN': S.pallet = true; S.palXpos = 0; S.quXpos = -4300; break;
    case 'COVER': {
      if (stack) {
        stack.coverOn = false; R.gMagStack.add(stack.cover); stack.cover.position.set(0, S.magSlot - 1448, 0);
        magPile.push({ mesh: stack.cover, thick: 22 }); if (magPile.length >= MAG_MAX) clearMag();
      }
      S.robVac = 0; break;
    }
    case 'PUSH': {
      if (stack) {
        const lg = stack.layers.splice(ph.n - 1, 1)[0];
        if (lg) { lg.position.x = 0; root.add(lg); lg.position.set(PARK, LY.tableY, 0); outLayers.push({ grp: lg, x: PARK }); }
      }
      S.n = ph.n - 1; S.carX = PARK; break;
    }
    case 'ROBOT': {
      const n = ph.n - 1;
      if (stack) {
        const d = stack.divs.splice(n - 1, 1)[0];
        if (d) { R.gMagStack.add(d); d.position.set(0, S.magSlot - 1448, 0); magPile.push({ mesh: d, thick: 12 }); }
      }
      S.robVac = 0; if (magPile.length >= MAG_MAX) clearMag(); break;
    }
    case 'OUT': {
      if (R.outPal) {
        const pal = R.outPal.grp, slot = 160 + 180 * emptyPile.length;
        root.remove(pal); R.gEmptyPile.add(pal); pal.position.set(0, slot, 0); emptyPile.push(pal); R.outPal = null;
        if (emptyPile.length >= MODE_MAXPILE) clearPile();
      }
      break;
    }
  }
}
function enterPhase(i) {
  idx = i; pt = 0;
  const ph = plan[i];
  S.magSlot = magSlotY();
  if (ph.k === 'OUT' && stack) {          // 把托盘从垛堆上摘下，交给输出动画
    const pal = stack.pal; root.add(pal); pal.position.set(0, 550, 0); root.remove(stack.grp); stack = null; R.outPal = { grp: pal };
    S.pallet = false; S.outX = 0; S.outY = 550;
  }
  B = snap();
}

/* ---------- 11. 场景写入 ---------- */
let NOW = 0;
function applyScene() {
  P.fork.group.position.y = S.liftY;
  const cwY = 3400 - (S.liftY - 550); P.cw.group.position.y = cwY;
  for (let i = 0; i < 2; i++) {
    const fb = S.liftY + 140, lf = Math.max(10, 4370 - fb);
    R.beltF[i].scale.y = lf; R.beltF[i].position.y = 4370 - lf / 2;
    const cb = cwY + 308, lc = Math.max(10, 4370 - cb);
    R.beltC[i].scale.y = lc; R.beltC[i].position.y = 4370 - lc / 2;
  }
  R.gCar.position.x = S.carX;
  R.plF.position.set(S.palX / 2 + 62 * S.oF, 2660, 0);
  R.plB.position.set(-S.palX / 2 - 62 * S.oB, 2660, 0);
  R.plL.position.set(0, 2660, S.palZ / 2 + 62 * S.oL);
  R.plR.position.set(0, 2660, -S.palZ / 2 - 62 * S.oR);
  R.gGrip.position.set(-S.palX / 2 - 10, LY.tableY - 12, 0);   // 隔板中心在推送高度下方 12 mm
  const dy = 11 + (1 - S.grip) * 46;                 // 夹紧时两胶垫内面正好贴住 12 mm 隔板上下表面（±6）
  for (let i = 0; i < 2; i++) {
    const jy = dy + 19;
    R.jawU[i].position.y = jy; R.jawD[i].position.y = -jy;
    const lu = Math.max(8, 160 - jy); R.gripRodU[i].scale.y = lu; R.gripRodU[i].position.y = 193 - lu / 2;
    const ld = Math.max(8, jy + 18); R.gripRodD[i].scale.y = ld; R.gripRodD[i].position.y = -15 - ld / 2;
  }
  for (const sz of [-1, 1]) R.gWall[sz].position.z = sz * (S.palZ / 2 + 10 + 130 * (1 - S.wall));
  R.gGate.rotation.z = -1.34 * S.gate;
  const plateY = WORLD.scanRest + S.scanUp + S.scanRet * 340;
  R.gScan.position.set(30, plateY, 0);
  const rl = Math.max(20, 3110 - (plateY + 40)); R.scanRod.scale.y = rl; R.scanRod.position.y = 40 + rl / 2;
  R.gArm.rotation.y = -S.robAng;
  R.gCups.rotation.y = S.robAng;                    // 吸盘架不随臂转：始终与瓶垛/隔板仓的隔板平行（不会抓歪）
  R.gCups.position.x = S.robReach || ROB_RMAG; R.gCups.position.y = S.robCup - LY.robPivot.y;
  const rodLen = Math.max(20, (LY.robPivot.y - 15) - (S.robCup + 50));
  for (const rd of R.robRod) { rd.scale.y = rodLen; rd.position.y = 15 - rodLen / 2; }
  if (stack) stack.grp.position.set(S.palXpos, S.liftY, 0);
  if (queue) queue.grp.position.set(S.quXpos, 550, 0);
  if (R.outPal) R.outPal.grp.position.set(S.outX, S.outY, 0);
  // 指示灯 / 真空
  R.cabLampG.emissiveIntensity = playing ? 1.25 + 0.45 * Math.sin(NOW * 0.006) : 0.12;
  R.cabLampA.emissiveIntensity = playing ? 0.2 : 0.9;
  R.cabLampR.emissiveIntensity = 0.15;
  R.scanLampOK = true;
}

/* ---------- 12. 复位 / 跳转 / 每帧推进 ---------- */
function resetAll(keepPiles) {
  if (stack) root.remove(stack.grp);
  if (queue) root.remove(queue.grp);
  stack = null; queue = null;
  outLayers.forEach(o => root.remove(o.grp)); outLayers = [];
  if (R.outPal) { root.remove(R.outPal.grp); R.outPal = null; }
  if (!keepPiles) { clearMag(); clearPile(); }
  plan = buildPlan(); buildStageBar();
  stack = makeStack(SKU); stack.grp.position.set(-4300, 550, 0); root.add(stack.grp);
  queue = makeStack(SKU); queue.grp.position.set(-6100, 550, 0); root.add(queue.grp);
  Object.assign(S, {
    n: SKU.N, liftY: 550, carX: PARK, palXpos: -4300, quXpos: -6100, wall: 0, oF: 1, oB: 1, oL: 1, oR: 1,
    grip: 0, gate: 0, scanUp: 0, scanRet: 0, robAng: LY.magAng, robCup: ROB_REST, robReach: ROB_RMAG, robVac: 0, outX: 0, outY: 550, pallet: false,
  });
  enterPhase(0);
}
function seekTo(i) {
  resetAll(false);
  for (let j = 0; j < i; j++) {
    const ph = plan[j];
    if (j > 0) enterPhase(j);
    applyPose(ph, 1, B); settle(ph);
  }
  enterPhase(i);
  applyPose(plan[i], 0, B);
  syncStageBar();
  scrollDetailDynamic();
}
function tick(dt) {
  if (playing) {
    pt += dt * speed;
    let guard = 0;
    while (pt >= plan[idx].dur && guard++ < 80) {
      const ph = plan[idx]; pt -= ph.dur;
      applyPose(ph, 1, B); settle(ph);
      if (idx + 1 < plan.length) enterPhase(idx + 1);
      else { resetAll(true); pt = 0; break; }
    }
  }
  applyPose(plan[idx], clamp(pt / plan[idx].dur, 0, 1), B);
  applyScene();
  // 出瓶台上的瓶层继续向输瓶带走
  if (playing) {
    for (let i = outLayers.length - 1; i >= 0; i--) {
      const o = outLayers[i]; o.x += 780 * dt * speed; o.grp.position.x = o.x;
      if (o.x > 4700) { root.remove(o.grp); outLayers.splice(i, 1); }
    }
  }
  for (const o of outLayers) o.grp.position.x = o.x;
}
