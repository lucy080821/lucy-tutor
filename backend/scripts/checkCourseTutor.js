// Tự kiểm /api/course-tutor với AI giả và DB giả: node scripts/checkCourseTutor.js
const assert = require('assert');
const express = require('express');
process.env.TUTOR_PER_USER = '3';
let sent, answer = { reply: 'Bạn dò chữ students nhé.', mood: 'hoc-tap' };
const stub = (path, exports) => { const id = require.resolve(path); require.cache[id] = { id, filename: id, loaded: true, exports }; };
const users = { hv: { role: 'STUDENT', learnProgress: { data: { courses: { 'ielts-reading': 1, 'giao-tiep-hoc-sinh': 1 } } } }, notes: { role: 'NOTES', learnProgress: null } };
stub('../src/lib/prisma', { user: { findUnique: async ({ where }) => users[where.id] ?? null } });
stub('../src/lib/speakingAi', { askJson: async (_g, messages, _t, accept) => { sent = messages; if (!answer || !accept(answer, 0)) throw new Error('AI giả hỏng'); return answer; } });
const app = express().use(express.json()).use(require('../src/routes/courseTutor.routes'));
const srv = app.listen(0, async () => {
  const ask = async (body) => { const r = await fetch(`http://localhost:${srv.address().port}/`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ userId: 'hv', course: 'ielts-reading', screen: 'BAI DOC', messages: [{ role: 'user', content: 'Câu 2 sao sai?' }], ...body }) }); return [r.status, await r.json()]; };
  const say = (content) => ({ messages: [{ role: 'user', content }] });
  assert.deepEqual(await ask(), [200, answer]);
  assert.match(sent[0].content, /IELTS Reading/);
  assert.match(sent[1].content, /BAI DOC/);
  assert.equal((await ask({ course: 'ielts-writing' }))[0], 403); // khóa chưa đăng ký
  assert.equal((await ask({ course: 'constructor' }))[0], 400);
  assert.equal((await ask({ userId: 'la' }))[0], 401);
  assert.equal((await ask({ userId: 'notes' }))[0], 401);
  assert.equal((await ask(say('a'.repeat(501))))[0], 400);
  assert.equal((await ask({ messages: [] }))[0], 400);
  assert.equal((await ask({ course: 'giao-tiep-hoc-sinh', ...say('zalo mình 0901234567') }))[0], 400);
  answer = null;
  assert.equal((await ask())[0], 502); // lỗi AI được hoàn lượt
  answer = { reply: 'Ok', mood: 'tuc-gian' };
  assert.equal((await ask())[1].mood, 'binh-thuong');
  assert.equal((await ask())[0], 200);
  assert.equal((await ask())[0], 429);
  console.log('OK'); srv.close(); process.exit();
});
