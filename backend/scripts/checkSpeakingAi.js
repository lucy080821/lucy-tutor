// Tự kiểm lib/speakingAi với máy chủ Claude giả: node scripts/checkSpeakingAi.js
const assert = require('assert');
const http = require('http');
let mode = 'ok', body, groqCalls = 0;
const srv = http.createServer((q, s) => {
  let d = ''; q.on('data', (c) => { d += c; }).on('end', () => {
    body = JSON.parse(d);
    s.writeHead(mode === 'down' ? 529 : 200, { 'content-type': 'application/json' });
    s.end(JSON.stringify(mode === 'down' ? { type: 'error', error: { type: 'overloaded_error', message: 'busy' } }
      : { id: 'm', type: 'message', role: 'assistant', model: body.model, stop_reason: mode === 'refusal' ? 'refusal' : 'end_turn', usage: { input_tokens: 1, output_tokens: 1 },
        content: [{ type: 'thinking', thinking: '', signature: 'x' }, { type: 'text', text: mode === 'bad' ? 'sorry' : '```json\n{"from":"claude"}\n```' }] }));
  });
});
srv.listen(0, async () => {
  process.env.ANTHROPIC_API_KEY = 'test';
  process.env.ANTHROPIC_BASE_URL = `http://localhost:${srv.address().port}`;
  const { askJson } = require('../src/lib/speakingAi');
  const groq = { chat: { completions: { create: async () => { groqCalls++; return { choices: [{ message: { content: '{"from":"groq"}' } }] }; } } } };
  const ask = async (accept = () => true) => (await askJson(groq, [{ role: 'system', content: 'S' }, { role: 'assistant', content: 'Hi' }, { role: 'user', content: 'Yo' }], 0.6, accept)).from;
  assert.equal(await ask(), 'claude');
  assert.equal(groqCalls, 0);
  assert.equal(body.system, 'S');
  assert.deepEqual(body.messages.map((m) => m.role), ['user', 'assistant', 'user']);
  assert(!('temperature' in body));
  for (mode of ['down', 'refusal', 'bad']) assert.equal(await ask(), 'groq', mode);
  mode = 'ok';
  assert.equal(await ask((p) => p.from === 'groq'), 'groq');
  console.log('OK'); srv.close(); process.exit();
});
