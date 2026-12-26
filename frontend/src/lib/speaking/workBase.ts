// Khung 5 module nền tảng của khóa người đi làm (phát âm, ngữ pháp, từ vựng, giới thiệu bản thân, triển khai ý) + bài thi. File nhẹ, dùng cho lộ trình và
// mục lục; nội dung từng buổi ở lib/courseLessons/work/. Tên và thứ tự buổi chỉ sửa ở đây. 12 buổi tổng hợp ở work.ts.
export const WORK_SLUG = "giao-tiep-nguoi-di-lam";

export type BaseStep = { id: string; name: string; minutes: number };
export type BaseLesson = { slug: string; title: string; goal: string };
/** `testId`: khóa lưu điểm trong lucy_speaking_tests */
export type BaseExam = BaseLesson & { testId: string };
export type BaseModule = { id: string; name: string; note: string; desc: string; steps: BaseStep[]; lessons: BaseLesson[]; exam: BaseExam };

const steps = (rows: [string, string, number][]): BaseStep[] => rows.map(([id, name, minutes]) => ({ id, name, minutes }));

const TALK_STEPS = steps([["khoi-dong", "Khởi động", 3], ["cach-noi", "Cách nói", 6], ["luyen-tung-phan", "Luyện từng phần", 6], ["noi-theo", "Nói theo", 4], ["tu-noi", "Tự nói", 6]]);

export const WORK_BASE: BaseModule[] = [
  {
    id: "phat-am", name: "Phát âm", note: "Nền tảng", desc: "Sáu lỗi làm người nước ngoài phải hỏi lại nhiều nhất. Vừa đủ để nói rõ, không đi sâu từng âm.",
    steps: steps([["khoi-dong", "Thử tai", 3], ["cach-doc", "Cách đọc", 6], ["luyen-tu", "Luyện từng từ", 8], ["doc-cau", "Đọc cả câu", 6], ["ve-nha", "Về nhà", 2]]),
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
    steps: steps([["thu-truoc", "Thử trước", 3], ["quy-tac", "Quy tắc", 6], ["bai-tap", "Bài tập", 8], ["noi", "Nói thành câu", 4], ["dat-cau", "Tự đặt câu", 4]]),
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
    steps: steps([["on-tu", "Ôn từ cũ", 4], ["the-tu", "Học thẻ từ", 8], ["luyen-dung", "Luyện dùng", 7], ["noi", "Nói thành câu", 5], ["ve-nha", "Về nhà", 1]]),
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
  {
    id: "gioi-thieu", name: "Giới thiệu bản thân", note: "Nền tảng", desc: "Nói về mình cho người khác nhớ: 30 giây ở sự kiện, công việc, con đường nghề nghiệp, điểm mạnh, rồi giữ cuộc trò chuyện. Buổi nào cũng tự nói và được AI góp ý.",
    steps: TALK_STEPS,
    lessons: [
      { slug: "gioi-thieu-30-giay", title: "Giới thiệu trong 30 giây", goal: "Nói bạn là ai, giúp được gì, và kết bằng một câu hỏi lại." },
      { slug: "noi-ve-cong-viec", title: "Kể công việc cho người ngoài ngành", goal: "Tả công việc bằng từ dễ hiểu, không dùng chức danh khó." },
      { slug: "con-duong-nghe-nghiep", title: "Con đường nghề nghiệp của bạn", goal: "Kể theo ba chặng: bắt đầu, lần rẽ, bây giờ và sắp tới." },
      { slug: "diem-manh-co-bang-chung", title: "Điểm mạnh có bằng chứng", goal: "Nói một điểm mạnh và chứng minh bằng một chuyện có thật." },
      { slug: "giu-cuoc-tro-chuyen", title: "Sau lời giới thiệu: giữ cuộc trò chuyện", goal: "Phản ứng, thêm chi tiết, hỏi lại và kết thúc lịch sự." },
    ],
    exam: { slug: "thi-gioi-thieu", title: "Thi cuối module Giới thiệu bản thân", goal: "Tự giới thiệu 90 giây, rồi trò chuyện 14 lượt với AI. Đạt khi được từ 70/100.", testId: "work-gioi-thieu" },
  },
  {
    id: "trien-khai", name: "Triển khai và sắp xếp ý", note: "Nền tảng", desc: "Không còn cảnh nói một câu rồi hết ý. Học cách đào sâu một ý, chọn thứ tự, nối ý, mở và kết, so sánh rồi chốt, và trả lời câu hỏi bất ngờ.",
    steps: TALK_STEPS,
    lessons: [
      { slug: "mot-y-ba-lop", title: "Một ý, ba lớp: ý, lý do, ví dụ", goal: "Từ một ý duy nhất nói được 40 giây." },
      { slug: "sap-xep-y-theo-trinh-tu", title: "Sắp xếp ý theo trình tự", goal: "Chọn đúng khung: theo thời gian, quan trọng trước, hay vấn đề rồi giải pháp." },
      { slug: "tu-noi-khi-noi", title: "Từ nối khi nói", goal: "Dùng mười từ nối quen để người nghe theo kịp." },
      { slug: "mo-dau-va-ket-thuc", title: "Mở đầu và kết thúc cho rõ", goal: "Mở bằng chủ đề và số ý, kết bằng đề nghị và việc tiếp theo." },
      { slug: "so-sanh-roi-chot", title: "So sánh hai lựa chọn rồi chốt", goal: "So trên cùng tiêu chí, công nhận bên kia, rồi chọn." },
      { slug: "tra-loi-cau-hoi-bat-ngo", title: "Trả lời câu hỏi bất ngờ", goal: "Mua vài giây, chọn một ý, tìm ví dụ và chốt lại." },
    ],
    exam: { slug: "thi-trien-khai", title: "Thi cuối module Triển khai và sắp xếp ý", goal: "Trình bày ý kiến 2 phút, rồi bảo vệ ý kiến qua 14 lượt trò chuyện. Đạt khi được từ 70/100.", testId: "work-trien-khai" },
  },
];

/** Thi cuối khóa có 2 phần: phần kiến thức (khung buổi học) và phần nói (ModuleTest, đề "work-cuoi-khoa") */
export const WORK_FINAL: BaseExam = { slug: "thi-cuoi-khoa", title: "Thi cuối khóa, phần 1: kiến thức", goal: "24 câu nghe, từ vựng, ngữ pháp và 4 câu đọc to. Đạt khi được từ 70/100.", testId: "work-kien-thuc" };
export const FINAL_LEVEL = "cuoi-khoa";
/** Slug bài thi tự giới thiệu + hội thoại dài của 3 module tổng hợp, sau /kiem-tra-noi/. Khóa điểm: "work-<slug>" */
export const talkSlug = (level: number) => `hoi-thoai-${level}`;

export const EXAM_STEPS = steps([["lam-bai", "Làm bài", 15], ["chua-bai", "Chữa bài", 5]]);
export const BASE_COUNT = WORK_BASE.reduce((n, m) => n + m.lessons.length, 0);
/** Khóa lưu tiến độ các bước, cùng dạng "khóa/buổi" với components/courses/CourseLesson.tsx */
export const baseKey = (slug: string) => `${WORK_SLUG}/${slug}`;
export const baseHref = (slug: string) => `/khoa-hoc/${baseKey(slug)}`;

/** Vị trí của 1 buổi hoặc bài thi: tên module, và buổi/bài thi kế tiếp trong module */
export function basePlace(slug: string): { place: string; next?: BaseLesson } {
  for (const [i, m] of WORK_BASE.entries()) {
    const list = [...m.lessons, m.exam], at = list.findIndex((l) => l.slug === slug);
    if (at < 0) continue;
    return { place: `Module ${i + 1}: ${m.name}${at < m.lessons.length ? `, buổi ${at + 1}/${m.lessons.length}` : ""}`, next: list[at + 1] ?? WORK_BASE[i + 1]?.lessons[0] };
  }
  return { place: "Cuối khóa" };
}
