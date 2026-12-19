import { spawn } from 'node:child_process';
import { appendFileSync, closeSync, mkdirSync, openSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { setTimeout } from 'node:timers/promises';

const project = fileURLToPath(new URL('../', import.meta.url));
const base = 'http://127.0.0.1:4175';
const output = join(project, 'output');
mkdirSync(output, { recursive: true });
const log = join(output, `local-start-${Date.now()}-${process.pid}.log`);

async function ready() {
  try {
    const response = await fetch(`${base}/api/auth/session`, { signal: AbortSignal.timeout(6000) });
    return response.ok && Boolean((await response.json()).service);
  } catch { return false; }
}

try {
  if (!await ready()) {
    const descriptor = openSync(log, 'a');
    try {
      const server = spawn(process.execPath, [join(project, 'node_modules/wrangler/bin/wrangler.js'), 'dev', '--ip', '127.0.0.1', '--port', '4175'], { cwd: project, detached: true, windowsHide: true, stdio: ['ignore', descriptor, descriptor] });
      await new Promise((resolve, reject) => { server.once('spawn', resolve); server.once('error', reject); });
      server.unref();
    } finally { closeSync(descriptor); }
    let running = false;
    const deadline = Date.now() + 90000;
    while (Date.now() < deadline) {
      if (await ready()) { running = true; break; }
      await setTimeout(750);
    }
    if (!running) throw new Error('Local service could not start. See the server output above.');
  }
  if (process.argv.includes('--check')) {
    const page = await fetch(`${base}/dashboard.html`, { signal: AbortSignal.timeout(5000) });
    if (!page.ok || !(await page.text()).includes('仰望星空')) throw new Error('Dashboard check failed.');
    console.log('Local service and dashboard: OK');
  } else {
    const browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', `${base}/dashboard.html`], { detached: true, windowsHide: true, stdio: 'ignore' });
    await new Promise((resolve, reject) => { browser.once('spawn', resolve); browser.once('error', reject); });
    browser.unref();
  }
} catch (error) {
  appendFileSync(log, `\n${error.stack || error}\n`);
  console.error(`Could not open the learning site. Log: ${log}`);
  if (!process.argv.includes('--check')) spawn('notepad.exe', [log], { detached: true, stdio: 'ignore' }).unref();
  process.exitCode = 1;
}
