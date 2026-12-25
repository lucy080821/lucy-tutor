// Tự kiểm lib/transcribe: node scripts/checkTranscribe.js (không gọi Groq thật)
const assert = require('assert');
const { transcribe, transcribeTwice } = require('../src/lib/transcribe');
const fake = (...dead) => ({ audio: { transcriptions: { create: async ({ model }) => { if (dead.includes(model)) throw Object.assign(new Error('Rate limit'), { status: 429 }); return { text: model }; } } } });
const A = 'whisper-large-v3', B = 'whisper-large-v3-turbo';
const texts = async (g) => (await transcribeTwice(g, {})).map((r) => r.text);
(async () => {
  assert.equal((await transcribe(fake(), {})).text, A);
  assert.equal((await transcribe(fake(A), {})).text, B);
  await assert.rejects(transcribe(fake(A, B), {}), { status: 429 });
  assert.deepEqual(await texts(fake()), [A, B]);
  assert.deepEqual(await texts(fake(A)), [B, B]);
  assert.deepEqual(await texts(fake(B)), [A, A]);
  await assert.rejects(texts(fake(A, B)), { status: 429 });
  console.log('OK');
})();
