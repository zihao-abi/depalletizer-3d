// 简单的 CDP 截图工具：node shot.mjs <out.png> [jsExpr] [waitMs] [width] [height]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'G:/WorkBuddy/2026-12-23-18-25-39/depalletizer3d';
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const FILE = 'file:///G:/WorkBuddy/2026-12-23-18-25-39/depalletizer3d/' + encodeURIComponent('AS1H卸瓶垛机3D_V1.html');
const out = process.argv[2] || 'shot.png';
const expr = process.argv[3] || '';
const waitMs = parseInt(process.argv[4] || '3500', 10);
const W = parseInt(process.argv[5] || '1600', 10), H = parseInt(process.argv[6] || '1000', 10);
const port = 9333 + Math.floor(Math.random() * 50);
const ud = path.join(ROOT, '.edge_cdp_' + port);

const edge = spawn(EDGE, [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--enable-unsafe-swiftshader',
  '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${ud}`,
  `--window-size=${W},${H}`, 'about:blank'
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json`);
      const arr = await r.json();
      const page = arr.find(x => x.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch (e) { }
    await sleep(300);
  }
  throw new Error('no devtools');
}

const wsUrl = await getWs();
const ws = new WebSocket(wsUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const logs = [];
ws.addEventListener('message', ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') logs.push('EXC ' + JSON.stringify(m.params.exceptionDetails).slice(0, 1400));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') logs.push('ERR ' + JSON.stringify(m.params.args.map(a => a.value || a.description)).slice(0, 1400));
});
const send = (method, params = {}) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });

await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send('Page.enable'); await send('Runtime.enable');
await send('Page.navigate', { url: FILE });
await sleep(waitMs);
if (expr) {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result && r.result.exceptionDetails) logs.push('EVAL ' + JSON.stringify(r.result.exceptionDetails).slice(0, 1400));
  if (r.result && r.result.result && r.result.result.value !== undefined) console.log('VAL', typeof r.result.result.value === 'string' ? r.result.result.value : JSON.stringify(r.result.result.value));
  await sleep(1200);
}
const s = await send('Page.captureScreenshot', { format: 'png' });
fs.mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
fs.writeFileSync(path.join(ROOT, out), Buffer.from(s.result.data, 'base64'));
console.log('saved', out, logs.length ? logs.slice(0, 6) : 'no-errors');
ws.close(); edge.kill();
try { fs.rmSync(ud, { recursive: true, force: true }); } catch (e) { }
process.exit(0);
