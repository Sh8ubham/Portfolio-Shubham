import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

let server, reply, seen;
const sse = (parts, last = 'data: [DONE]\n\n') => async (res) => {
  res.writeHead(200, { 'content-type': 'text/event-stream' });
  const all = Buffer.from(parts.map((delta) => `data: ${JSON.stringify({ choices: [{ index: 0, delta: typeof delta === 'string' ? { content: delta } : delta }] })}\n\n`).join('') + last);
  for (let i = 0; i < all.length; i += 37) { res.write(all.subarray(i, i + 37)); await new Promise((r) => setImmediate(r)); } // Cuts events and letters in half.
  res.end();
};
const refuse = (status, code) => (res) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify({ success: false, errors: [{ code }] })); };
const keys = (id, token) => { process.env.CLOUDFLARE_ACCOUNT_ID = id; process.env.CLOUDFLARE_API_TOKEN = token; };

before(async () => {
  server = http.createServer(async (req, res) => { let b = ''; for await (const c of req) b += c; seen = { url: req.url, headers: req.headers, body: JSON.parse(b) }; reply(res); });
  await new Promise((r) => server.listen(0, r));
  process.env.CLOUDFLARE_API_URL = 'http://localhost:' + server.address().port; keys(' acc ', 'tok\n');
});
after(() => { server.closeAllConnections(); server.close(); });

const { POST, readMessages } = await import('../api/chat.js');
let n = 0;
const call = (body, headers = {}) => POST(new Request('https://site.test/api/chat', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body),
  headers: { host: 'site.test', origin: 'https://site.test', 'x-real-ip': 'ip' + n++, ...headers } }));
const hi = { messages: [{ role: 'user', content: 'What is Second Look?' }] };

test('streams the reply and sends the documented request', async () => {
  reply = sse([{ role: 'assistant', content: '' }, 'Second ', 'Look checks tests – ', 'हाँ.']);
  const r = await call(hi);
  assert.equal(r.status, 200); assert.equal(await r.text(), 'Second Look checks tests – हाँ.');
  assert.equal(seen.url, '/accounts/acc/ai/v1/chat/completions'); assert.equal(seen.headers.authorization, 'Bearer tok');
  assert.equal(seen.body.model, '@cf/google/gemma-4-26b-a4b-it'); assert.equal(seen.body.stream, true); assert.equal(seen.body.chat_template_kwargs.enable_thinking, false);
  assert.equal(seen.body.messages[0].role, 'system'); assert.match(seen.body.messages[0].content, /activation/i); assert.deepEqual(seen.body.messages.slice(1), hi.messages);
});
test('reasoning never reaches the visitor', async () => {
  reply = sse([{ reasoning_content: 'secret' }, { reasoning: 'secret' }, 'Hello.']);
  assert.equal(await (await call(hi)).text(), 'Hello.');
});
const builtIn = async () => assert.deepEqual(await (await call(hi)).json(), { ai: false });
test('used-up limit, busy, bad token, empty reply or error event all fall back', async () => {
  for (const r of [refuse(429, 3036), refuse(429, 3040), refuse(401, 10000), refuse(500, 1), sse([]), sse([{ reasoning_content: 'x' }]), sse([], 'data: {"error":{"message":"x"}}\n\n')]) { reply = r; await builtIn(); }
});
test('a silent service falls back in about 9 seconds', async () => {
  reply = () => {}; const t = Date.now(); await builtIn(); assert.ok(Date.now() - t < 11000);
});
test('no keys: falls back without calling anyone', async () => {
  seen = null; keys('', ''); await builtIn(); assert.equal(seen, null); keys('acc', 'tok');
});
test('other sites are refused', async () => {
  assert.equal((await call(hi, { origin: 'https://evil.test' })).status, 403);
  assert.equal((await call(hi, { origin: 'null' })).status, 403);
});
test('bad input is refused', async () => {
  for (const b of ['{', {}, { messages: [] }, { messages: [{ role: 'system', content: 'x' }] }, { messages: [{ role: 'user', content: 5 }] }, { messages: [{ role: 'user', content: 'a' }, { role: 'user', content: 'b' }] }]) assert.equal((await call(b)).status, 400);
  assert.equal((await call('x'.repeat(20001))).status, 413);
});
test('long questions and long histories are trimmed', () => {
  const many = Array.from({ length: 31 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: 'y'.repeat(900) }));
  const m = readMessages({ messages: many }); assert.ok(m.length <= 9); assert.equal(m[0].role, 'user'); assert.equal(m[0].content.length, 500);
});
test('one visitor is limited to 10 a minute', async () => {
  reply = sse(['ok']); const got = [];
  for (let i = 0; i < 12; i++) got.push((await call(hi, { 'x-real-ip': 'same' })).status);
  assert.deepEqual(got.slice(9), [200, 429, 429]);
});
