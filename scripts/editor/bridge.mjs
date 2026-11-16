// Runs a script in the editor webview through the debug MCP bridge. Usage: node bridge.mjs '<js that may return>'
const script = process.argv[2] ?? 'return location.hash';
const port = process.env.EDITOR_BRIDGE_PORT ?? '11000';
const ws = new WebSocket(`ws://127.0.0.1:${port}`);
const id = String(Date.now());
const timer = setTimeout(() => { console.error('timeout'); process.exit(2); }, 20000);
ws.addEventListener('open', () => ws.send(JSON.stringify({ id, command: 'execute_js', args: { script } })));
ws.addEventListener('message', (ev) => {
  let msg;
  try { msg = JSON.parse(ev.data); } catch { return; }
  if (msg.id !== id) return;
  clearTimeout(timer);
  console.log(JSON.stringify(msg.success === false ? { error: msg.error } : msg.data));
  ws.close();
  process.exit(msg.success === false ? 1 : 0);
});
ws.addEventListener('error', () => { console.error('bridge not reachable on port ' + port); process.exit(3); });
