// Tạo bảng GameScore (bảng xếp hạng Qilin Run) lúc khởi động — deploy không chạy `prisma db push`.
// Idempotent, chỉ CREATE ... IF NOT EXISTS; khớp model GameScore trong schema.prisma.
const prisma = require('./prisma');

async function ensureGameScoreTable() {
  try {
    await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "GameScore" (
      "id" SERIAL PRIMARY KEY,
      "playerKey" TEXT NOT NULL,
      "name" TEXT NOT NULL,
      "verified" BOOLEAN NOT NULL DEFAULT false,
      "charId" TEXT NOT NULL DEFAULT 'qilin',
      "level" TEXT NOT NULL DEFAULT 'easy',
      "score" INTEGER NOT NULL,
      "correct" INTEGER NOT NULL DEFAULT 0,
      "won" BOOLEAN NOT NULL DEFAULT false,
      "weekKey" TEXT NOT NULL,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`);
    await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "GameScore_weekKey_score_idx" ON "GameScore" ("weekKey", "score" DESC)`);
    await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "GameScore_playerKey_idx" ON "GameScore" ("playerKey")`);
    await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "GameScore_score_idx" ON "GameScore" ("score" DESC)`);
    console.log('[game-scores] bảng GameScore sẵn sàng');
  } catch (e) {
    console.error('[game-scores] không tạo được bảng (không chặn server):', e.message || e);
  }
}
module.exports = { ensureGameScoreTable };
