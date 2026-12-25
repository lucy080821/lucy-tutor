// Học viên đăng nhập / đăng ký bằng mã 6 số gửi về email (mount /api/auth/otp). Không có mật khẩu.
// Bước 1 /request luôn trả lời giống nhau dù email đã có tài khoản hay chưa; mọi thông tin về tài khoản chỉ lộ ra
// ở bước 2 /verify, sau khi người dùng chứng minh được mình đọc được hộp thư.
const crypto = require('crypto');
const express = require('express');
const prisma = require('../lib/prisma');
const mailer = require('../lib/mailer');

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MINUTE = 60_000;
const CODE_TTL = 10 * MINUTE;
const MAX_ATTEMPTS = 5; // lần nhập / mã
const MAX_SENDS = 10; // thư / email / 24 giờ — cùng MAX_ATTEMPTS giới hạn việc đoán mò mã
const MAX_PER_IP = 20; // thư / IP / 15 phút (cả lớp có thể chung 1 mạng)

const hashCode = (email, code) => crypto.createHash('sha256').update(`${email}:${code}`).digest('hex');
const cleanEmail = (v) => String(v || '').trim().toLowerCase().slice(0, 160);

const hits = new Map(); // ip -> [thời điểm]
function ipLimited(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 15 * MINUTE);
  if (recent.length >= MAX_PER_IP) return true;
  hits.set(ip, [...recent, now]);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 15 * MINUTE)) hits.delete(k);
  return false;
}

router.post('/request', async (req, res) => {
  try {
    const email = cleanEmail(req.body?.email);
    if (req.body?.website) return res.status(400).json({ error: 'Yêu cầu không hợp lệ' }); // ô bẫy bot
    if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Email không hợp lệ' });
    if (!mailer.mailReady()) return res.status(503).json({ error: 'Hệ thống gửi mã chưa sẵn sàng. Vui lòng thử lại sau hoặc gọi 0869.603.164.' });
    if (ipLimited(req)) return res.status(429).json({ error: 'Mạng này lấy mã quá nhiều lần. Vui lòng thử lại sau 15 phút.' });

    const now = Date.now();
    const old = await prisma.loginCode.findUnique({ where: { email } });
    if (old && now - old.sentAt.getTime() < MINUTE) return res.status(429).json({ error: 'Mã vừa được gửi. Vui lòng đợi 1 phút rồi lấy mã mới.' });
    const sameDay = old && now - old.windowAt.getTime() < 24 * 60 * MINUTE;
    if (sameDay && old.sends >= MAX_SENDS) return res.status(429).json({ error: 'Email này đã lấy mã quá nhiều lần hôm nay. Vui lòng thử lại vào ngày mai.' });

    const code = String(crypto.randomInt(1_000_000)).padStart(6, '0');
    const data = {
      codeHash: hashCode(email, code), expiresAt: new Date(now + CODE_TTL), attempts: 0, sentAt: new Date(now),
      sends: sameDay ? old.sends + 1 : 1, windowAt: sameDay ? old.windowAt : new Date(now),
    };
    await prisma.loginCode.upsert({ where: { email }, create: { email, ...data }, update: data });
    try {
      await mailer.sendMail({
        to: email,
        subject: `${code} là mã đăng nhập Lucy Tutor`,
        text: `Mã đăng nhập Lucy Tutor của bạn: ${code}\n\nMã dùng được trong 10 phút. Đừng gửi mã này cho bất kỳ ai.\nNếu bạn không yêu cầu, hãy bỏ qua thư này.`,
        html: `<div style="font-family:Calibri,Arial,sans-serif;color:#1f2d3d;font-size:16px;line-height:1.6"><p>Mã đăng nhập Lucy Tutor của bạn:</p><p style="font-size:34px;font-weight:bold;letter-spacing:8px;color:#1E3A8A;margin:16px 0">${code}</p><p>Mã dùng được trong 10 phút. Đừng gửi mã này cho bất kỳ ai.</p><p style="color:#5b6b82">Nếu bạn không yêu cầu, hãy bỏ qua thư này.</p></div>`,
      });
    } catch (err) {
      console.error('[otp] gửi thư', err.code || '', err.message);
      // Cho thử lại ngay, không phải chờ 1 phút
      await prisma.loginCode.update({ where: { email }, data: { sentAt: new Date(0), expiresAt: new Date(0) } });
      return res.status(502).json({ error: 'Chưa gửi được mã. Bạn kiểm tra lại email rồi thử lại nhé.' });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('[otp] request', err);
    res.status(500).json({ error: 'Lỗi máy chủ, vui lòng thử lại' });
  }
});

router.post('/verify', async (req, res) => {
  try {
    const email = cleanEmail(req.body?.email);
    const codeHash = hashCode(email, String(req.body?.code || '').replace(/\D/g, ''));
    const name = String(req.body?.name || '').trim().slice(0, 80);

    // Trừ lượt trước khi so mã, trong 1 lệnh UPDATE → gửi song song nhiều yêu cầu cũng không vượt được số lượt
    const usable = await prisma.loginCode.updateMany({
      where: { email, expiresAt: { gt: new Date() }, attempts: { lt: MAX_ATTEMPTS } }, data: { attempts: { increment: 1 } },
    });
    if (!usable.count) return res.status(400).json({ error: 'Mã đã hết hạn hoặc nhập sai quá nhiều lần. Bạn lấy mã mới nhé.' });
    if (!await prisma.loginCode.count({ where: { email, codeHash } })) return res.status(400).json({ error: 'Mã chưa đúng. Bạn kiểm tra lại nhé.' });

    const existing = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } } });
    if (existing && existing.role !== 'STUDENT') {
      return res.status(403).json({
        error: existing.role === 'NOTES'
          ? 'Email này đang là tài khoản Ghi chú, đăng nhập tại lucytutor.online/notes. Để học, bạn dùng email khác nhé.'
          : 'Email này không dùng được ở đây. Bạn dùng email khác nhé.',
      });
    }
    if (!existing && name.length < 2) return res.json({ needName: true }); // mã vẫn còn dùng được để gửi lại kèm tên

    // Mã chỉ dùng 1 lần: chỉ yêu cầu nào vô hiệu được mã mới được vào
    const used = await prisma.loginCode.updateMany({ where: { email, codeHash, expiresAt: { gt: new Date() } }, data: { expiresAt: new Date(0) } });
    if (!used.count) return res.status(400).json({ error: 'Mã đã được dùng. Bạn lấy mã mới nhé.' });
    const user = existing || await prisma.user.create({ data: { name, email, role: 'STUDENT' } });
    res.json({ id: user.id, name: user.name, role: user.role, isNew: !existing });
  } catch (err) {
    console.error('[otp] verify', err);
    res.status(500).json({ error: 'Lỗi máy chủ, vui lòng thử lại' });
  }
});

module.exports = router;
