import { SPEAKING_LEVELS, SPEAKING_LESSONS, SPEAKING_PATH } from "./speaking/lessons";
import { WORK_LEVELS, WORK_LESSONS, WORK_PATH } from "./speaking/work";
import { WORK_BASE, WORK_SLUG } from "./speaking/workBase";
import { IELTS, IELTS_MORE, IELTS_PATH } from "./speaking/ielts";
import { FREE_TOOLS } from "./freeTools";

// Danh mục khóa học: nguồn chung cho trang chủ, /khoa-hoc và /khoa-hoc/[slug].
// `open: false` = chưa đủ bài → trang chi tiết noindex; `slugs` = các buổi đã học được.
// Soạn xong khóa nào thì đổi `open` và cho các buổi link tới bài học.
/** `part`: phần lớn của khóa (Writing Task 1, Task 2), các module liền nhau cùng tên thì gom lại */
export type CourseModule = { name: string; note: string; lessons: string[]; part?: string; /** Phút mỗi buổi khi khác 40 */ minutes?: number };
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
  /** Đường dẫn các buổi đã soạn, theo thứ tự đề cương. Để ở đây cho dashboard khỏi tải cả nội dung bài; checkCourses.mjs so với courseLessons. */
  slugs?: string[];
  /** Đơn vị đếm bài, mặc định "buổi" */
  unit?: string;
  modules: CourseModule[];
  /** Công cụ dùng được ngay trong lúc chờ khóa mở */
  meanwhile?: { href: string; label: string };
};

const photo = (file: string) => `/images/photos/home/${file}.webp`;
const m = (name: string, note: string, lessons: string[], part?: string): CourseModule => ({ name, note, lessons, part });
const modules = (names: string[][], lessons: string[][]): CourseModule[] =>
  names.map(([name, note], i) => ({ name, note, lessons: lessons[i] }));
const fromSpeaking = (levels: readonly { id: number; name: string; grades: string }[], lessons: { level: number; title: string }[]): CourseModule[] =>
  levels.map((lv) => ({ name: lv.name, note: lv.grades, lessons: lessons.filter((l) => l.level === lv.id).map((l) => l.title) }));

export const IELTS_COURSES: Course[] = [
  {
    slug: "ielts-listening", href: "/khoa-hoc/ielts-listening", name: "IELTS Listening", short: "IELTS Listening", open: true, slugs: ["nghe-so-ngay-thang", "nghe-ten-rieng-danh-van", "part-1-dien-form", "tu-khoa-va-tu-dong-nghia", "s1-doan-loai-tu", "s1-bay-sua-lai", "s1-du-10-cau", "s2-ban-do", "s2-noi-thong-tin", "s2-du-10-cau", "s3-ai-dong-y", "s3-trac-nghiem", "s3-du-10-cau", "s4-bo-cuc", "s4-dien-ghi-chu", "s4-du-10-cau"],
    desc: "Mỗi module một section, giọng Anh, Úc và Mỹ, rồi thi thử và thi thật đủ 40 câu.",
    thumb: photo("luyen-nghe-tieng-anh"), alt: "Học viên đeo tai nghe luyện nghe IELTS",
    meanwhile: { href: "/ielts-band-calculator", label: "Tính band Listening từ số câu đúng" },
    modules: [
      m("Nền tảng", "Số, tên riêng, từ đồng nghĩa", ["Nghe số, ngày tháng, số điện thoại", "Nghe tên riêng và đánh vần", "Part 1: điền form đặt chỗ", "Từ khóa và từ đồng nghĩa"]),
      m("Section 1", "Hai người trao đổi thông tin", ["Đoán loại từ trước khi nghe", "Section 1: bẫy sửa lại thông tin", "Section 1: đủ 10 câu, nghe 1 lần"]),
      m("Section 2", "Một người giới thiệu", ["Bản đồ: đi theo lời chỉ đường", "Section 2: nối thông tin", "Section 2: đủ 10 câu, nghe 1 lần"]),
      m("Section 3", "Thảo luận bài tập", ["Ai đồng ý, ai không", "Section 3: trắc nghiệm nhiều bẫy", "Section 3: đủ 10 câu, nghe 1 lần"]),
      m("Section 4", "Bài giảng", ["Theo bố cục bài giảng", "Section 4: điền ghi chú", "Section 4: đủ 10 câu, nghe 1 lần"]),
    ],
  },
  {
    slug: "ielts-reading", href: "/khoa-hoc/ielts-reading", name: "IELTS Reading", short: "IELTS Reading", open: true, slugs: ["doc-luot-lay-y-chinh", "quet-tim-chi-tiet", "doan-nghia-tu", "cau-dai-chu-ngu-dong-tu", "tfng-phan-biet", "tfng-tu-tuyet-doi", "yes-no-not-given", "headings-y-chinh", "headings-bay-chi-tiet", "headings-tinh-gio", "matching-information", "matching-features", "sentence-endings", "mc-loai-dap-an", "mc-chep-lai-chu", "mc-muc-dich", "hoan-thanh-cau", "hoan-thanh-tom-tat", "hoan-thanh-ghi-chu", "tra-loi-ngan", "bang-va-quy-trinh", "ghi-nhan-so-do"],
    desc: "Mỗi module một dạng câu hỏi, rồi thi thử và thi thật đủ 40 câu.",
    thumb: photo("luyen-doc-hieu-tieng-anh"), alt: "Học viên đeo kính đọc sách luyện IELTS Reading",
    meanwhile: { href: "/ielts-band-calculator", label: "Tính band Reading từ số câu đúng" },
    modules: [
      m("Nền tảng", "Đọc lướt, quét, đoán từ, câu dài", ["Đọc lướt lấy ý chính", "Quét tìm chi tiết", "Đoán nghĩa từ theo ngữ cảnh", "Câu dài: tìm chủ ngữ và động từ chính"]),
      m("True, False, Not Given", "Kèm Yes, No, Not Given", ["Phân biệt False và Not Given", "Bẫy từ tuyệt đối và so sánh", "Yes, No, Not Given: ý của tác giả"]),
      m("Matching Headings", "Chọn tiêu đề cho đoạn", ["Tìm câu mang ý chính của đoạn", "Bẫy tiêu đề chỉ đúng một chi tiết", "Chọn tiêu đề cho 6 đoạn, tính giờ"]),
      m("Matching Information", "Nối thông tin, người, nửa câu", ["Đoạn nào có thông tin này", "Ai nói điều gì", "Nối hai nửa câu"]),
      m("Multiple Choice", "Trắc nghiệm", ["Loại đáp án sai", "Bẫy chép lại chữ trong bài", "Câu hỏi mục đích và ý chính"]),
      m("Điền từ", "Câu, tóm tắt, ghi chú", ["Hoàn thành câu", "Hoàn thành đoạn tóm tắt", "Hoàn thành ghi chú, tính giờ"]),
      m("Trả lời ngắn và sơ đồ", "Câu hỏi ngắn, bảng, quy trình", ["Trả lời ngắn đúng số từ", "Bảng và quy trình", "Ghi nhãn sơ đồ, tính giờ"]),
    ],
  },
  {
    slug: "ielts-writing", href: "/khoa-hoc/ielts-writing", name: "IELTS Writing", short: "IELTS Writing", open: true, slugs: ["cau-don-ghep-phuc", "doan-van-cau-chu-de", "task-1-xu-huong", "task-2-doc-de-lap-dan-y", "t1-mo-bai-tong-quan", "t1-gom-nhom-so-lieu", "t1-duong-150-tu", "t1-cau-so-sanh", "t1-bang-chon-so", "t1-hai-bieu-do", "t1-bi-dong-trinh-tu", "t1-gom-buoc", "t1-quy-trinh-150-tu", "t1-vi-tri-thay-doi", "t1-truoc-va-sau", "t1-ban-do-150-tu", "t2-opinion-tra-loi-thang", "t2-opinion-ly-do-vi-du", "t2-opinion-250-tu", "t2-discussion-y-nguoi-khac", "t2-discussion-y-minh", "t2-discussion-250-tu", "t2-nguyen-nhan-giai-phap", "t2-giai-phap-cu-the", "t2-problem-250-tu", "t2-hai-kieu-loi-hai", "t2-ben-nao-nang-hon", "t2-loi-hai-250-tu", "t2-hai-cau-hoi", "t2-lien-ket-y", "t2-two-part-250-tu"],
    desc: "Từng dạng Task 1, Task 2, AI chấm theo 4 tiêu chí và chỉ ra câu cần sửa.",
    thumb: photo("luyen-viet-tieng-anh"), alt: "Bàn tay viết bài luận tiếng Anh vào sổ",
    meanwhile: { href: "/cham-writing-mien-phi", label: "Chấm thử một bài Writing miễn phí" },
    modules: [
      m("Nền tảng", "Câu, đoạn văn, làm quen 2 task", ["Câu đơn, câu ghép, câu phức", "Đoạn văn có câu chủ đề", "Task 1: mô tả xu hướng", "Task 2: đọc đề và lập dàn ý"]),
      m("Biểu đồ đường", "Thay đổi theo thời gian", ["Mở bài và câu tổng quan", "Biểu đồ đường: gom nhóm số liệu", "Biểu đồ đường: viết đủ 150 từ"], "Task 1"),
      m("Biểu đồ cột, tròn, bảng", "So sánh", ["Câu so sánh trong Task 1", "Bảng số liệu: chọn số nào để viết", "Hai biểu đồ trong một đề"], "Task 1"),
      m("Quy trình", "Các bước làm ra một thứ", ["Câu bị động và từ chỉ trình tự", "Gom bước thành hai đoạn", "Quy trình: viết đủ 150 từ"], "Task 1"),
      m("Bản đồ", "Một nơi thay đổi ra sao", ["Từ chỉ vị trí và thay đổi", "Bản đồ trước và sau", "Bản đồ: viết đủ 150 từ"], "Task 1"),
      m("Opinion", "Bạn đồng ý tới mức nào", ["Trả lời thẳng câu hỏi", "Opinion: lý do, giải thích, ví dụ", "Opinion: viết đủ 250 từ"], "Task 2"),
      m("Discussion", "Bàn hai quan điểm", ["Trình bày ý của người khác", "Discussion: đưa ý mình vào đâu", "Discussion: viết đủ 250 từ"], "Task 2"),
      m("Problem and Solution", "Nguyên nhân, vấn đề, giải pháp", ["Nguyên nhân khớp với giải pháp", "Giải pháp cụ thể, làm được", "Problem and Solution: viết đủ 250 từ"], "Task 2"),
      m("Advantages and Disadvantages", "Lợi và hại", ["Hai kiểu đề lợi và hại", "Cân nhắc bên nào nặng hơn", "Advantages and Disadvantages: viết đủ 250 từ"], "Task 2"),
      m("Two-part Question", "Đề có hai câu hỏi", ["Trả lời đủ hai câu hỏi", "Liên kết ý, không lạm dụng từ nối", "Two-part Question: viết đủ 250 từ"], "Task 2"),
    ],
  },
  {
    slug: "ielts-speaking", href: IELTS_PATH, name: "IELTS Speaking", short: "IELTS Speaking", open: true, unit: "bài",
    desc: "Đủ Part 1, 2, 3 với giám khảo AI, câu mẫu, ước tính band và sửa từng câu.",
    thumb: photo("luyen-phat-am-cung-ai"), alt: "Micro thu âm dùng để luyện IELTS Speaking",
    modules: [...fromSpeaking(IELTS.levels.map((lv) => ({ id: lv.id, name: lv.name, grades: lv.desc })), IELTS.lessons).map((x) => ({ ...x, part: "Part 1" })), ...IELTS_MORE.map((x) => m(x.name, x.desc, x.lessons.map((l) => l.title), `Part ${x.part}`))],
  },
];

export const OTHER_COURSES: Course[] = [
  {
    slug: "phat-am", href: "/khoa-hoc/phat-am", name: "Phát âm", short: "Phát âm", open: true, slugs: ["vi-sao-hoc-ngu-am", "bang-ipa-nguyen-am", "bang-ipa-phu-am", "moi-luoi-hoi-rung", "am-tiet", "trong-am-va-am-o", "chu-cam", "loi-nguoi-viet-hay-mac", "cach-tu-luyen", "kiem-tra-module-1", "sheep-va-ship", "bed-va-bad", "cup-va-car", "hot-va-door", "book-va-food", "about-va-bird", "kiem-tra-module-2", "day-va-my", "go-va-now", "here-va-hair", "boy-va-cure", "kiem-tra-module-3", "pen-va-bag", "tea-va-dog", "key-va-green", "fish-va-very", "think-va-this", "sit-va-zoo", "kiem-tra-module-4", "she-va-vision", "cheap-va-job", "man-va-no", "house-va-sing", "leg-va-red", "wet-va-yes", "kiem-tra-module-5", "am-cuoi", "duoi-s-es", "duoi-ed", "trong-am-tu", "trong-am-cau", "noi-am", "dang-yeu", "ngu-dieu"],
    desc: "Làm quen bảng IPA, học lần lượt đủ 44 âm, rồi tới âm cuối, trọng âm, nối âm và ngữ điệu. Có ghi âm chấm điểm.",
    thumb: photo("luyen-phat-am-duoi-ed-s"), alt: "Học viên nói vào ống lon nối dây, luyện phát âm tiếng Anh",
    meanwhile: { href: "/phonetics", label: "Nghe bảng 44 âm IPA" },
    modules: modules([
      ["Làm quen", "Vì sao học phát âm, bảng IPA, trọng âm"],
      ["12 nguyên âm đơn", "Sheep hay ship, bed hay bad"],
      ["8 nguyên âm đôi", "Miệng trượt từ hình này sang hình kia"],
      ["12 phụ âm đầu", "Bật hơi, thổi hơi và độ rung"],
      ["12 phụ âm còn lại", "Chu môi, hơi ra mũi, l và r"],
      ["Âm cuối và trọng âm", "Nói rõ từng từ"],
      ["Nói liền mạch", "Nói tự nhiên cả câu"],
    ], [
      ["Vì sao nên học phát âm, giới thiệu khóa học", "Bảng IPA: 20 nguyên âm", "Bảng IPA: 24 phụ âm và cách tra từ điển", "Môi, lưỡi, hơi và độ rung", "Âm tiết: đếm nhịp của từ", "Trọng âm và âm /ə/", "Chữ câm và một chữ nhiều cách đọc", "7 lỗi phát âm người Việt hay mắc", "Cách tự luyện mỗi ngày", "Ôn tập và kiểm tra module 1"],
      ["/iː/ và /ɪ/: sheep, ship", "/e/ và /æ/: bed, bad", "/ʌ/ và /ɑː/: cup, car", "/ɒ/ và /ɔː/: hot, door", "/ʊ/ và /uː/: book, food", "/ə/ và /ɜː/: about, bird", "Ôn tập và kiểm tra module 2"],
      ["/eɪ/ và /aɪ/: day, my", "/əʊ/ và /aʊ/: go, now", "/ɪə/ và /eə/: here, hair", "/ɔɪ/ và /ʊə/: boy, cure", "Ôn tập và kiểm tra module 3"],
      ["/p/ và /b/: pen, bag", "/t/ và /d/: tea, dog", "/k/ và /ɡ/: key, green", "/f/ và /v/: fish, very", "/θ/ và /ð/: think, this", "/s/ và /z/: sit, zoo", "Ôn tập và kiểm tra module 4"],
      ["/ʃ/ và /ʒ/: she, vision", "/tʃ/ và /dʒ/: cheap, job", "/m/ và /n/: man, no", "/h/ và /ŋ/: house, sing", "/l/ và /r/: leg, red", "/w/ và /j/: wet, yes", "Ôn tập và kiểm tra module 5"],
      ["Âm cuối /t/, /d/, /k/, /p/", "Đuôi -s và -es", "Đuôi -ed", "Trọng âm từ"],
      ["Trọng âm câu", "Nối âm", "Dạng yếu: can, to, of", "Ngữ điệu lên và xuống"],
    ]).map((x, i) => (i === 0 ? { ...x, minutes: 20 } : x)),
  },
  {
    slug: WORK_SLUG, href: WORK_PATH, name: "Giao tiếp cho người đi làm", short: "Giao tiếp đi làm", open: true,
    desc: "Phát âm, ngữ pháp, từ vựng rồi ghép lại thành tình huống công việc thật với AI. Thi cuối mỗi module.",
    thumb: photo("luyen-noi-tieng-anh-giao-tiep"), alt: "Nhóm bạn trò chuyện, luyện nói tiếng Anh giao tiếp",
    modules: [...WORK_BASE.map((m) => ({ name: m.name, note: m.note, lessons: m.lessons.map((l) => l.title) })), ...fromSpeaking(WORK_LEVELS, WORK_LESSONS)],
  },
  {
    slug: "giao-tiep-hoc-sinh", href: SPEAKING_PATH, name: "Giao tiếp cho trẻ em", short: "Giao tiếp trẻ em", open: true,
    desc: "Nói chuyện được với người nước ngoài qua những tình huống gần gũi với các em.",
    thumb: photo("tre-em-hoc-tieng-anh-tren-may-tinh-bang"), alt: "Em nhỏ cười vui học tiếng Anh trên máy tính bảng",
    modules: fromSpeaking(SPEAKING_LEVELS, SPEAKING_LESSONS),
  },
];

export const ALL_COURSES: Course[] = [...IELTS_COURSES, ...OTHER_COURSES];
/** Khóa có trang đề cương ở /khoa-hoc/<slug> (3 khóa nói dùng trang riêng) */
export const OUTLINED = ALL_COURSES.filter((c) => c.href === `/khoa-hoc/${c.slug}`);
export const lessonCount = (c: Course) => c.modules.reduce((n, m) => n + m.lessons.length, 0);
export const courseStatus = (c: Course) => (c.open ? `${lessonCount(c)} ${c.unit ?? "buổi"}, học ngay` : c.slugs ? `${c.slugs.length} buổi đầu học ngay` : "Sắp mở");
/** Công cụ miễn phí không tính 3 khóa nói (đã đứng ở danh mục khóa học) */
export const TOOLS_ONLY = FREE_TOOLS.filter((t) => ![WORK_PATH, SPEAKING_PATH, IELTS_PATH].includes(t.href));
