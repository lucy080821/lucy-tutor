// Tiến độ khóa nói theo tài khoản (mount /api/learn-progress). Client gửi cả bản trên máy, nhận lại bản đã gộp.
const express = require('express');
const prisma = require('../lib/prisma');
const { mergeProgress } = require('../utils/learnProgress');

const router = express.Router();

// shortcut: 2 máy gửi đúng cùng lúc thì bản sau đè bản trước; máy kia gửi lại cả bản ở lần mở trang sau nên không mất
router.post('/', async (req, res) => {
  const userId = typeof req.body?.userId === 'string' ? req.body.userId : '';
  if (!userId) return res.status(400).json({ error: 'Thiếu userId' });
  try {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, learnProgress: { select: { data: true } } } });
    if (!user) return res.status(404).json({ error: 'Không tìm thấy tài khoản' });
    const data = mergeProgress(user.learnProgress?.data, req.body);
    // Mở trang mà không có gì mới thì khỏi ghi
    if (JSON.stringify(mergeProgress(user.learnProgress?.data)) !== JSON.stringify(data)) {
      await prisma.learnProgress.upsert({ where: { userId }, create: { userId, data }, update: { data } });
    }
    res.json(data);
  } catch (error) {
    console.error('[learn-progress]', error?.message || error);
    res.status(500).json({ error: 'Chưa lưu được tiến độ' });
  }
});

module.exports = router;
