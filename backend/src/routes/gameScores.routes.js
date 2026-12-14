// Bảng xếp hạng game Qilin Run — mount /api/game-scores. Công khai, không bắt đăng nhập:
//  - Đã đăng nhập (STUDENT/TEACHER/NOTES, KHÔNG cần vào lớp): tên lấy từ tài khoản, có dấu ✓ (verified)
//  - Khách: tên tự đặt, định danh bằng mã ngẫu nhiên trong trình duyệt (chỉ lưu sha256)
// Chống gian lận cơ bản (điểm tính ở client nên không thể tuyệt đối): server cấp "vé" lúc bắt đầu lượt chơi (HMAC, dùng 1 lần);
// điểm gửi lên phải khớp thời gian đã trôi qua kể từ lúc cấp vé và không vượt trần tối đa của game; giới hạn lượt theo IP.
// API công khai KHÔNG trả userId. Bảng GameScore được lib/gameScoreGuard.js tự tạo lúc khởi động (deploy không chạy db push).
const express = require('express');
const crypto = require('crypto');
const prisma = require('../lib/prisma');

const router = express.Router();
const SECRET = process.env.GAME_SCORE_SECRET || process.env.ADMIN_TOKEN_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 45 * 60 * 1000;
const MIN_PLAY_SEC = 30;      // 10 cổng kiến thức không thể xong nhanh hơn
const MAX_SCORE = 9000;       // 10 cổng × 500 + chữ cái + từ + mực + giọt, có dư
const SCORE_PER_SEC = 100;    // trần điểm theo thời gian chơi
const CHARS = new Set(['qilin', 'fox', 'unicorn', 'griffin', 'phoenix']);
const LEVELS = new Set(['easy', 'medium', 'hard', 'sgk']);

const BAD_WORDS = /\b(fuck|fucking|shit|bitch|asshole|dick|pussy|slut|whore|nigg\w*|cunt|porn|sex|kill yourself|kys)\b/i;
const BAD_VI = /(^|[^a-zà-ỹ])(đm|dm|đmm|vcl|vkl|cc|clgt|lồn|loz|cặc|cak|địt|đụ má|đéo|đần độn|óc chó|mẹ mày|con chó)([^a-zà-ỹ]|$)/i;
const CONTACT = /(https?:\/\/|www\.|\S+@\S+\.\S+|\.com\b|\.vn\b|zalo|facebook|\bfb\b|tiktok|instagram|telegram|discord|\+?\d[\d\s.-]{6,}\d)/i;
const tidy = (s) => String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();
function cleanName(raw) {
  const n = tidy(raw).slice(0, 14).trim();
  if (n.length < 2 || BAD_WORDS.test(n) || BAD_VI.test(n.toLowerCase()) || CONTACT.test(n)) return null;
  return n;
}

// Giờ VN: tuần bắt đầu thứ Hai. weekKey = ngày (YYYY-MM-DD) của thứ Hai tuần đó.
function weekKeyNow(ts = Date.now()) {
  const vn = new Date(ts + 7 * 3600 * 1000);
  const dow = (vn.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate() - dow)).toISOString().slice(0, 10);
}

const sign = (payload) => crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
function makeToken() {
  const payload = `${Date.now()}.${crypto.randomBytes(8).toString('hex')}`;
  return `${payload}.${sign(payload)}`;
}
const usedTokens = new Map(); // token → hết hạn
function takeToken(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return null;
  const payload = `${parts[0]}.${parts[1]}`;
  const a = Buffer.from(sign(payload)), b = Buffer.from(parts[2]);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const issued = Number(parts[0]);
  const now = Date.now();
  if (!issued || now - issued > TOKEN_TTL_MS || now < issued) return null;
  for (const [t, exp] of usedTokens) if (exp < now) usedTokens.delete(t);
  if (usedTokens.has(token)) return null;
  usedTokens.set(token, issued + TOKEN_TTL_MS);
  return { elapsedSec: (now - issued) / 1000 };
}

function clientIp(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xf || req.socket.remoteAddress || 'unknown';
}
const hits = new Map();
function limited(ip, kind, max, windowMs) {
  const k = kind + ip, now = Date.now(), arr = (hits.get(k) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) { hits.set(k, arr); return true; }
  arr.push(now); hits.set(k, arr);
  if (hits.size > 5000) for (const [kk, v] of hits) if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(kk);
  return false;
}

// Danh tính người chơi: tài khoản hợp lệ (không phải ADMIN) hoặc khách theo mã trình duyệt
async function identify({ userId, guestId, name }) {
  if (userId) {
    const u = await prisma.user.findUnique({ where: { id: String(userId) }, select: { id: true, name: true, role: true } }).catch(() => null);
    if (u && u.role !== 'ADMIN') {
      const words = tidy(u.name).split(' ').filter(Boolean);
      const shown = cleanName(words.slice(-2).join(' ')) || cleanName(words[words.length - 1]) || 'Người chơi';
      return { key: 'u:' + u.id, name: shown, verified: true };
    }
  }
  const gid = String(guestId || '');
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(gid)) return null;
  return { key: 'g:' + crypto.createHash('sha256').update(gid).digest('hex').slice(0, 32), name: cleanName(name) || 'Khách', verified: false };
}

router.post('/start', (req, res) => {
  if (limited(clientIp(req), 'start', 40, 10 * 60 * 1000)) return res.status(429).json({ error: 'Thử lại sau ít phút.' });
  res.json({ token: makeToken() });
});

router.post('/submit', async (req, res) => {
  try {
    const b = req.body || {};
    if (b.website) return res.status(400).json({ error: 'Yêu cầu không hợp lệ.' });
    if (limited(clientIp(req), 'submit', 30, 10 * 60 * 1000)) return res.status(429).json({ error: 'Thử lại sau ít phút.' });
    const score = Math.floor(Number(b.score)), correct = Math.floor(Number(b.correct));
    if (!Number.isFinite(score) || score < 0 || score > MAX_SCORE || !(correct >= 0 && correct <= 10)) return res.status(400).json({ error: 'Điểm không hợp lệ.' });
    const t = takeToken(b.token);
    if (!t) return res.status(400).json({ error: 'Lượt chơi không hợp lệ hoặc đã hết hạn.' });
    if (score > 0 && (t.elapsedSec < MIN_PLAY_SEC || score > 300 + t.elapsedSec * SCORE_PER_SEC)) return res.status(400).json({ error: 'Điểm không khớp thời gian chơi.' });
    const who = await identify(b);
    if (!who) return res.status(400).json({ error: 'Thiếu thông tin người chơi.' });
    const charId = CHARS.has(b.charId) ? b.charId : 'qilin', level = LEVELS.has(b.level) ? b.level : 'easy';
    const wk = weekKeyNow();
    if (score > 0) {
      await prisma.$executeRawUnsafe(
        `INSERT INTO "GameScore" ("playerKey","name","verified","charId","level","score","correct","won","weekKey") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        who.key, who.name, who.verified, charId, level, score, correct, !!b.won, wk);
    }
    const [wr, ar] = await Promise.all([rankOf(who.key, wk), rankOf(who.key, null)]);
    boardCache.clear();
    res.json({ ok: true, name: who.name, verified: who.verified, week: wr, all: ar });
  } catch (e) {
    console.error('[game-scores] submit lỗi:', e.message);
    res.status(500).json({ error: 'Không lưu được điểm lúc này.' });
  }
});

// Điểm tốt nhất của mỗi người trong kỳ → hạng = số người có điểm cao hơn + 1
async function rankOf(key, wk) {
  const where = wk ? `WHERE "weekKey" = $2` : '';
  const args = wk ? [key, wk] : [key];
  const mine = await prisma.$queryRawUnsafe(`SELECT MAX("score")::int AS s FROM "GameScore" WHERE "playerKey" = $1 ${wk ? 'AND "weekKey" = $2' : ''}`, ...args);
  const s = mine?.[0]?.s;
  if (s == null) return null;
  const cnt = await prisma.$queryRawUnsafe(
    `SELECT COUNT(*)::int AS c FROM (SELECT "playerKey" FROM "GameScore" ${where} GROUP BY "playerKey" HAVING MAX("score") > ${wk ? '$1' : '$1'}) t`,
    ...(wk ? [s, wk] : [s]));
  return { rank: (cnt?.[0]?.c || 0) + 1, score: s };
}

const boardCache = new Map(); // period → { at, rows }
router.get('/', async (req, res) => {
  try {
    const period = req.query.period === 'all' ? 'all' : 'week';
    const wk = weekKeyNow();
    let c = boardCache.get(period);
    if (!c || Date.now() - c.at > 20000) {
      const rows = await prisma.$queryRawUnsafe(
        `SELECT * FROM (SELECT DISTINCT ON ("playerKey") "name","verified","charId","level","score","correct","won"
           FROM "GameScore" ${period === 'week' ? 'WHERE "weekKey" = $1' : ''}
           ORDER BY "playerKey", "score" DESC, "createdAt" ASC) t ORDER BY "score" DESC LIMIT 20`,
        ...(period === 'week' ? [wk] : []));
      c = { at: Date.now(), rows };
      boardCache.set(period, c);
    }
    let me = null;
    const who = req.query.userId || req.query.guestId ? await identify({ userId: req.query.userId, guestId: req.query.guestId, name: '' }) : null;
    if (who) me = await rankOf(who.key, period === 'week' ? wk : null);
    res.set('Cache-Control', 'no-store');
    res.json({ period, weekKey: wk, rows: c.rows.map((r, i) => ({ rank: i + 1, name: r.name, verified: r.verified, charId: r.charId, level: r.level, score: r.score, correct: r.correct })), me });
  } catch (e) {
    console.error('[game-scores] bảng xếp hạng lỗi:', e.message);
    res.json({ period: 'week', rows: [], me: null, error: true });
  }
});

module.exports = router;
