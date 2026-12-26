/* HMI 画面复刻：按 TIA Portal V19 Openness 导出的画面 XML 1:1 渲染（1280×800） */
(function () {
  const D = window.HMI_DATA; if (!D) { console.warn('HMI_DATA missing'); return; }
  const S = D.screens, ORDER = D.order, PICS = D.pics;
  const DEFAULT_SCREEN = '050_PRODUCTION_MACHINE_01_01';
  let lang = 'zh', cur = null, fillSku = false, hist = [];
  let hooks = { setSku: null, getSku: () => 1, getSkuData: () => null };
  let stage, vp, sel, langBtn, extraBtn, modal, hintDefault = '';

  const FAM = (f) => '"' + f + '","Microsoft YaHei","SimSun",Tahoma,Arial,sans-serif';
  function h(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function px(v) { return (Math.round(v * 100) / 100) + 'px'; }

  function fontCss(it) {
    const f = it.font || ['Tahoma', 16, 0, 0];
    let c = 'font-family:' + FAM(f[0]) + ';font-size:' + px(f[1]) + ';font-weight:' + (f[2] ? '700' : '400') + ';font-style:' + (f[3] ? 'italic' : 'normal') + ';line-height:1.15;';
    return c;
  }
  function alignCss(it) {
    const ha = { l: 'left', c: 'center', r: 'right' }[it.ha || 'l'];
    const va = { t: 'flex-start', m: 'center', b: 'flex-end' }[it.va || 'm'];
    return 'justify-content:' + (ha === 'left' ? 'flex-start' : ha === 'center' ? 'center' : 'flex-end') + ';align-items:' + va + ';text-align:' + ha + ';';
  }
  function borderCss(it) {
    if (!it.bw) return '';
    const bc = it.bc || '#000', bbc = it.bbc || '#fff', w = it.bw;
    if (it.edge === '3d') return 'border:' + w + 'px solid ' + bc + ';border-right-color:' + bbc + ';border-bottom-color:' + bbc + ';';
    return 'border:' + w + 'px solid ' + bc + ';';
  }
  function baseCss(it) {
    return 'position:absolute;left:' + px(it.x) + ';top:' + px(it.y) + ';width:' + px(it.w) + ';height:' + px(it.h != null ? it.h : 30) + ';box-sizing:border-box;';
  }
  function textOf(it) {
    const tx = it.tx || {};
    const v = tx[lang];                       // 严格按当前语言取：TIA 里中文为空的就显示空白
    if (v !== undefined) return v;
    return tx.zh || tx.en || tx.de || '';
  }
  function picUri(name) { return (name && PICS[name]) || ''; }
  const TEXT_FACE_PICS = { Grafikliste_1: 1, Buttoan_Manual_breit: 1, Button_Auto_breit: 1 };

  // -------- 模拟时钟（模板右上角 Vorlage_Uhr） --------
  function drawClock(el, it) {
    const S = 'http://www.w3.org/2000/svg';
    function mk(n, a) { const e = document.createElementNS(S, n); for (const k in a) e.setAttribute(k, a[k]); return e; }
    const svg = mk('svg', { viewBox: '0 0 100 100', width: '100%', height: '100%' });
    svg.appendChild(mk('circle', { cx: 50, cy: 50, r: 47, fill: it.dial || '#656775', stroke: it.bc || '#343644', 'stroke-width': 3 }));
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, r1 = 39, r2 = i % 3 === 0 ? 30 : 34;
      svg.appendChild(mk('line', { x1: 50 + r1 * Math.sin(a), y1: 50 - r1 * Math.cos(a), x2: 50 + r2 * Math.sin(a), y2: 50 - r2 * Math.cos(a), stroke: '#d6d7de', 'stroke-width': i % 3 === 0 ? 2.2 : 1.2 }));
    }
    const d = new Date(), hh = d.getHours() % 12 + d.getMinutes() / 60, mm = d.getMinutes() + d.getSeconds() / 60, ss = d.getSeconds();
    const hand = (ang, len, w, col) => mk('line', { x1: 50, y1: 50, x2: 50 + len * Math.sin(ang), y2: 50 - len * Math.cos(ang), stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' });
    svg.appendChild(hand(hh * Math.PI / 6, 25, 3.4, '#fff'));
    svg.appendChild(hand(mm * Math.PI / 30, 36, 2.4, '#fff'));
    svg.appendChild(hand(ss * Math.PI / 30, 38, 1, '#ff3b30'));
    svg.appendChild(mk('circle', { cx: 50, cy: 50, r: 3, fill: '#d6d7de' }));
    el.innerHTML = ''; el.appendChild(svg);
  }
  function refreshClocks() {
    if (!stage) return;
    stage.querySelectorAll('[data-clk]').forEach(el => {
      el._it = el._it || JSON.parse(el.dataset.clk); drawClock(el, el._it);
    });
  }
  setInterval(() => { if (modal && modal.classList.contains('show')) refreshClocks(); }, 15000);

  // -------- 模板底部类型文本条（SORT_SELECTION_1 符号IO域）：按当前 3D 瓶型显示类型信息 -------- */
  function sioText(it) {
    if (it.tl === 'SORT_SELECTION_1' && hooks.getSkuData) {
      const d = hooks.getSkuData();
      if (d && d.n) return '当前类型 ' + d.n + '：' + (d.bname || '') + '　层高 ' + d.LH + ' mm　约 ' + d.N + ' 层　每层 ' + d.perLayer + ' 瓶';
    }
    return '';
  }

  // -------- 单个元素渲染 --------
  function renderItem(it, frag) {
    const t = it.t;
    if (t === 'line') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', '1280'); svg.setAttribute('height', '800');
      svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;pointer-events:none;';
      const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ln.setAttribute('x1', it.x1); ln.setAttribute('y1', it.y1); ln.setAttribute('x2', it.x2); ln.setAttribute('y2', it.y2);
      ln.setAttribute('stroke', it.c || '#000'); ln.setAttribute('stroke-width', it.lw || 1);
      ln.setAttribute('stroke-linecap', 'round');
      svg.appendChild(ln); frag.appendChild(svg); return;
    }
    if (t === 'pl' || t === 'pg') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', '1280'); svg.setAttribute('height', '800');
      svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible;pointer-events:none;';
      const pts = (it.pts || []).map(p => p.join(',')).join(' ');
      const sh = document.createElementNS('http://www.w3.org/2000/svg', t === 'pg' ? 'polygon' : 'polyline');
      sh.setAttribute('points', pts);
      sh.setAttribute('fill', t === 'pg' ? (it.bg || '#00f') : (it.bg || 'none'));
      sh.setAttribute('stroke', it.bc || (t === 'pg' ? (it.bc || 'none') : '#000'));
      sh.setAttribute('stroke-width', it.bw || (t === 'pg' ? (it.bw || 0) : 1));
      svg.appendChild(sh); frag.appendChild(svg); return;
    }

    const d = document.createElement('div');
    let css = baseCss(it), inner = null, bgimg = '';

    if (t === 'tf') {
      css += 'display:flex;' + alignCss(it) + fontCss(it) + 'color:' + (it.fg || '#000') + ';white-space:pre-wrap;overflow:hidden;padding:2px 2px;';
      if (!it.tbg && it.bg) css += 'background:' + it.bg + ';';
      css += borderCss(it);
      if (it.rad) css += 'border-radius:' + px(it.rad) + ';';
      if (it.rot === 'Rotated270Degree') css += 'transform:rotate(-90deg);transform-origin:center center;';
      else if (it.rot === 'Rotated90Degree') css += 'transform:rotate(90deg);transform-origin:center center;';
      inner = document.createElement('span'); inner.style.cssText = 'display:block;width:100%;'; inner.textContent = textOf(it);
      d.dataset.ft = '1';
      if (it.rot) { inner.style.width = 'auto'; inner.style.whiteSpace = 'nowrap'; d.style.justifyContent = 'center'; }
    } else if (t === 'btn') {
      const mode = it.mode || 't';
      let picName = '';
      if (mode === 'g') picName = (it.pic && (it.pic.p || it.pic.off)) || '';
      else if (mode === 'gl') { const p = it.pic || {}; picName = p.off || p.on || ((p.p && !/^Grafikliste/.test(p.p)) ? p.p : '') || '__face'; }
      if (mode === 'g' && it.pic && it.pic.p && TEXT_FACE_PICS[it.pic.p]) picName = '';
      const asText = (mode === 't' || mode === 'tl') || (!picUri(picName) && (textOf(it) || '').trim() !== '');
      if (asText) {
        css += 'display:flex;' + alignCss(it) + fontCss(it) + 'color:' + (it.fg || '#000') + ';white-space:pre-wrap;overflow:hidden;padding:2px 3px;cursor:default;';
        if (!it.tbg && it.bg) css += 'background:' + it.bg + ';';
        css += borderCss(it);
        if (it.rad) css += 'border-radius:' + px(it.rad) + ';';
        inner = document.createElement('span'); inner.textContent = textOf(it);
        d.dataset.ft = '1';
      } else {
        // 图片按钮：真实图形或回退 SVG 按钮面
        css += 'display:flex;align-items:center;justify-content:center;overflow:hidden;';
        if (it.bg) css += 'background:' + it.bg + ';';
        if (it.bw) css += borderCss(it);
        if (picName === '__face') picName = 'Button_Funktion_on';
        const uri = picUri(picName);
        if (uri) { bgimg = 'background-image:url(' + uri + ');background-size:100% 100%;background-repeat:no-repeat;'; }
        else { css += borderCss(it); }
        css += 'border-radius:2px;';
      }
      // 可交互
      const evs = it.ev || [];
      const navEv = evs.find(e => e[0] === 'nav'), prevEv = evs.find(e => e[0] === 'prev'), langEv = evs.find(e => e[0] === 'lang');
      if (navEv || prevEv || langEv) {
        css += 'cursor:pointer;';
        d.classList.add('hmi-clickable');
        if (navEv) d.dataset.nav = navEv[2];
        if (prevEv) d.dataset.prev = '1';
        if (langEv && langEv[2] && langEv[2] !== '-1') d.dataset.lang = langEv[2];   // 007 画面里 Language=-1：原工程未指定语言，点了不切换
      }
    } else if (t === 'io') {
      css += 'display:flex;' + alignCss(it) + fontCss(it) + 'color:' + (it.fg || '#000') + ';overflow:hidden;padding:2px 3px;white-space:nowrap;';
      if (it.bg) css += 'background:' + it.bg + ';';
      css += borderCss(it);
      inner = document.createElement('span'); inner.textContent = it.val || '';
      d.dataset.ft = '1';
      d.dataset.io = '1'; d.dataset.y = it.y; d.dataset.x = it.x;
    } else if (t === 'sio') {
      css += 'display:flex;' + alignCss(it) + fontCss(it) + 'color:' + (it.fg || '#000') + ';overflow:hidden;padding:2px 3px;white-space:nowrap;';
      if (it.bg) css += 'background:' + it.bg + ';';
      css += borderCss(it);
      inner = document.createElement('span'); inner.textContent = sioText(it);
      d.dataset.ft = '1';
      if (it.tl === 'SORT_SELECTION_1') { inner.style.paddingRight = '6px'; d.dataset.sio = '1'; }
    } else if (t === 'clk') {
      css += 'overflow:hidden;';
      d.dataset.clk = JSON.stringify({ dial: it.dial, bc: it.bc });
    } else if (t === 'gv') {
      css += 'overflow:hidden;';
      if (it.bg) css += 'background:' + it.bg + ';';
      if (it.bw) css += borderCss(it);
      const uri = picUri(it.pic);
      if (uri) bgimg = 'background-image:url(' + uri + ');background-size:' + (it.fit ? 'contain' : '100% 100%') + ';background-repeat:no-repeat;background-position:center;';
    } else if (t === 'rect') {
      if (!it.tbg && it.bg) css += 'background:' + it.bg + ';';
      if (it.bw) css += borderCss(it);
      if (it.rad) css += 'border-radius:' + px(it.rad) + ';';
    } else if (t === 'cir') {
      css += 'border-radius:50%;background:' + (it.bg || '#c0c0c0') + ';';
      if (it.bw) css += 'border:' + it.bw + 'px solid ' + (it.bc || '#000') + ';';
    } else if (t === 'bar') {
      // 棒图：外框 + 由下往上的填充（TIA 编辑器看为静态示意，这里按 0..max 的 55% 显示）
      const pct = 55;
      css += 'background:' + (it.bg || '#fff') + ';border:2px solid #696969;border-right-color:#e3e3e3;border-bottom-color:#e3e3e3;overflow:hidden;';
      const fill = document.createElement('div');
      fill.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:' + pct + '%;background:' + (it.fg || '#0000ff') + ';';
      d.appendChild(fill);
    } else if (t === 'sym') {
      // WinCC 符号库对象（OCX），按 50×24 小符号占位
      css += 'border:1px solid #888;background:#d8d8d8;color:#444;display:flex;align-items:center;justify-content:center;font:10px Tahoma;overflow:hidden;';
      inner = document.createElement('span'); inner.textContent = '⌸';
    }
    d.style.cssText = css + bgimg;
    if (inner) d.appendChild(inner);
    frag.appendChild(d);
    if (t === 'clk') drawClock(d, it);
  }

  // -------- 文本自适应：字号超过文本框（原工程如“检点监控”48/54 号字塞进 200×40 框）就自动缩小到刚好放下 --------
  function fitOne(el) {
    const inner = el.firstElementChild;
    if (!inner || !inner.textContent) return;
    let fs = parseFloat(el.style.fontSize) || parseFloat(getComputedStyle(el).fontSize) || 16;
    let guard = 0;
    while (guard++ < 160 && fs > 8 &&
      (el.scrollHeight > el.clientHeight + 0.5 || el.scrollWidth > el.clientWidth + 0.5)) {
      fs -= 0.5; el.style.fontSize = fs + 'px';
    }
  }
  function fitTexts() {
    if (!stage) return;
    stage.querySelectorAll('[data-ft]').forEach(fitOne);
  }

  // -------- SKU 联动：类型选择画面点行切换 --------
  function skuRowY() {
    // 类型选择画面 12 个类型的数值格（x=382 左列类型1~8，x=1015 右列类型9~12）Top
    return { xl: 382, xr: 1015, left: [112, 185, 258, 331, 404, 477, 550, 623], right: [112, 185, 258, 331] };
  }

  function render() {
    const sc = S[cur]; if (!sc) return;
    const frag = document.createDocumentFragment();
    // 先画每屏共用的画面模板（标题蓝条/时钟/底部导航条/类型文本条），再画画面本体
    for (const it of (D.tpl || [])) renderItem(it, frag);
    for (const it of sc.it) renderItem(it, frag);
    stage.innerHTML = ''; stage.appendChild(frag);
    stage.style.width = px(sc.w || 1280); stage.style.height = px(sc.h || 800);
    refreshClocks();
    fitTexts();

    if (cur === '041_SORT_SELECTION_01' && hooks.setSku) {
      const ys = skuRowY();
      stage.querySelectorAll('[data-io]').forEach(el => {
        const y = +el.dataset.y, x = +el.dataset.x; let sku = 0;
        if (x === ys.xl) { const i = ys.left.indexOf(y); if (i >= 0) sku = i + 1; }
        else if (x === ys.xr) { const i = ys.right.indexOf(y); if (i >= 0) sku = 9 + i; }
        if (sku) {
          el.style.cursor = 'pointer'; el.title = '点击切换 3D 场景瓶型为类型 ' + sku;
          el.classList.add('hmi-sku-row'); el.dataset.sku = sku;
          el.addEventListener('click', () => { hooks.setSku(sku); render(); });
        }
      });
    }
    if (cur === '095_POSITION_HIGH_01') {
      extraBtn.style.display = '';
      if (fillSku) applyFill();
    } else extraBtn.style.display = 'none';
    if (cur === '001_START' || cur === '041_SORT_SELECTION_01') extraBtn.style.display = 'none';
    syncSel();
  }

  // 调整位置画面：按当前瓶型的 STEP7 DB 参数填入“目标”列（点“填入当前瓶型数据”后显示）
  //   目标列：x=884，行 Top → DB 字段（DB 中无 First_thick，该行保持 000000）
  function applyFill() {
    const dat = hooks.getSkuData && hooks.getSkuData(); if (!dat) return;
    const map = {
      '884,135': 'LH',        // 层高            ← DB Layerheight
      '884,167': 'corLayer',  // 层扫描高度修整  ← DB Cor_meas_layer
      '884,231': 'liftBot',   // 提升叉在底部位置 ← DB Lift_bottom
      '884,263': 'liftTop',   // 提升叉在顶部位置 ← DB Lift_top
      '884,295': 'carPal',    // 夹瓶车在井口位置 ← DB Carriage_above_pallet
      '884,327': 'carTab',    // 夹瓶车在平台位置 ← DB Carriage_above_table
      '884,519': 'zBas',      // 层数计算基础高度修整 ← DB Z_BAS_INIT
    };
    stage.querySelectorAll('[data-io]').forEach(el => {
      const k = map[el.dataset.x + ',' + el.dataset.y]; const span = el.firstChild;
      if (!k || !span) return;
      const v = dat[k];
      if (v != null && v !== '') span.textContent = String(v).padStart(6, '0');
    });
  }

  function show(name, fromHist) {
    if (!S[name]) return;
    if (!fromHist && cur && name !== cur) { hist.push(cur); if (hist.length > 40) hist.shift(); }
    if (name !== cur) cur = name;
    render();
  }
  function goPrev() { if (!hist.length) return; cur = hist.pop(); render(); }
  function syncSel() { if (sel) sel.value = cur; }

  // -------- 事件委托 --------
  function onStageClick(e) {
    const d = e.target.closest('.hmi-clickable'); if (!d) return;
    if (d.dataset.lang) { setLang(d.dataset.lang === 'zh-CN' ? 'zh' : d.dataset.lang === 'en-GB' ? 'en' : d.dataset.lang === 'de-DE' ? 'de' : lang); return; }
    if (d.dataset.nav) { show(d.dataset.nav); return; }
    if (d.dataset.prev) { goPrev(); return; }
  }
  function setLang(l) { lang = l; langBtn.textContent = l === 'zh' ? 'EN' : '中'; render(); }

  // -------- 缩放适配 --------
  function fit() {
    if (!vp) return;
    const k = vp.clientWidth / 1280;
    stage.style.transform = 'scale(' + k + ')';
  }

  function buildDom() {
    modal = document.getElementById('hmiModal'); if (!modal) return false;
    stage = document.getElementById('hmiStage'); vp = document.getElementById('hmiViewport');
    sel = document.getElementById('hmiSel'); langBtn = document.getElementById('hmiLang'); extraBtn = document.getElementById('hmiExtra');
    if (!stage) return false;
    // 画面下拉
    sel.innerHTML = '';
    D.meta.forEach(m => {
      const o = document.createElement('option'); o.value = m.n; o.textContent = m.n + (m.t ? '  ·  ' + m.t : '');
      sel.appendChild(o);
    });
    sel.addEventListener('change', () => show(sel.value));
    langBtn.addEventListener('click', () => setLang(lang === 'zh' ? 'en' : 'zh'));
    extraBtn.addEventListener('click', () => { fillSku = !fillSku; extraBtn.classList.toggle('on', fillSku); extraBtn.textContent = fillSku ? '还原为 TIA 默认显示' : '填入当前瓶型数据'; render(); });
    stage.addEventListener('click', onStageClick);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(vp); else addEventListener('resize', fit);
    return true;
  }

  function open() {
    if (!modal) { if (!buildDom()) return; }
    modal.classList.add('show'); fillSku = false; extraBtn.classList.remove('on'); extraBtn.textContent = '填入当前瓶型数据';
    if (!cur) cur = DEFAULT_SCREEN;
    render(); requestAnimationFrame(fit); fit();
  }
  function close() { if (modal) modal.classList.remove('show'); }

  function init() {
    if (!buildDom()) return;
    document.getElementById('closeHmi').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.getElementById('hmiBtn').addEventListener('click', open);
    addEventListener('resize', fit);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.DEPAL_HMI = {
    open, close, show, setLang,
    attach(h) { hooks = Object.assign(hooks, h || {}); },
    get current() { return cur; }, get lang() { return lang; },
    screens: ORDER,
  };
})();
