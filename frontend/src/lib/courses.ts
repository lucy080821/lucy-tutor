import { SPEAKING_LEVELS, SPEAKING_LESSONS, SPEAKING_PATH } from "./speaking/lessons";
import { WORK_LEVELS, WORK_LESSONS, WORK_PATH } from "./speaking/work";
import { WORK_BASE, WORK_SLUG } from "./speaking/workBase";
import { IELTS, IELTS_MORE, IELTS_PATH } from "./speaking/ielts";
import { FREE_TOOLS } from "./freeTools";

// Danh mục khóa học: nguồn chung cho trang chủ, /khoa-hoc và /khoa-hoc/[slug].
// `open: false` = chưa đủ bài → trang chi tiết noindex; `slugs` = các buổi đã học được.
// Soạn xong khóa nào thì đổi `open` và cho các buổi link tới bài học.
/** `part`: phần lớn của khóa (Writing Task 1, Task 2), các module liền nhau cùng tên thì gom lại */
export type CourseModule = { name: string; note: string; lessons: string[]; part?: string };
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
    slug: "ielts-listening", href: "/khoa-hoc/ielts-listening", name: "IELTS Listening", short: "IELTS Listening", open: true, slugs: ["nghe-so-ngay-thang", "nghe-ten-rieng-danh-van", "part-1-dien-form", "tu-khoa-va-tu-dong-nghia", "nghe-noi-nuot-am", "s1-doan-loai-tu", "s1-bay-sua-lai", "s1-dia-chi-email", "s1-dien-bang", "s1-du-10-cau", "s2-ban-do", "s2-noi-thong-tin", "s2-trac-nghiem", "s2-lich-trinh", "s2-du-10-cau", "s3-ai-dong-y", "s3-trac-nghiem", "s3-noi-y-kien", "s3-dien-cau", "s3-du-10-cau", "s4-bo-cuc", "s4-dien-ghi-chu", "s4-nguyen-nhan-ket-qua", "s4-doan-tom-tat", "s4-du-10-cau"],
    desc: "Mỗi module một section, giọng Anh, Úc và Mỹ, rồi thi thử và thi thật đủ 40 câu.",
    thumb: photo("luyen-nghe-tieng-anh"), alt: "Học viên đeo tai nghe luyện nghe IELTS",
    meanwhile: { href: "/ielts-band-calculator", label: "Tính band Listening từ số câu đúng" },
    modules: [
      m("Nền tảng", "Số, tên riêng, từ đồng nghĩa", ["Nghe số, ngày tháng, số điện thoại", "Nghe tên riêng và đánh vần", "Part 1: điền form đặt chỗ", "Từ khóa và từ đồng nghĩa", "Nghe lời nói nhanh: nối âm, nuốt âm"]),
      m("Section 1", "Hai người trao đổi thông tin", ["Đoán loại từ trước khi nghe", "Section 1: bẫy sửa lại thông tin", "Section 1: địa chỉ, email, mã số", "Section 1: điền bảng so sánh", "Section 1: đủ 10 câu, nghe 1 lần"]),
      m("Section 2", "Một người giới thiệu", ["Bản đồ: đi theo lời chỉ đường", "Section 2: nối thông tin", "Section 2: trắc nghiệm về một nơi", "Section 2: điền lịch trình", "Section 2: đủ 10 câu, nghe 1 lần"]),
      m("Section 3", "Thảo luận bài tập", ["Ai đồng ý, ai không", "Section 3: trắc nghiệm nhiều bẫy", "Section 3: nối nhận xét với từng mục", "Section 3: hoàn thành câu", "Section 3: đủ 10 câu, nghe 1 lần"]),
      m("Section 4", "Bài giảng", ["Theo bố cục bài giảng", "Section 4: điền ghi chú", "Section 4: nguyên nhân và kết quả", "Section 4: điền đoạn tóm tắt", "Section 4: đủ 10 câu, nghe 1 lần"]),
    ],
  },
  {
    slug: "ielts-reading", href: "/khoa-hoc/ielts-reading", name: "IELTS Reading", short: "IELTS Reading", open: true, slugs: ["doc-luot-lay-y-chinh", "quet-tim-chi-tiet", "doan-nghia-tu", "cau-dai-chu-ngu-dong-tu", "chia-60-phut", "tfng-phan-biet", "tfng-tu-tuyet-doi", "tfng-cau-hai-y", "tfng-viet-lai", "yes-no-not-given", "headings-y-chinh", "headings-bay-chi-tiet", "headings-gan-giong", "headings-doi-y", "headings-tinh-gio", "matching-information", "matching-features", "matching-nghien-cuu", "phan-loai-nhom", "sentence-endings", "mc-loai-dap-an", "mc-chep-lai-chu", "mc-muc-dich", "mc-suy-luan", "mc-tinh-gio", "hoan-thanh-cau", "hoan-thanh-tom-tat", "dien-tu-khong-trung-chu", "dien-tu-dung-ngu-phap", "hoan-thanh-ghi-chu", "tra-loi-ngan", "bang-va-quy-trinh", "tra-loi-ten-so-nam", "luu-do-cac-buoc", "ghi-nhan-so-do"],
    desc: "Mỗi module một dạng câu hỏi, rồi thi thử và thi thật đủ 40 câu.",
    thumb: photo("luyen-doc-hieu-tieng-anh"), alt: "Học viên đeo kính đọc sách luyện IELTS Reading",
    meanwhile: { href: "/ielts-band-calculator", label: "Tính band Reading từ số câu đúng" },
    modules: [
      m("Nền tảng", "Đọc lướt, quét, đoán từ, câu dài", ["Đọc lướt lấy ý chính", "Quét tìm chi tiết", "Đoán nghĩa từ theo ngữ cảnh", "Câu dài: tìm chủ ngữ và động từ chính", "Chia 60 phút cho 3 bài đọc"]),
      m("True, False, Not Given", "Kèm Yes, No, Not Given", ["Phân biệt False và Not Given", "Bẫy từ tuyệt đối và so sánh", "Câu có hai ý: đúng một nửa vẫn là sai", "Nhận ra câu đã được viết lại", "Yes, No, Not Given: ý của tác giả"]),
      m("Matching Headings", "Chọn tiêu đề cho đoạn", ["Tìm câu mang ý chính của đoạn", "Bẫy tiêu đề chỉ đúng một chi tiết", "Hai tiêu đề gần giống nhau", "Đoạn đổi ý giữa chừng", "Chọn tiêu đề cho 6 đoạn, tính giờ"]),
      m("Matching Information", "Nối thông tin, người, nửa câu", ["Đoạn nào có thông tin này", "Ai nói điều gì", "Nối nhà nghiên cứu với phát hiện", "Phân loại: thuộc nhóm nào", "Nối hai nửa câu"]),
      m("Multiple Choice", "Trắc nghiệm", ["Loại đáp án sai", "Bẫy chép lại chữ trong bài", "Câu hỏi mục đích và ý chính", "Câu hỏi suy luận: tác giả ngụ ý gì", "Trắc nghiệm: tính giờ với một bài dài"]),
      m("Điền từ", "Câu, tóm tắt, ghi chú", ["Hoàn thành câu", "Hoàn thành đoạn tóm tắt", "Điền từ khi đề không trùng chữ với bài", "Điền từ: soát ngữ pháp trước khi nộp", "Hoàn thành ghi chú, tính giờ"]),
      m("Trả lời ngắn và sơ đồ", "Câu hỏi ngắn, bảng, quy trình", ["Trả lời ngắn đúng số từ", "Bảng và quy trình", "Trả lời ngắn: tìm tên, số và năm", "Lưu đồ: điền các bước theo thứ tự", "Ghi nhãn sơ đồ, tính giờ"]),
    ],
  },
  {
    slug: "ielts-writing", href: "/khoa-hoc/ielts-writing", name: "IELTS Writing", short: "IELTS Writing", open: true, slugs: ["cau-don-ghep-phuc", "doan-van-cau-chu-de", "task-1-xu-huong", "task-2-doc-de-lap-dan-y", "viet-lai-de-bai", "t1-mo-bai-tong-quan", "t1-gom-nhom-so-lieu", "t1-cau-xu-huong-da-dang", "t1-duong-150-tu", "t1-cau-so-sanh", "t1-bang-chon-so", "t1-ty-le-phan-so", "t1-hai-bieu-do", "t1-bi-dong-trinh-tu", "t1-gom-buoc", "t1-vong-doi", "t1-quy-trinh-150-tu", "t1-vi-tri-thay-doi", "t1-truoc-va-sau", "t1-mat-bang-toa-nha", "t1-ban-do-150-tu", "t2-opinion-tra-loi-thang", "t2-opinion-ly-do-vi-du", "t2-opinion-phan-bien", "t2-opinion-250-tu", "t2-discussion-y-nguoi-khac", "t2-discussion-y-minh", "t2-discussion-chuyen-doan", "t2-discussion-250-tu", "t2-nguyen-nhan-giai-phap", "t2-giai-phap-cu-the", "t2-he-qua-day-chuyen", "t2-problem-250-tu", "t2-hai-kieu-loi-hai", "t2-ben-nao-nang-hon", "t2-loi-hai-hai-mat", "t2-loi-hai-250-tu", "t2-hai-cau-hoi", "t2-lien-ket-y", "t2-two-part-ket-bai", "t2-two-part-250-tu"],
    desc: "Từng dạng Task 1, Task 2, AI chấm theo 4 tiêu chí và chỉ ra câu cần sửa.",
    thumb: photo("luyen-viet-tieng-anh"), alt: "Bàn tay viết bài luận tiếng Anh vào sổ",
    meanwhile: { href: "/cham-writing-mien-phi", label: "Chấm thử một bài Writing miễn phí" },
    modules: [
      m("Nền tảng", "Câu, đoạn văn, làm quen 2 task", ["Câu đơn, câu ghép, câu phức", "Đoạn văn có câu chủ đề", "Task 1: mô tả xu hướng", "Task 2: đọc đề và lập dàn ý", "Viết lại đề bằng từ của mình"]),
      m("Biểu đồ đường", "Thay đổi theo thời gian", ["Mở bài và câu tổng quan", "Biểu đồ đường: gom nhóm số liệu", "Câu tả xu hướng không lặp lại", "Biểu đồ đường: viết đủ 150 từ"], "Task 1"),
      m("Biểu đồ cột, tròn, bảng", "So sánh", ["Câu so sánh trong Task 1", "Bảng số liệu: chọn số nào để viết", "Phần trăm, phân số và ước lượng", "Hai biểu đồ trong một đề"], "Task 1"),
      m("Quy trình", "Các bước làm ra một thứ", ["Câu bị động và từ chỉ trình tự", "Gom bước thành hai đoạn", "Vòng đời: quy trình khép kín", "Quy trình: viết đủ 150 từ"], "Task 1"),
      m("Bản đồ", "Một nơi thay đổi ra sao", ["Từ chỉ vị trí và thay đổi", "Bản đồ trước và sau", "Mặt bằng bên trong tòa nhà", "Bản đồ: viết đủ 150 từ"], "Task 1"),
      m("Opinion", "Bạn đồng ý tới mức nào", ["Trả lời thẳng câu hỏi", "Opinion: lý do, giải thích, ví dụ", "Nêu ý ngược lại rồi trả lời", "Opinion: viết đủ 250 từ"], "Task 2"),
      m("Discussion", "Bàn hai quan điểm", ["Trình bày ý của người khác", "Discussion: đưa ý mình vào đâu", "So hai quan điểm trên cùng một điểm", "Discussion: viết đủ 250 từ"], "Task 2"),
      m("Problem and Solution", "Nguyên nhân, vấn đề, giải pháp", ["Nguyên nhân khớp với giải pháp", "Giải pháp cụ thể, làm được", "Chuỗi nguyên nhân và hệ quả", "Problem and Solution: viết đủ 250 từ"], "Task 2"),
      m("Advantages and Disadvantages", "Lợi và hại", ["Hai kiểu đề lợi và hại", "Cân nhắc bên nào nặng hơn", "Phát triển một điểm hại cho công bằng", "Advantages and Disadvantages: viết đủ 250 từ"], "Task 2"),
      m("Two-part Question", "Đề có hai câu hỏi", ["Trả lời đủ hai câu hỏi", "Liên kết ý, không lạm dụng từ nối", "Kết bài trả lời đủ hai câu", "Two-part Question: viết đủ 250 từ"], "Task 2"),
    ],
  },
  {
    slug: "ielts-speaking", href: IELTS_PATH, name: "IELTS Speaking", short: "IELTS Speaking", open: true, unit: "bài",
    desc: "Đủ Part 1, 2, 3 với giám khảo AI, câu mẫu, ước tính band và sửa từng câu.",
    thumb: photo("luyen-phat-am-cung-ai"), alt: "Micro thu âm dùng để luyện IELTS Speaking",
    modules: [...fromSpeaking(IELTS.levels.map((lv) => ({ id: lv.id, name: lv.name, grades: lv.desc })), IELTS.lessons), ...IELTS_MORE.map((x) => m(x.name, x.desc, x.lessons.map((l) => l.title), `Part ${x.part}`))],
  },
];

export const OTHER_COURSES: Course[] = [
  {
    slug: "phat-am", href: "/khoa-hoc/phat-am", name: "Phát âm", short: "Phát âm", open: true, slugs: ["vi-sao-hoc-ngu-am", "sheep-va-ship", "bed-va-bad", "think-va-this", "she-cheap-job", "am-cuoi", "duoi-s-es", "duoi-ed", "trong-am-tu", "trong-am-danh-tu-tinh-tu", "trong-am-dong-tu", "trong-am-danh-tu-dong-tu", "trong-am-duoi-keo", "trong-am-duoi-khong-doi", "trong-am-tu-ghep", "trong-am-so", "trong-am-cau", "noi-am", "dang-yeu", "ngu-dieu"],
    desc: "Từ bảng IPA, những âm người Việt hay nhầm tới nối âm và ngữ điệu, có ghi âm chấm điểm.",
    thumb: photo("luyen-phat-am-duoi-ed-s"), alt: "Học viên nói vào ống lon nối dây, luyện phát âm tiếng Anh",
    meanwhile: { href: "/phonetics", label: "Nghe bảng 44 âm IPA" },
    modules: modules([["Bảng IPA và âm dễ nhầm", "Vì sao học ngữ âm, nguyên âm và phụ âm khó"], ["Âm cuối", "Không nuốt đuôi từ"], ["Trọng âm từ", "Mỗi buổi một quy tắc"], ["Nói liền mạch", "Nói tự nhiên cả câu"]], [
      ["Vì sao học ngữ âm, làm quen bảng IPA", "/iː/ và /ɪ/: sheep, ship", "/e/ và /æ/: bed, bad", "/θ/ và /ð/: think, this", "/ʃ/, /tʃ/, /dʒ/: she, cheap, job"],
      ["Âm cuối /t/, /d/, /k/, /p/", "Đuôi -s và -es", "Đuôi -ed"],
      ["Trọng âm từ: nghe ra âm tiết mạnh", "Danh từ, tính từ hai âm tiết", "Động từ hai âm tiết", "Cùng một chữ, nhấn khác nghĩa khác", "Đuôi kéo trọng âm: -tion, -ic, -ity", "Đuôi không đổi trọng âm: -ment, -ness, -ly", "Từ ghép: airport, green tea", "Số đếm: thirteen hay thirty"],
      ["Trọng âm câu", "Nối âm", "Dạng yếu: can, to, of", "Ngữ điệu lên và xuống"],
    ]),
  },
  {
    slug: WORK_SLUG, href: WORK_PATH, name: "Giao tiếp cho người đi làm", short: "Giao tiếp đi làm", open: true,
    desc: "Phát âm, ngữ pháp, từ vựng, giới thiệu bản thân, triển khai ý, rồi ghép thành tình huống công việc thật với AI. Thi cuối mỗi module.",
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
