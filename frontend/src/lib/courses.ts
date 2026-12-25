import { SPEAKING_LEVELS, SPEAKING_LESSONS, SPEAKING_PATH } from "./speaking/lessons";
import { WORK_LEVELS, WORK_LESSONS, WORK_PATH } from "./speaking/work";
import { FREE_TOOLS } from "./freeTools";

// Danh mục khóa học: nguồn chung cho trang chủ, /khoa-hoc và /khoa-hoc/[slug].
// `open: false` = chưa đủ bài → trang chi tiết noindex; `ready` = số buổi đầu đã học được.
// Soạn xong khóa nào thì đổi `open` và cho các buổi link tới bài học.
export type CourseModule = { name: string; note: string; lessons: string[] };
export type Course = {
  slug: string;
  href: string;
  name: string;
  /** Tên ngắn cho dải khóa ở trang chủ */
  short: string;
  desc: string;
  thumb: string;
  alt: string;
  open: boolean;
  /** Số buổi đầu khóa đã soạn xong (khóa chưa mở hẳn). checkCourses.mjs so với courseLessons. */
  ready?: number;
  modules: CourseModule[];
  /** Công cụ dùng được ngay trong lúc chờ khóa mở */
  meanwhile?: { href: string; label: string };
};

const photo = (file: string) => `/images/photos/home/${file}.webp`;
const IELTS_MODULES = [["Nền tảng", "Band 4.0–5.0"], ["Tăng tốc", "Band 5.0–6.0"], ["Về đích", "Band 6.0–6.5+"]];
const modules = (names: string[][], lessons: string[][]): CourseModule[] =>
  names.map(([name, note], i) => ({ name, note, lessons: lessons[i] }));
const fromSpeaking = (levels: readonly { id: number; name: string; grades: string }[], lessons: { level: number; title: string }[]): CourseModule[] =>
  levels.map((lv) => ({ name: lv.name, note: lv.grades, lessons: lessons.filter((l) => l.level === lv.id).map((l) => l.title) }));

export const IELTS_COURSES: Course[] = [
  {
    slug: "ielts-listening", href: "/khoa-hoc/ielts-listening", name: "IELTS Listening", short: "IELTS Listening", open: false, ready: 4,
    desc: "Nghe đúng từ khóa, không sập bẫy đổi ý, quen giọng Anh, Úc và Mỹ.",
    thumb: photo("luyen-nghe-tieng-anh"), alt: "Học viên đeo tai nghe luyện nghe IELTS",
    meanwhile: { href: "/ielts-band-calculator", label: "Tính band Listening từ số câu đúng" },
    modules: modules(IELTS_MODULES, [
      ["Nghe số, ngày tháng, số điện thoại", "Nghe tên riêng và đánh vần", "Part 1: điền form đặt chỗ", "Từ khóa và từ đồng nghĩa"],
      ["Trắc nghiệm: tránh bẫy đổi ý", "Part 2: bản đồ và sơ đồ", "Nối thông tin", "Part 3: hội thoại nhiều người"],
      ["Part 4: ghi chú bài giảng", "Giọng Anh, Úc, Mỹ", "Hoàn thành câu và giới hạn số từ", "Đề đủ 4 part, tính giờ"],
    ]),
  },
  {
    slug: "ielts-reading", href: "/khoa-hoc/ielts-reading", name: "IELTS Reading", short: "IELTS Reading", open: false, ready: 4,
    desc: "Tìm đáp án theo từng dạng câu hỏi và kịp giờ với 3 bài đọc.",
    thumb: photo("luyen-doc-hieu-tieng-anh"), alt: "Học viên đeo kính đọc sách luyện IELTS Reading",
    meanwhile: { href: "/ielts-band-calculator", label: "Tính band Reading từ số câu đúng" },
    modules: modules(IELTS_MODULES, [
      ["Đọc lướt lấy ý chính", "Quét tìm chi tiết", "Đoán nghĩa từ theo ngữ cảnh", "Câu dài: tìm chủ ngữ và động từ chính"],
      ["True, False, Not Given", "Matching Headings", "Điền tóm tắt và hoàn thành câu", "Trắc nghiệm nhiều lựa chọn"],
      ["Yes, No, Not Given", "Matching Information và Features", "Chia 60 phút cho 3 bài đọc", "Đề đủ 40 câu, tính giờ"],
    ]),
  },
  {
    slug: "ielts-writing", href: "/khoa-hoc/ielts-writing", name: "IELTS Writing", short: "IELTS Writing", open: false, ready: 4,
    desc: "Viết Task 1 và Task 2, AI chấm theo 4 tiêu chí và chỉ ra câu cần sửa.",
    thumb: photo("luyen-viet-tieng-anh"), alt: "Bàn tay viết bài luận tiếng Anh vào sổ",
    meanwhile: { href: "/cham-writing-mien-phi", label: "Chấm thử một bài Writing miễn phí" },
    modules: modules(IELTS_MODULES, [
      ["Câu đơn, câu ghép, câu phức", "Đoạn văn có câu chủ đề", "Task 1: mô tả xu hướng", "Task 2: đọc đề và lập dàn ý"],
      ["Task 1: biểu đồ cột, tròn, bảng", "Task 1: quy trình và bản đồ", "Task 2: Opinion", "Task 2: Discussion"],
      ["Task 2: Problem and Solution", "Liên kết ý, không lạm dụng từ nối", "Collocation theo chủ đề", "Đề đủ 2 task trong 60 phút"],
    ]),
  },
  {
    slug: "ielts-speaking", href: "/khoa-hoc/ielts-speaking", name: "IELTS Speaking", short: "IELTS Speaking", open: false, ready: 4,
    desc: "Nói đủ 3 part, ghi âm từng câu trả lời và nhận góp ý ngay.",
    thumb: photo("luyen-phat-am-cung-ai"), alt: "Micro thu âm dùng để luyện IELTS Speaking",
    meanwhile: { href: WORK_PATH, label: "Luyện nói với AI ở khóa Giao tiếp" },
    modules: modules(IELTS_MODULES, [
      ["Part 1: trả lời đủ ý về bản thân", "Thêm lý do và ví dụ", "Kể chuyện bằng thì quá khứ", "Nói gì khi bí ý"],
      ["Part 2: ghi chú trong 1 phút", "Tả người và nơi chốn", "Kể một trải nghiệm", "Nói đủ 2 phút"],
      ["Part 3: nêu và bảo vệ ý kiến", "So sánh và dự đoán", "Ngữ điệu và nhấn từ", "Thi thử đủ 3 part"],
    ]),
  },
];

export const OTHER_COURSES: Course[] = [
  {
    slug: "phat-am", href: "/khoa-hoc/phat-am", name: "Phát âm", short: "Phát âm", open: false, ready: 4,
    desc: "Từ những âm người Việt hay nhầm tới nối âm và ngữ điệu, có ghi âm chấm điểm.",
    thumb: photo("luyen-phat-am-duoi-ed-s"), alt: "Học viên nói vào ống lon nối dây, luyện phát âm tiếng Anh",
    meanwhile: { href: "/phonetics", label: "Nghe bảng 44 âm IPA" },
    modules: modules([["Âm dễ nhầm", "Nguyên âm và phụ âm khó"], ["Âm cuối và trọng âm", "Nói rõ từng từ"], ["Nói liền mạch", "Nói tự nhiên cả câu"]], [
      ["/iː/ và /ɪ/: sheep, ship", "/e/ và /æ/: bed, bad", "/θ/ và /ð/: think, this", "/ʃ/, /tʃ/, /dʒ/: she, cheap, job"],
      ["Âm cuối /t/, /d/, /k/, /p/", "Đuôi -s và -es", "Đuôi -ed", "Trọng âm từ"],
      ["Trọng âm câu", "Nối âm", "Dạng yếu: can, to, of", "Ngữ điệu lên và xuống"],
    ]),
  },
  {
    slug: "giao-tiep-nguoi-di-lam", href: WORK_PATH, name: "Giao tiếp cho người đi làm", short: "Giao tiếp đi làm", open: true,
    desc: "Họp, gọi điện, tiếp khách, phỏng vấn. Đóng vai với AI trong tình huống công việc thật.",
    thumb: photo("luyen-noi-tieng-anh-giao-tiep"), alt: "Nhóm bạn trò chuyện, luyện nói tiếng Anh giao tiếp",
    modules: fromSpeaking(WORK_LEVELS, WORK_LESSONS),
  },
  {
    slug: "giao-tiep-hoc-sinh", href: SPEAKING_PATH, name: "Giao tiếp cho học sinh lớp 3–9", short: "Giao tiếp học sinh", open: true,
    desc: "Nói chuyện được với người nước ngoài qua những tình huống gần gũi với các em.",
    thumb: photo("tre-em-hoc-tieng-anh-tren-may-tinh-bang"), alt: "Em nhỏ cười vui học tiếng Anh trên máy tính bảng",
    modules: fromSpeaking(SPEAKING_LEVELS, SPEAKING_LESSONS),
  },
];

export const ALL_COURSES: Course[] = [...IELTS_COURSES, ...OTHER_COURSES];
export const lessonCount = (c: Course) => c.modules.reduce((n, m) => n + m.lessons.length, 0);
export const courseStatus = (c: Course) => (c.open ? `${lessonCount(c)} buổi, học ngay` : c.ready ? `${c.ready} buổi đầu học ngay` : "Sắp mở");
/** Công cụ miễn phí không tính 2 khóa giao tiếp (đã đứng ở danh mục khóa học) */
export const TOOLS_ONLY = FREE_TOOLS.filter((t) => t.href !== WORK_PATH && t.href !== SPEAKING_PATH);
