// Đề đủ cuối khóa: mỗi khóa 2 đề (thi-thu: tạm dừng, gợi ý, chữa từng câu; thi-that: đúng giờ, nộp xong mới biết).
import type { Clip } from "../courseLessons/types";
export type Mode = "thi-thu" | "thi-that";
export const MODE_NAME: Record<Mode, string> = { "thi-thu": "Thi thử", "thi-that": "Thi thật" };

/** [câu hỏi, đáp án (vị trí lựa chọn hoặc các cách viết được nhận), vì sao, câu trích nguyên văn] */
export type Row = [q: string, answer: number | string[], why: string, evidence: string];
export type Group = {
  /** Tên dạng câu, dùng để thống kê sau khi thi */
  kind: string;
  /** Trỏ tới module luyện dạng này: tên module trong courses.ts */
  module: string;
  instruction: string;
  options?: string[];
  rows: Row[];
};
export type ExamPart = { title: string; paras?: string[]; /** Đoạn có nhãn A, B, C */ labels?: boolean; clip?: Clip; groups: Group[] };
export type CourseExam = { course: string; mode: Mode; minutes: number; parts: ExamPart[] };

export const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
export const YNNG = ["YES", "NO", "NOT GIVEN"];
/** Trắc nghiệm: mỗi câu có lựa chọn riêng nên tách thành nhóm 1 câu cùng hướng dẫn */
export const choice = (module: string, rows: [q: string, options: string[], answer: number, why: string, evidence: string][]): Group[] =>
  rows.map(([q, options, a, why, ev]) => ({ kind: "Multiple Choice", module, instruction: "Choose the correct letter, A, B, C or D.", options, rows: [[q, a, why, ev]] }));

export type Item = { n: number; part: number; group: Group; q: string; answer: number | string[]; why: string; evidence: string };
export const examItems = (e: CourseExam): Item[] => {
  let n = 0;
  return e.parts.flatMap((p, part) => p.groups.flatMap((group) => group.rows.map(([q, answer, why, evidence]) => ({ n: ++n, part, group, q, answer, why, evidence }))));
};
const norm = (s: string) => s.normalize("NFD").toLowerCase().replace(/(\d)[:.](?=\d)/g, "$1_").replace(/[^a-z0-9_]/g, "");
export const itemRight = (i: Item, a: number | string | undefined) => (Array.isArray(i.answer) ? typeof a === "string" && i.answer.some((x) => norm(x) === norm(a)) : a !== undefined && Number(a) === i.answer);
export const itemAnswer = (i: Item) => (Array.isArray(i.answer) ? i.answer[0] : i.group.options![i.answer]);
