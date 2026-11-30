import { spawn } from 'node:child_process';

async function test() {
  const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless',
    '--remote-debugging-port=9266',
    'about:blank',
  ]);
  await new Promise(r => setTimeout(r, 1200));
  const res = await fetch('http://127.0.0.1:9266/json');
  const targets = await res.json();
  const ws = new globalThis.WebSocket(targets[0].webSocketDebuggerUrl);
  let id = 1;
  const pending = new Map();
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) pending.get(msg.id)(msg.result);
  };
  await new Promise(r => ws.onopen = r);
  const send = (method, params = {}) => new Promise(r => {
    const cid = id++;
    pending.set(cid, r);
    ws.send(JSON.stringify({ id: cid, method, params }));
  });
  await send('Page.enable');
  await send('Page.navigate', { url: 'http://127.0.0.1:3098' });
  await new Promise(r => setTimeout(r, 1200));
  
  // Trigger hover
  await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent && b.textContent.includes('Enter') && !b.textContent.toLowerCase().includes('without audio'));
      btn.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    })()`
  });
  await new Promise(r => setTimeout(r, 300));

  const domRes = await send('Runtime.evaluate', {
    expression: `(() => {
      return [...document.querySelectorAll('path')].map(p => ({
        d: p.getAttribute('d')?.slice(0, 30),
        fill: p.getAttribute('fill'),
        parent: p.parentElement.tagName,
        transform: p.parentElement.getAttribute('transform'),
        parentStyle: p.parentElement.getAttribute('style')
      }));
    })()`,
    returnByValue: true
  });
  console.log('Paths:', JSON.stringify(domRes.result.value, null, 2));

  ws.close();
  chrome.kill();
}
test().catch(console.error);
