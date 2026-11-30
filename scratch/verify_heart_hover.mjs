import { spawn } from 'node:child_process';
import fs from 'node:fs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CHROME_PROFILE = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\ad2be38b-1d3b-46ef-8efb-f5619c15519a\\scratch\\chrome_heart_profile';
const CDP_PORT = 9277;
const PORT = 3098;

fs.mkdirSync(CHROME_PROFILE, { recursive: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  console.log('1. Starting server on port', PORT);
  const server = spawn('npx', ['next', 'start', '-p', String(PORT)], {
    cwd: 'e:\\Jay\\NO FOUND',
    shell: true,
    stdio: 'ignore',
  });

  // Wait for server
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}`);
      if (res.ok) {
        console.log('Server online');
        break;
      }
    } catch {}
    await sleep(250);
  }

  console.log('2. Launching Chrome headless');
  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${CHROME_PROFILE}`,
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  await sleep(1500);

  const targetsRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json`);
  const targets = await targetsRes.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];

  const ws = new globalThis.WebSocket(pageTarget.webSocketDebuggerUrl);
  let id = 1;
  const pending = new Map();

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg.result);
      pending.delete(msg.id);
    }
  };

  await new Promise((resolve) => (ws.onopen = resolve));

  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const callId = id++;
      pending.set(callId, resolve);
      ws.send(JSON.stringify({ id: callId, method, params }));
    });

  await send('Page.enable');
  await send('DOM.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  console.log('3. Navigating to page');
  await send('Page.navigate', { url: `http://127.0.0.1:${PORT}` });
  await sleep(1000);

  // Find Enter button coordinates
  const res = await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent && b.textContent.includes('Enter') && !b.textContent.toLowerCase().includes('without audio'));
      if (!btn) return null;
      const rect = btn.getBoundingClientRect();
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
    })()`,
    returnByValue: true,
  });

  const coords = res.result?.value;
  console.log('Button coordinates:', coords);

  if (coords) {
    // Hover mouse over the Enter button to trigger enterHover
    await send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: coords.x,
      y: coords.y,
    });
    // Wait for hover state and heart spring animation
    await sleep(400);

    // Also dispatch mouseEnter event directly to ensure React event fired
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btn = [...document.querySelectorAll('button')].find(b => b.textContent && b.textContent.includes('Enter') && !b.textContent.toLowerCase().includes('without audio'));
        if (btn) {
          btn.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
        }
      })()`,
    });

    await sleep(400);

    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 95 });
    fs.writeFileSync(
      'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\ad2be38b-1d3b-46ef-8efb-f5619c15519a\\intro_heart_eyes.jpg',
      Buffer.from(shot.data, 'base64')
    );
    console.log('Saved intro_heart_eyes.jpg');
  }

  ws.close();
  chrome.kill();
  server.kill();
  console.log('Verification finished');
}

main().catch(console.error);
