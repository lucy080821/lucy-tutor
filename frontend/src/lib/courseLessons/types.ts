// Khung dữ liệu cho mọi buổi học của khóa mới (IELTS, phát âm). Soạn buổi mới = thêm 1 file dữ liệu theo kiểu này
// rồi khai báo trong index.ts; giao diện ở components/courses/CourseLesson.tsx dựng theo từng loại `block`.
import type { SpeakingLesson } from "../speaking/lessons";
import type { Voice } from "../speaking/voices";

/** Cách đánh dấu trong chuỗi tiếng Anh: {ee} = âm 1 của buổi, <i> = âm 2, [j] = âm 3, ↗ ↘ = lên, xuống giọng */
export const plain = (s: string) => s.replace(/[{}<>[\]]|\s*[↗↘]/g, "");

export type Word = { en: string; ipa: string; vi: string; ex: string; exVi: string };

/** Bài nghe nhiều lượt nói, courseAudio.mjs ghép thành 1 file mp3 */
export type Clip = { id: string; turns: { who?: string; text: string; voice: Voice }[] };
export const clipSrc = (c: Clip) => `/audio/courses/${c.id}.mp3`;

export type Question = {
  id: string;
  /** Câu hỏi hiện trên màn hình */
  q: string;
  /** Rỗng khi là câu điền (`accept`) */
  options: string[];
  answer: number;
  /** Câu điền: mọi cách viết được chấp nhận, cách đầu tiên hiện làm đáp án. Chỗ trống trong `q` ghi "___". */
  accept?: string[];
  /** Vì sao đúng / vì sao các đáp án kia sai (tiếng Việt) */
  why: string;
  /** Câu làm bằng chứng, chép nguyên văn từ bài đọc hoặc lời thoại */
  evidence?: string;
  /** Câu hỏi nghe: đọc chuỗi này lên thay vì hiện ra */
  say?: { text: string; voice: Voice };
};
/** Bỏ hoa thường, dấu, khoảng trắng; dấu phân cách giữa hai chữ số giữ lại (4.50, 8:45). Không dùng lookbehind: Safari cũ lỗi. */
const norm = (s: string) => s.normalize("NFD").toLowerCase().replace(/(\d)[:.](?=\d)/g, "$1_").replace(/[^a-z0-9_]/g, "");
export const isRight = (q: Question, a: number | string | undefined) => q.accept ? typeof a === "string" && q.accept.some((x) => norm(x) === norm(a)) : a === q.answer;
export const answerText = (q: Question) => q.accept ? q.accept[0] : q.options[q.answer];

export type Passage = { title: string; paras: { label?: string; text: string }[] };
export type Mouth = "wide" | "relaxed" | "mid" | "open" | "teeth" | "round" | "closed" | "lip" | "pout" | "tongue-up";
export type MapItem = [kind: "road" | "water" | "green" | "building", x: number, y: number, w: number, h: number, label?: string];
/** Câu đọc to; `voice`: giọng đọc mẫu, mặc định "a" */
export type Line = { en: string; vi: string; voice?: Voice };
export type SpeakItem = { q: string; vi: string; /** Các ý gợi ý trên thẻ Part 2 */ points?: string[]; sample: string };
export type Block =
  /** `body` và `desc` của rules: đặt ý cần nhớ giữa **hai dấu sao** để tô nổi, mỗi đoạn 1 cụm ngắn là đủ */
  | { t: "text"; title?: string; body: string[] }
  | { t: "rules"; title: string; items: { name: string; desc: string }[] }
  /** Đọc trong giới hạn giờ rồi trả lời, hết giờ thì che bài */
  | { t: "skim"; seconds: number; passage: Passage; qs: Question[] }
  /** Đoạn mẫu: bật/tắt phần cần đọc, phần lướt qua mờ đi */
  | { t: "demo"; title: string; sentences: { text: string; keep: boolean }[]; note: string }
  /** Bấm vào câu chứa ý chính */
  | { t: "pick"; title: string; items: { id: string; sentences: string[]; answer: number; why: string }[] }
  | { t: "quiz"; title: string; intro?: string; passage?: Passage; clip?: Clip; qs: Question[] }
  | { t: "sounds"; items: { ipa: string; name: string; how: string; mouth: Mouth; /** Nguyên âm đôi: hình miệng lúc kết thúc */ to?: Mouth; examples: string[]; spelling: string }[] }
  /** Bảng IPA bấm nghe, mỗi ô "ký hiệu|từ có {chỗ mang âm}|nghĩa" */
  | { t: "ipa"; title: string; intro: string; groups: { name: string; note: string; items: string[] }[] }
  /** Cặp từ chỉ khác 1 âm: nghe, đọc, máy cho biết nghe ra từ nào */
  | { t: "pairs"; title: string; intro: string; items: { en: string; ipa: string; vi: string; also?: string[] }[][] }
  | { t: "lines"; title: string; intro: string; items: Line[] }
  /** Nói chuyện với AI. Lời dặn cho AI ở backend/src/data/speakingScenes.json, cùng slug với buổi học */
  | { t: "chat"; chat: SpeakingLesson["chat"]; voice: Voice }
  /** Bài có chấm: 1 trong 2 phần có thể trống. Kết quả lưu lại cho bước Chữa bài. */
  | { t: "test"; /** Bài thi: lưu điểm vào lucy_speaking_tests với khóa này */ exam?: string; /** Tên nhóm câu nối (hơn 4 lựa chọn), mặc định là chọn tiêu đề */ match?: string; /** Chỉ nghe 1 lần */ once?: boolean; image?: { src: string; alt: string }; intro: string; minutes: number; passage?: Passage; clip?: Clip; qs: Question[]; read?: Line[] }
  /** Bài mẫu tách thành phần có nhãn; `voice`: nghe được từng phần */
  | { t: "model"; title: string; intro?: string; parts: { label: string; text: string }[]; note?: string; voice?: Voice }
  /** Tự viết từng câu rồi so với câu mẫu, không chấm */
  | { t: "compose"; title: string; intro: string; items: { cue: string; sample: string; note?: string }[] }
  /** line (mặc định), bar, pie (mỗi x 1 hình tròn), table. `max`: trần của trục dọc */
  | { t: "chart"; kind?: "line" | "bar" | "pie" | "table"; title: string; unit: string; max?: number; x: string[]; series: { name: string; values: number[] }[] }
  /** Sơ đồ quy trình; `cycle`: bước cuối quay lại bước đầu */
  | { t: "process"; title: string; steps: string[]; cycle?: boolean }
  /** Bản đồ nhiều mốc năm, tọa độ trên lưới 100 × 70, phía trên là hướng bắc */
  | { t: "map"; title: string; panels: { name: string; items: MapItem[] }[] }
  /** Bài viết AI chấm (dùng /api/free-tools/writing-check, tối thiểu 50 từ) */
  | { t: "essay"; intro: string; task: "IELTS_TASK2" | "IELTS_TASK1" | "GENERAL"; prompt: string; /** Số liệu của hình, chỉ gửi cho AI vì AI không nhìn được hình */ facts?: string; min: number; sample: string; checklist: string[] }
  /** IELTS Speaking Part 2 (thẻ đề, `prep` giây chuẩn bị) hoặc Part 3 (giám khảo đọc câu hỏi), AI ước tính band. `strict`: ẩn chữ, nói 1 lần */
  | { t: "speak"; part: 2 | 3; intro: string; voice: Voice; prep?: number; seconds: number; strict?: boolean; items: SpeakItem[] }
  /** Chữa mọi bài có chấm của buổi (test, essay, speak) */
  | { t: "review" }
  /** Thẻ lật lưu vào bộ từ ôn ngắt quãng của học viên. learn = học từ mới, review = ôn từ tới hạn trong `words` */
  | { t: "cards"; mode: "learn" | "review"; words: Word[] }
  | { t: "words"; /** Chưa có mp3, dùng giọng trình duyệt */ tts?: boolean; title: string; items: { en: string; ipa: string; vi: string; ex: string }[] }
  | { t: "write"; title: string; intro: string; passage: Passage; sample: string }
  | { t: "todo"; title: string; items: string[] };

/** Phải làm từ 60% số câu/mục của bước mới được tính là xong */
export const needOf = (total: number) => Math.ceil((total * 60) / 100);
/** Số câu/mục phải làm của 1 khối. Khối chỉ đọc, xem, nghe thì là 0; bài nộp 1 lần (test, essay, cards, write) là 1. */
export function actsOf(b: Block): number {
  switch (b.t) {
    case "quiz": case "skim": return b.qs.length;
    case "pick": case "lines": case "compose": case "speak": return b.items.length;
    case "pairs": return b.items.flat().length;
    case "chat": return 3;
    case "test": case "essay": case "cards": case "write": return 1;
    default: return 0;
  }
}

export type LessonStep = { id: string; name: string; minutes: number; blocks: Block[] };
export type CourseLesson = {
  course: string;
  slug: string;
  /** Khớp đúng tên buổi trong lib/courses.ts */
  title: string;
  goal: string;
  steps: LessonStep[];
};
export type Test = Extract<Block, { t: "test" }>;
/** Khóa Speaking có trang riêng nên slug đã đủ cả đường dẫn ("part-2/…") */
export const lessonKey = (l: { course: string; slug: string }) => (l.course === "ielts-speaking" ? l.slug : `${l.course}/${l.slug}`);
