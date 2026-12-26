// Khung 3 module nền tảng của khóa người đi làm (phát âm, ngữ pháp, từ vựng) + bài thi. File nhẹ, dùng cho lộ trình và
// mục lục; nội dung từng buổi ở lib/courseLessons/work/. Tên và thứ tự buổi chỉ sửa ở đây. 12 buổi tổng hợp ở work.ts.
export const WORK_SLUG = "giao-tiep-nguoi-di-lam";

export type BaseStep = { id: string; name: string; minutes: number };
export type BaseLesson = { slug: string; title: string; goal: string };
/** `testId`: khóa lưu điểm trong lucy_speaking_tests */
export type BaseExam = BaseLesson & { testId: string };
export type BaseModule = { id: string; name: string; note: string; desc: string; steps: BaseStep[]; lessons: BaseLesson[]; exam: BaseExam };

const steps = (rows: [string, string, number][]): BaseStep[] => rows.map(([id, name, minutes]) => ({ id, name, minutes }));

/** Phần thực hành chung, chen trước bước cuối cho đủ buổi 90 phút. Nội dung ở lib/courseLessons/work/extra-*.ts */
const PRACTICE: [string, string, number][] = [["nghe", "Nghe hội thoại", 10], ["noi-theo", "Nói theo từng câu", 12], ["dich", "Việt sang Anh", 12], ["noi-ai", "Nói với AI", 15], ["kiem-tra", "Kiểm tra cuối buổi", 11], ["chua-bai", "Chữa bài", 5]];
const lessonSteps = (rows: [string, string, number][]) => steps([...rows.slice(0, -1), ...PRACTICE, ...rows.slice(-1)]);

export const WORK_BASE: BaseModule[] = [
  {
    id: "phat-am", name: "Phát âm", note: "Nền tảng", desc: "Sáu lỗi làm người nước ngoài phải hỏi lại nhiều nhất. Vừa đủ để nói rõ, không đi sâu từng âm.",
    steps: lessonSteps([["khoi-dong", "Thử tai", 3], ["cach-doc", "Cách đọc", 6], ["luyen-tu", "Luyện từng từ", 8], ["doc-cau", "Đọc cả câu", 6], ["ve-nha", "Về nhà", 2]]),
    lessons: [
      { slug: "am-cuoi", title: "Âm cuối: nói cho hết từ", goal: "Không nuốt âm cuối nữa: price khác prize, right khác ride." },
      { slug: "duoi-s-va-ed", title: "Đuôi -s và -ed", goal: "Đọc đúng ba cách của -s và ba cách của -ed để người nghe biết số nhiều và quá khứ." },
      { slug: "nguyen-am-de-nham", title: "Nguyên âm dễ nhầm: leave, live, men, man", goal: "Phân biệt /iː/ với /ɪ/ và /e/ với /æ/ khi nghe và khi nói." },
      { slug: "phu-am-kho", title: "Phụ âm khó: think, share, chair, job", goal: "Đặt lưỡi và môi đúng cho th, sh, ch và j." },
      { slug: "trong-am-tu", title: "Trọng âm từ", goal: "Nhấn đúng âm tiết ở những từ công việc hay dùng." },
      { slug: "nhip-cau-va-noi-am", title: "Nhịp câu, nối âm và ngữ điệu", goal: "Nói liền mạch cả câu, nhấn từ mang ý và lên xuống giọng đúng chỗ." },
    ],
    exam: { slug: "thi-phat-am", title: "Thi cuối module Phát âm", goal: "12 câu nghe và 6 câu đọc to. Đạt khi được từ 70/100.", testId: "work-phat-am" },
  },
  {
    id: "ngu-phap", name: "Ngữ pháp để nói", note: "Nền tảng", desc: "Tám điểm ngữ pháp dùng nhiều nhất khi trò chuyện và làm việc. Học xong làm bài tập, rồi nói thành câu của mình.",
    steps: lessonSteps([["thu-truoc", "Thử trước", 3], ["quy-tac", "Quy tắc", 6], ["bai-tap", "Bài tập", 8], ["noi", "Nói thành câu", 4], ["dat-cau", "Tự đặt câu", 4]]),
    lessons: [
      { slug: "hien-tai-don-va-tiep-dien", title: "Việc hằng ngày và việc đang làm", goal: "Dùng đúng I work và I'm working khi nói về công việc." },
      { slug: "qua-khu-don", title: "Kể việc đã xong", goal: "Dùng quá khứ đơn để kể hôm qua, tuần trước bạn đã làm gì." },
      { slug: "hien-tai-hoan-thanh", title: "Kinh nghiệm và việc vừa xong", goal: "Dùng have + V3 cho kinh nghiệm, kết quả và việc kéo dài tới giờ." },
      { slug: "noi-ve-tuong-lai", title: "Kế hoạch, lịch hẹn và lời hứa", goal: "Chọn đúng giữa will, be going to và I'm meeting." },
      { slug: "dat-cau-hoi", title: "Đặt câu hỏi đúng và lịch sự", goal: "Hỏi đủ trợ động từ, và hỏi vòng cho nhẹ nhàng với khách." },
      { slug: "nho-de-nghi-khuyen", title: "Nhờ, đề nghị và khuyên", goal: "Dùng can, could, would, should và have to đúng mức lịch sự." },
      { slug: "so-luong-va-so-sanh", title: "Số lượng và so sánh", goal: "Nói nhiều, ít, hơn, nhất khi bàn về giá, số liệu và lựa chọn." },
      { slug: "cau-dieu-kien", title: "Câu if: điều kiện và giả định", goal: "Đưa điều kiện khi thương lượng và nói điều không có thật ở hiện tại." },
    ],
    exam: { slug: "thi-ngu-phap", title: "Thi cuối module Ngữ pháp", goal: "20 câu trong 15 phút, trộn cả 8 buổi. Đạt khi đúng từ 14 câu.", testId: "work-ngu-phap" },
  },
  {
    id: "tu-vung", name: "Từ vựng theo chủ đề", note: "Nền tảng", desc: "96 từ và cụm từ theo 8 chủ đề, học bằng thẻ lật. Từ nào sắp quên thì hệ thống tự đưa ra ôn lại đúng ngày.",
    steps: lessonSteps([["on-tu", "Ôn từ cũ", 4], ["the-tu", "Học thẻ từ", 8], ["luyen-dung", "Luyện dùng", 7], ["noi", "Nói thành câu", 5], ["ve-nha", "Về nhà", 1]]),
    lessons: [
      { slug: "tu-vung-cong-ty", title: "Công ty và công việc", goal: "12 từ để nói bạn làm gì, ở đâu, với ai." },
      { slug: "tu-vung-email", title: "Email và tin nhắn", goal: "12 từ để viết, gửi và nhắc việc qua email." },
      { slug: "tu-vung-hop", title: "Họp và hạn chót", goal: "12 từ để theo kịp và góp lời trong cuộc họp." },
      { slug: "tu-vung-cong-tac", title: "Đi lại và công tác", goal: "12 từ dùng ở sân bay, khách sạn và trên đường." },
      { slug: "tu-vung-tiep-khach", title: "Ăn uống và tiếp khách", goal: "12 từ để gọi món, mời khách và nói chuyện bên bàn ăn." },
      { slug: "tu-vung-tien", title: "Tiền, giá và hợp đồng", goal: "12 từ để nói về báo giá, thanh toán và điều khoản." },
      { slug: "tu-vung-khach-hang", title: "Khách hàng và sự cố", goal: "12 từ để nghe khách phàn nàn và đưa cách xử lý." },
      { slug: "tu-vung-nghe-nghiep", title: "Tuyển dụng và nghề nghiệp", goal: "12 từ để nói về phỏng vấn, lương và thăng tiến." },
    ],
    exam: { slug: "thi-tu-vung", title: "Thi cuối module Từ vựng", goal: "20 câu trong 12 phút, trộn cả 8 chủ đề. Đạt khi đúng từ 14 câu.", testId: "work-tu-vung" },
  },
];

/** Thi cuối khóa có 2 phần: phần kiến thức (khung buổi học) và phần nói (ModuleTest, đề "work-cuoi-khoa") */
export const WORK_FINAL: BaseExam = { slug: "thi-cuoi-khoa", title: "Thi cuối khóa, phần 1: kiến thức", goal: "24 câu nghe, từ vựng, ngữ pháp và 4 câu đọc to. Đạt khi được từ 70/100.", testId: "work-kien-thuc" };
export const FINAL_LEVEL = "cuoi-khoa";

export const EXAM_STEPS = steps([["lam-bai", "Làm bài", 15], ["chua-bai", "Chữa bài", 5]]);
export const BASE_COUNT = WORK_BASE.reduce((n, m) => n + m.lessons.length, 0);
/** Khóa lưu tiến độ các bước, cùng dạng "khóa/buổi" với components/courses/CourseLesson.tsx */
export const baseKey = (slug: string) => `${WORK_SLUG}/${slug}`;
export const baseHref = (slug: string) => `/khoa-hoc/${baseKey(slug)}`;

/** Buổi hoặc bài thi kế tiếp trong 3 module nền tảng */
export function baseNext(slug: string): BaseLesson | undefined {
  const list = WORK_BASE.flatMap((m): BaseLesson[] => [...m.lessons, m.exam]), at = list.findIndex((l) => l.slug === slug);
  return at < 0 ? undefined : list[at + 1];
}
