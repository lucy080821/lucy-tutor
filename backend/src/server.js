const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

const path = require('path');

// Middleware
app.use(cors());
app.use(express.json({ limit: '100mb' }));
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Basic Route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Lucy Tutor API' });
});

// Import routes
const authRoutes = require('./routes/auth.routes');
const questionRoutes = require('./routes/questions.routes');
const examRoutes = require('./routes/exams.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const gamificationRoutes = require('./routes/gamification.routes');
const uploadRoutes = require('./routes/upload.routes');
const classroomRoutes = require('./routes/classroom.routes');
const aiRoutes = require('./routes/ai.routes');
const calendarRoutes = require('./routes/calendar.routes');
const lessonRoutes = require('./routes/lessons.routes');
const attendanceRoutes = require('./routes/attendance.routes');
const documentRoutes = require('./routes/document.routes');
const srsRoutes = require('./routes/srs.routes');
const leaderboardRoutes = require('./routes/leaderboard.routes');
const listeningRoutes = require('./routes/listening.routes');
const speakingConversationRoutes = require('./routes/speaking-conversation.routes');
const skillProgressRoutes = require('./routes/skill-progress.routes');
const freeStudentRoutes = require('./routes/freeStudent.routes');
const pronunciationRoutes = require('./routes/pronunciation.routes');
const mockTestRoutes = require('./routes/mockTest.routes');
const ieltsRoutes = require('./routes/ielts.routes');
const ieltsAttemptsRoutes = require('./routes/ieltsAttempts.routes');
const ieltsStudyRoutes = require('./routes/ieltsStudy.routes');
const blogRoutes = require('./routes/blog.routes');
const blogCommentRoutes = require('./routes/blogComments.routes');
const adminRoutes = require('./routes/admin.routes');
const passwordResetRoutes = require('./routes/passwordReset.routes');
const freeToolsRoutes = require('./routes/freeTools.routes');
const speakingKidsRoutes = require('./routes/speakingKids.routes');
const gameScoresRoutes = require('./routes/gameScores.routes');
const trackRoutes = require('./routes/track.routes');
const seoReportRoutes = require('./routes/seoReport.routes');
const notesRoutes = require('./routes/notes.routes');
const notesAiRoutes = require('./routes/notesAi.routes');
const notesAuthRoutes = require('./routes/notesAuth.routes');
const farmRoutes = require('./routes/farm.routes');

app.use('/api/auth/otp', require('./routes/otp.routes'));
app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/gamification', gamificationRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/classroom', classroomRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/srs', srsRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/listening', listeningRoutes);
app.use('/api/speaking-conversation', speakingConversationRoutes);
app.use('/api/skill-progress', skillProgressRoutes);
app.use('/api/free-students', freeStudentRoutes);
app.use('/api/pronunciation', pronunciationRoutes);
app.use('/api/mock-test', mockTestRoutes);
app.use('/api/ielts', ieltsRoutes);
app.use('/api/ielts-attempts', ieltsAttemptsRoutes);
app.use('/api/ielts-study', ieltsStudyRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/blog-comments', blogCommentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/password-reset', passwordResetRoutes);
app.use('/api/free-tools', freeToolsRoutes);
app.use('/api/speaking-kids', speakingKidsRoutes);
app.use('/api/learn-progress', require('./routes/learnProgress.routes'));
app.use('/api/course-tutor', require('./routes/courseTutor.routes'));
app.use('/api/game-scores', gameScoresRoutes);
app.use('/api/track', trackRoutes);
app.use('/api/seo-report', seoReportRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/notes-ai', notesAiRoutes);
app.use('/api/notes-auth', notesAuthRoutes);
app.use('/api/farm', farmRoutes);

// Every route in this app returns JSON errors as { error: '...' } — but multer's fileFilter/
// limits errors (bad file type, file too large) and malformed-JSON body-parser errors are
// thrown BEFORE any route handler's own try/catch runs, so without this they fall through to
// Express's default error handler, which returns an HTML stack-trace page instead. The
// frontend always does `await res.json()` on a failed response, which then throws and shows a
// generic "network error" instead of the real, more useful validation message.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 400).json({ error: err.message || 'Đã xảy ra lỗi không xác định' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  // Open the DB connection at boot so the first user request doesn't pay the ~1.5s cold connect.
  require('./lib/prisma').$connect().then(() => require('./lib/farmSchemaGuard').ensureFarmColumns()).then(() => require('./lib/gameScoreGuard').ensureGameScoreTable()).catch(err => console.error('Prisma warm-up failed:', err.message));
  // Quét từ vựng cho trang /flashcard-tieng-anh ngay lúc khởi động, sau đó mỗi ngày 23:30 giờ VN
  require('./utils/flashcardCatalog').startFlashcardScanner();
  // Đồng bộ số liệu Google Search Console (tab SEO Performance) 30 giây sau khởi động, sau đó mỗi ngày 06:00 giờ VN
  require('./utils/searchConsole').startSearchConsoleSync();
  // Đồng bộ YouTube + Facebook (tab Mạng xã hội): 45 giây sau khởi động, mỗi 20 phút, và đầy đủ lúc 06:00 giờ VN
  require('./utils/social').startSocialSync();
  // Nhập bài blog mới từ backend/content/blog/posts/ (chỉ tạo bài chưa có, hẹn giờ đăng theo post.json) — tắt bằng BLOG_CONTENT_SYNC=off
  setTimeout(() => require('./utils/blogContentSync').syncBlogContent().catch((e) => console.error('[blog-sync]', e.message)), 20000);
});
