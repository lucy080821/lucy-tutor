// Khung dữ liệu cho mọi buổi học của khóa mới (IELTS, phát âm). Soạn buổi mới = thêm 1 file dữ liệu theo kiểu này
// rồi khai báo trong index.ts; giao diện ở components/courses/CourseLesson.tsx dựng theo từng loại `block`.
import type { Voice } from "../speaking/voices";

/** Cách đánh dấu trong chuỗi tiếng Anh: {ee} = âm dài /iː/ (hoặc âm 1), <i> = âm ngắn /ɪ/ (hoặc âm 2) */
export const plain = (s: string) => s.replace(/[{}<>]/g, "");

export type Question = {
  id: string;
  /** Câu hỏi hiện trên màn hình */
  q: string;
  options: string[];
  answer: number;
  /** Vì sao đúng / vì sao các đáp án kia sai (tiếng Việt) */
  why: string;
  /** Câu làm bằng chứng, chép nguyên văn từ bài đọc */
  evidence?: string;
  /** Câu hỏi nghe: đọc chuỗi này lên thay vì hiện ra */
  say?: { text: string; voice: Voice };
};
export type Passage = { title: string; paras: { label?: string; text: string }[] };
export type Block =
  | { t: "text"; title?: string; body: string[] }
  | { t: "rules"; title: string; items: { name: string; desc: string }[] }
  /** Đọc trong giới hạn giờ rồi trả lời, hết giờ thì che bài */
  | { t: "skim"; seconds: number; passage: Passage; qs: Question[] }
  /** Đoạn mẫu: bật/tắt phần cần đọc, phần lướt qua mờ đi */
  | { t: "demo"; title: string; sentences: { text: string; keep: boolean }[]; note: string }
  /** Bấm vào câu chứa ý chính */
  | { t: "pick"; title: string; items: { id: string; sentences: string[]; answer: number; why: string }[] }
  | { t: "quiz"; title: string; intro?: string; qs: Question[] }
  | { t: "sounds"; items: { ipa: string; name: string; how: string; mouth: "wide" | "relaxed"; examples: string[]; spelling: string }[] }
  /** Cặp từ chỉ khác 1 âm: nghe, đọc, máy cho biết nghe ra từ nào */
  | { t: "pairs"; title: string; intro: string; items: { en: string; ipa: string; vi: string; also?: string[] }[][] }
  | { t: "lines"; title: string; intro: string; items: { en: string; vi: string }[] }
  /** Bài có chấm: 1 trong 2 phần có thể trống. Kết quả lưu lại cho bước Chữa bài. */
  | { t: "test"; intro: string; minutes: number; passage?: Passage; qs: Question[]; read?: { en: string; vi: string }[] }
  | { t: "review" }
  | { t: "words"; title: string; items: { en: string; ipa: string; vi: string; ex: string }[] }
  | { t: "write"; title: string; intro: string; passage: Passage; sample: string }
  | { t: "todo"; title: string; items: string[] };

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
export const testOf = (l: CourseLesson) => l.steps.flatMap((s) => s.blocks).find((b): b is Test => b.t === "test")!;
