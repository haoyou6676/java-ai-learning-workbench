import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtemp, mkdir, rm, rmdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { createTutorServer, retrievedSources, runDeepTutorTurn, validateInput } from './tutor-server.mjs';

const input = { sessionId: randomUUID(), requestId: randomUUID(), message: '开始诊断', goal: '理解 Java 循环', background: '会变量', minutes: 20 };
assert.equal(validateInput(input).goal, input.goal);
assert.equal(validateInput({...input, goal: '学'.repeat(2000), background: '基'.repeat(4000)}).goal.length, 2000);
for (const invalid of [{ ...input, minutes: 0 }, { ...input, message: '' }, { ...input, requestId: '../secret' }, { ...input, background: 8 }, {...input, goal: '学'.repeat(2001)}, {...input, background: '基'.repeat(4001)}]) {
  assert.throws(() => validateInput(invalid), error => error.status === 400);
}
assert.deepEqual(retrievedSources({ type: 'content', content: '[资料](https://made-up.example)' }), []);
assert.deepEqual(retrievedSources({ type: 'sources', metadata: { sources: [{ title: '不安全', url: 'javascript:alert(1)' }] } }), []);
assert.deepEqual(retrievedSources({ type: 'tool_result', metadata: { tool: 'web_search', status: 'failed', arguments: { url: 'https://unretrieved.example/' } } }), []);

const ranked = retrievedSources({ type: 'sources', metadata: { sources: [{ url: 'https://www.bing.com/aclick?u=ad' }, { url: 'https://unreferenced.example/' }, { url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm' }] } }, '参考 https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm');
assert.equal(ranked.length, 2);
assert.equal(new URL(ranked[0].url).hostname, 'www.itl.nist.gov');

// Protocol fixture only: live DeepTutor/model connectivity is checked separately.
let calls = 0, lastCommand, mode = 'complete', lastCancel;
const NativeWebSocket = globalThis.WebSocket;
class ProtocolSocket extends EventTarget {
  readyState = 0;
  constructor() { super(); queueMicrotask(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); }); }
  send(value) {
    const command = JSON.parse(value);
    if (command.type !== 'start_turn') { lastCancel = command; return; }
    calls++; lastCommand = command;
    queueMicrotask(() => {
      if (mode === 'busy') {
        mode = 'complete';
        this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify({ type: 'protocol_error', error_code: 'start_turn_rejected', message: 'Session already has an active or recovering turn', retryable: true }) }));
        return;
      }
      if (mode !== 'complete') {
        this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify({ type: 'content', content: '不能当作完整答复', session_id: 'upstream-test', turn_id: 'turn-test' }) }));
        if (mode === 'fail') this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify({ type: 'error' }) }));
        return;
      }
      for (const event of [
        { type: 'content', content: '先说说', session_id: 'upstream-test', turn_id: 'turn-test' },
        { type: 'content', content: '中间过程绝不能显示', metadata: { answer_visible: false } },
        { type: 'result', metadata: { completed: true, response: '先说说你的想法。' } },
        { type: 'sources', metadata: { sources: [{ title: 'Java 官方资料', url: 'https://dev.java/learn/' }] } },
        { type: 'done', session_id: 'upstream-test', metadata: { status: 'completed' } }
      ]) this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(event) }));
    });
  }
  close() { this.readyState = 3; this.dispatchEvent(new Event('close')); }
}
globalThis.WebSocket = ProtocolSocket;
const backend = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('X-Weiguang-Tool-Policy', 'retrieval-only-v1');
  assert.equal(req.headers.cookie, 'dt_token=test-only');
  res.end(JSON.stringify(req.url === '/api/auth/status' ? { enabled: true, authenticated: true, role: 'user', is_admin: false, preset: 'custom', user_id: 'test-user' } : { options: [{ model: 'test-model', is_active_default: true }] }));
});
await new Promise(resolve => backend.listen(0, '127.0.0.1', resolve));
const folder = await mkdtemp(path.join(tmpdir(), 'weiguang-tutor-check-'));
const dataFile = path.join(folder, 'learning.sqlite');
const authFile = path.join(folder, 'gateway-auth.json');
await writeFile(authFile, JSON.stringify({ role: 'user', preset: 'custom', userId: 'test-user', authCookie: 'dt_token=test-only' }));
const grantFolder = path.join(folder, 'system', 'grants');
const grantFile = path.join(grantFolder, 'test-user.json');
await mkdir(grantFolder, { recursive: true });
const grants = { version: 2, user_id: 'test-user', enabled_tools: ['web_search', 'web_fetch'], exec_enabled: false, learning_policy: null, mcp_tools: [], cli_apps: [], skills: [], partners: [], knowledge_bases: [] };
await writeFile(grantFile, JSON.stringify(grants));
let server;
try {
  const result = await runDeepTutorTurn('http://127.0.0.1:18001', { type: 'start_turn', protocol_version: '2.0' }, undefined, 'dt_token=test-only');
  assert.equal(result.reply, '先说说你的想法。');
  assert.equal(result.sources.length, 1);
  mode = 'wait';
  const controller = new AbortController();
  const cancelled = runDeepTutorTurn('http://127.0.0.1:18001', { type: 'start_turn', protocol_version: '2.0' }, controller.signal, 'dt_token=test-only');
  setTimeout(() => controller.abort(), 10);
  await assert.rejects(cancelled, error => error.status === 499 && error.partial.reply === '');
  assert.equal(lastCancel.protocol_version, '2.0');
  assert.equal(lastCancel.type, 'cancel_turn');
  assert.ok(lastCancel.command_id);
  mode = 'busy';
  const recoveredBusy = await runDeepTutorTurn('http://127.0.0.1:18001', { type: 'start_turn', protocol_version: '2.0', client_submission_id: 'same-id' }, undefined, 'dt_token=test-only');
  assert.equal(recoveredBusy.reply, result.reply, 'An upstream title-generation tail must not discard the next message.');
  assert.equal(lastCommand.client_submission_id, 'same-id');
  server = await createTutorServer({ dataFile, authFile, upstream: 'http://127.0.0.1:' + backend.address().port });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  const status = await fetch(base + '/api/tutor/status');
  const cookie = status.headers.get('set-cookie').split(';')[0];
  assert.equal((await status.json()).modelConfigured, true);
  const post = data => fetch(base + '/api/tutor/chat', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(data) });
  const response = await post(input);
  const reply = await response.json();
  assert.equal(response.status, 200, JSON.stringify(reply));
  assert.equal(reply.reply, '先说说你的想法。');
  assert.equal(lastCommand.protocol_version, '2.0');
  assert.match(lastCommand.content, /理解 Java 循环/);
  const count = calls;
  const repeat = await post(input);
  assert.equal((await repeat.json()).sessionId, reply.sessionId);
  assert.equal(calls, count, 'A successful retry must not generate a second model turn.');
  assert.equal(reply.sessionId, input.sessionId, 'A client-generated ID must survive first-turn cancellation and retries.');
  mode = 'fail';
  const failedInput = { ...input, requestId: randomUUID(), message: '我来试着回答' };
  const failed = await post(failedInput);
  assert.equal(failed.status, 502);
  assert.equal((await failed.json()).attemptStatus, 'failed');
  const afterFailure = calls;
  assert.equal((await post(failedInput)).status, 409);
  assert.equal(calls, afterFailure, 'A failed request ID must preserve its original attempt.');
  mode = 'complete';
  const history = await fetch(base + '/api/tutor/sessions/' + reply.sessionId, { headers: { Cookie: cookie } });
  const savedHistory = await history.json();
  assert.equal(savedHistory.messages.length, 3);
  assert.equal(savedHistory.messages[2].status, 'failed');
  assert.equal(savedHistory.messages[2].requestId, failedInput.requestId);
  assert.ok(!savedHistory.messages.some(message => message.content.includes('不能当作完整答复')));
  const stranger = await fetch(base + '/api/tutor/sessions/' + reply.sessionId);
  assert.equal(stranger.status, 404, 'Another browser must not read this session.');
  const crossSite = await fetch(base + '/api/tutor/chat', { method: 'POST', headers: { Origin: 'https://other.example', 'Content-Type': 'application/json' }, body: JSON.stringify(input) });
  assert.equal(crossSite.status, 403);
  assert.equal((await fetch(base + '/.ai-data/learning.sqlite')).status, 404);
  const foreignHostStatus = await new Promise((resolve, reject) => {
    http.get(base + '/ai.html', { headers: { Host: 'other.example' } }, response => { response.resume(); resolve(response.statusCode); }).on('error', reject);
  });
  assert.equal(foreignHostStatus, 403);
  await new Promise(resolve => server.close(resolve)); server = null;
  server = await createTutorServer({ dataFile, authFile, upstream: 'http://127.0.0.1:' + backend.address().port });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const recovered = await fetch('http://127.0.0.1:' + server.address().port + '/api/tutor/sessions/' + reply.sessionId, { headers: { Cookie: cookie } });
  assert.equal((await recovered.json()).messages[1].content, reply.reply, 'Learning history must survive a restart.');
  await writeFile(grantFile, JSON.stringify({ ...grants, exec_enabled: true }));
  const unsafe = await fetch('http://127.0.0.1:' + server.address().port + '/api/tutor/status');
  assert.equal((await unsafe.json()).available, false, 'An execution-enabled upstream account must fail closed.');
  console.log('通过：协议适配、中文输入、来源边界、幂等重试、记录恢复、会话隔离和跨站请求保护。');
} finally {
  globalThis.WebSocket = NativeWebSocket;
  if (server) await new Promise(resolve => server.close(resolve));
  await new Promise(resolve => backend.close(resolve));
  for (const suffix of ['', '-shm', '-wal']) await rm(dataFile + suffix, { force: true });
  await rm(authFile, { force: true });
  await rm(grantFile, { force: true });
  await rmdir(grantFolder); await rmdir(path.dirname(grantFolder));
  await rmdir(folder);
}
