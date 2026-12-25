const express = require('express');
const bcrypt = require('bcryptjs');
const prisma = require('../lib/prisma');
const router = express.Router();
const { computeAccessStatus } = require('../utils/freeTrial');
const { compressAvatarDataUrl } = require('../utils/avatarCompress');
const { CLEAR_TEMP_PASSWORD } = require('../utils/tempPassword');

// Học viên đăng nhập bằng mã email (otp.routes.js); tài khoản Ghi chú: notesAuth.routes.js; quản trị: admin.routes.js
const BCRYPT_ROUNDS = 10;

// Change password — verifies the current password before setting a new (hashed) one.
router.put('/change-password', async (req, res) => {
  try {
    const { userId, currentPassword, newPassword } = req.body;
    if (!userId || !currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Thiếu thông tin' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'Mật khẩu mới phải có ít nhất 6 ký tự' });
    }

    const user = await prisma.user.findUnique({ where: { id: userId }, select: { password: true } });
    if (!user || !user.password) return res.status(404).json({ error: 'Không tìm thấy tài khoản' });

    const matches = await bcrypt.compare(currentPassword, user.password);
    if (!matches) return res.status(401).json({ error: 'Mật khẩu hiện tại không đúng' });
    if (newPassword === currentPassword) {
      return res.status(400).json({ error: 'Mật khẩu mới phải khác mật khẩu hiện tại' });
    }

    // Tự đặt mật khẩu mới -> mật khẩu tạm (nếu có) hết hiệu lực, xoá bản rõ người cấp đang xem được
    await prisma.user.update({
      where: { id: userId },
      data: { password: await bcrypt.hash(newPassword, BCRYPT_ROUNDS), ...CLEAR_TEMP_PASSWORD }
    });
    res.json({ message: 'Đổi mật khẩu thành công' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update Avatar
router.put('/avatar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // Base64 string; null/rỗng = xoá avatar. Luôn nén lại phía server (xem utils/avatarCompress.js)
    const avatar = req.body.avatar ? await compressAvatarDataUrl(req.body.avatar) : null;
    const user = await prisma.user.update({
      where: { id },
      data: { avatar }
    });
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Submit placement test score
router.post('/placement', async (req, res) => {
  try {
    const { userId, score } = req.body;
    const level = score > 80 ? 'Target 9+' : score > 50 ? 'Target 7+' : 'Lost Roots';
    const user = await prisma.user.update({
      where: { id: userId },
      data: { currentLevel: level },
    });
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const USER_SELECT = {
  id: true, name: true, email: true, role: true, avatar: true,
  totalXP: true, streakCount: true, targetScore: true, phone: true, currentLevel: true,
  accessExpiresAt: true, mustChangePassword: true,
  managerTeacher: { select: { id: true, name: true, email: true, phone: true } },
  classroomsJoined: {
    select: { id: true, name: true, joinCode: true, scheduleDays: true, startTime: true, endTime: true, feePerLesson: true, enabledFeatures: true }
  },
  assignedExams: {
    select: { id: true, title: true, totalQuestions: true, duration: true, maxAttempts: true, deadline: true, notes: true, examType: true }
  },
  notebooks: {
    select: { id: true, topic: true, mistakeCount: true, updatedAt: true }
  }
};

// Route to get the current user
router.get('/me', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }
    const user = await prisma.user.findUnique({ where: { id: userId }, select: USER_SELECT });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ ...user, ...computeAccessStatus(user) });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Route to update user settings
router.put('/me', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'userId is required' });
    
    const { targetScore, phone } = req.body;
    
    const user = await prisma.user.update({
      where: { id: userId },
      data: { 
        ...(targetScore && { targetScore: parseFloat(targetScore) }),
        ...(phone !== undefined && { phone })
      }
    });
    
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
