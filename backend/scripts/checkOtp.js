// Kiểm tra đăng nhập bằng mã email với database THỬ (không gửi thư thật). Từ chối chạy nếu DATABASE_URL không phải máy này.
//   DATABASE_URL=postgresql://...@localhost/... node scripts/checkOtp.js
const assert = require('node:assert/strict');
if (!/@(localhost|127\.0\.0\.1)[:/]/.test(process.env.DATABASE_URL || '')) throw new Error('Chỉ chạy với database trên localhost');

const mailer = require('../src/lib/mailer');
let last; let fail = false;
mailer.mailReady = () => true;
mailer.sendMail = async (m) => { if (fail) throw new Error('smtp'); last = m; };
const express = require('express');
const prisma = require('../src/lib/prisma');

(async () => {
  const server = express().use(express.json()).use(require('../src/routes/otp.routes')).listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  let ip = 0;
  const post = async (path, body) => {
    const r = await fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.0.0.${++ip}` }, body: JSON.stringify(body) });
    return { status: r.status, ...(await r.json()) };
  };
  const tag = Date.now();
  const mail = (n) => `otp-${n}-${tag}@example.com`;
  const skipWait = (email) => prisma.loginCode.update({ where: { email }, data: { sentAt: new Date(0) } });
  const codeOf = () => last.text.match(/\d{6}/)[0];
  const wrong = (c) => (c === '000000' ? '111111' : '000000');

  // Đăng ký mới: hỏi tên, tên xong thì vào, mã không dùng lại được
  const a = mail('a');
  assert.equal((await post('/request', { email: ` ${a.toUpperCase()} ` })).ok, true);
  assert.equal(last.to, a);
  let code = codeOf();
  assert.equal((await post('/request', { email: a })).status, 429, 'phải chờ 1 phút');
  assert.equal((await post('/verify', { email: a, code: wrong(code) })).status, 400);
  assert.equal((await post('/verify', { email: a, code })).needName, true);
  const made = await post('/verify', { email: a, code: `${code.slice(0, 3)} ${code.slice(3)}`, name: 'Lan' });
  assert.deepEqual([made.role, made.isNew, made.name], ['STUDENT', true, 'Lan']);
  assert.equal((await post('/verify', { email: a, code })).status, 400, 'mã dùng 1 lần');

  // Vào lại: cùng tài khoản, không hỏi tên; 2 yêu cầu cùng lúc chỉ 1 được
  await skipWait(a); await post('/request', { email: a }); code = codeOf();
  const both = await Promise.all([post('/verify', { email: a, code }), post('/verify', { email: a, code })]);
  assert.deepEqual(both.map((r) => r.status).sort(), [200, 400]);
  assert.equal(both.find((r) => r.status === 200).id, made.id);

  // Sai 5 lần là khoá mã, kể cả gửi song song; mã hết hạn
  const b = mail('b');
  await post('/request', { email: b }); code = codeOf();
  await Promise.all(Array.from({ length: 8 }, () => post('/verify', { email: b, code: wrong(code) })));
  assert.equal((await post('/verify', { email: b, code, name: 'Bao' })).status, 400, 'khoá sau 5 lần sai');
  await skipWait(b); await post('/request', { email: b }); code = codeOf();
  await prisma.loginCode.update({ where: { email: b }, data: { expiresAt: new Date(Date.now() - 1) } });
  assert.equal((await post('/verify', { email: b, code, name: 'Bao' })).status, 400, 'hết hạn');

  // Giới hạn 10 thư/ngày
  await prisma.loginCode.update({ where: { email: b }, data: { sends: 10, sentAt: new Date(0) } });
  assert.equal((await post('/request', { email: b })).status, 429);

  // Quản trị / Ghi chú / giáo viên không vào được bằng đường này
  for (const role of ['ADMIN', 'NOTES', 'TEACHER']) {
    const email = mail(role.toLowerCase());
    await prisma.user.create({ data: { email, name: role, role } });
    assert.equal((await post('/request', { email })).ok, true, 'bước 1 không lộ loại tài khoản');
    assert.equal((await post('/verify', { email, code: codeOf() })).status, 403);
  }

  // Lỗi gửi thư: báo lỗi, thử lại được ngay
  const c = mail('c');
  fail = true; assert.equal((await post('/request', { email: c })).status, 502);
  fail = false; assert.equal((await post('/request', { email: c })).ok, true);
  assert.equal((await post('/request', { email: 'khong-phai-email' })).status, 400);

  await prisma.loginCode.deleteMany({ where: { email: { contains: `-${tag}@` } } });
  await prisma.user.deleteMany({ where: { email: { contains: `-${tag}@` } } });
  await prisma.$disconnect(); server.close();
  console.log('OK');
})().catch((e) => { console.error(e); process.exit(1); });
