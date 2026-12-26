// Hàm rút gọn khi soạn buổi học: 6 bước cố định, câu chọn và câu điền.
import type { Voice } from "../speaking/voices";
import type { Block, Clip, CourseLesson, Passage, Question, SpeakItem, Test } from "./types";

export const STEPS = [["khoi-dong", "Khởi động", 3], ["bai-giang", "Bài giảng ngắn", 8], ["luyen-tung-buoc", "Luyện từng bước", 12], ["lam-bai", "Làm bài có chấm", 12], ["chua-bai", "Chữa bài", 3], ["bai-ve-nha", "Bài về nhà", 2]] as const;
type Six = [Block[], Block[], Block[], Block[], Block[], Block[]];
/** `minutes`: đổi số phút 6 bước khi cần, tổng vẫn 40 */
export const lesson = (course: string, slug: string, title: string, goal: string, blocks: Six, minutes?: number[]): CourseLesson =>
  ({ course, slug, title, goal, steps: STEPS.map(([id, name, m], i) => ({ id, name, minutes: minutes?.[i] ?? m, blocks: blocks[i] })) });

/** Bài kiểm tra cuối module: 1 bài có chấm rồi chữa bài. Điểm lưu ở lucy_speaking_tests, khóa "<khóa>-m<số module>" */
export const moduleTestId = (course: string, n: number) => `${course}-m${n}`;
export const moduleTestSlug = (n: number) => `kiem-tra-module-${n}`;
type Essay = Extract<Block, { t: "essay" }>;
export const moduleTest = (course: string, n: number, goal: string, minutes: number, block: Omit<Test, "exam" | "minutes"> | Omit<Essay, "exam">, before: Block[] = []): CourseLesson => ({
  course, slug: moduleTestSlug(n), title: `Kiểm tra cuối module ${n}`, goal,
  steps: [
    { id: "lam-bai", name: "Làm bài", minutes, blocks: [...before, block.t === "test" ? { ...block, minutes, exam: moduleTestId(course, n) } : { ...block, exam: moduleTestId(course, n) }] },
    { id: "chua-bai", name: "Chữa bài", minutes: 5, blocks: [{ t: "review" }] },
  ],
});

type Extra = Pick<Question, "evidence" | "say">;
export const mc = (id: string, q: string, options: string[], answer: number, why: string, x: Extra = {}): Question => ({ id, q, options, answer, why, ...x });
export const fill = (id: string, q: string, accept: string[], why: string, x: Extra = {}): Question => ({ id, q, options: [], answer: -1, accept, why, ...x });

export const TF = ["True", "False", "Not Given"];
export const YN = ["Yes", "No", "Not Given"];
/** "từ | phiên âm | nghĩa | ví dụ", đọc bằng giọng trình duyệt */
export const words = (title: string, rows: string[]): Block => ({ t: "words", tts: true, title, items: rows.map((r) => { const [en, ipa, vi, ex] = r.split(" | "); return { en, ipa, vi, ex }; }) });
/** Bài đọc: mỗi chuỗi 1 đoạn, tự gắn nhãn A, B, C */
export const passage = (title: string, ...texts: string[]): Passage => ({ title, paras: texts.map((text, i) => ({ label: String.fromCharCode(65 + i), text })) });
export const todo = (title: string, ...items: string[]): Block[] => [{ t: "todo", title, items }];
/** "tên | giải thích" */
export const rules = (title: string, ...rows: string[]): Block => ({ t: "rules", title, items: rows.map((r) => { const [name, desc] = r.split(" | "); return { name, desc }; }) });
/** Bài nghe, mỗi dòng: [ai nói, lời] */
export const talk = (id: string, voices: Record<string, Voice>, lines: [string, string][]): Clip => ({ id, turns: lines.map(([who, text]) => ({ who, text, voice: voices[who] })) });
/** "gợi ý | câu mẫu | ghi chú" */
export const compose = (title: string, intro: string, ...rows: string[]): Block => ({ t: "compose", title, intro, items: rows.map((r) => { const [cue, sample, note] = r.split(" | "); return { cue, sample, note }; }) });
/** "nhãn | đoạn mẫu" */
export const model = (title: string, note: string | undefined, ...rows: string[]): Block => ({ t: "model", title, note, parts: rows.map((r) => { const [label, text] = r.split(" | "); return { label, text }; }) });
/** Thẻ đề Part 2: [đề, nghĩa, 4 ý "a | b | c | d", bài mẫu] */
export type CardRow = [q: string, vi: string, points: string, sample: string];
export const cardItem = ([q, vi, points, sample]: CardRow): SpeakItem => ({ q, vi, points: points.split(" | "), sample });
export const cards = (voice: Voice, strict: boolean, intro: string, ...rows: CardRow[]): Block => ({ t: "speak", part: 2, voice, intro, prep: 60, seconds: 120, strict, items: rows.map(cardItem) });
/** Câu hỏi Part 3: [câu hỏi, nghĩa, câu mẫu] */
export const ask = (voice: Voice, strict: boolean, intro: string, ...rows: [q: string, vi: string, sample: string][]): Block => ({ t: "speak", part: 3, voice, intro, seconds: 60, strict, items: rows.map(([q, vi, sample]) => ({ q, vi, sample })) });
