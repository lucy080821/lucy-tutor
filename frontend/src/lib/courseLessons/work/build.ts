// Hàm soạn buổi cho 3 module nền tảng: tên, mục tiêu và các bước lấy từ speaking/workBase.ts
import { EXAM_STEPS, WORK_BASE, WORK_SLUG, type BaseExam } from "../../speaking/workBase";
import type { Voice } from "../../speaking/voices";
import { mc } from "../build";
import type { Block, CourseLesson, Question, Test } from "../types";

export const base = (slug: string, blocks: Block[][]): CourseLesson => {
  const m = WORK_BASE.find((x) => x.lessons.some((l) => l.slug === slug))!;
  const l = m.lessons.find((x) => x.slug === slug)!;
  return { course: WORK_SLUG, ...l, steps: m.steps.map((s, i) => ({ ...s, blocks: blocks[i] })) };
};
export const exam = (e: BaseExam, test: Omit<Test, "t" | "exam">): CourseLesson => ({
  course: WORK_SLUG, slug: e.slug, title: e.title, goal: e.goal,
  steps: [{ ...EXAM_STEPS[0], minutes: test.minutes, blocks: [{ t: "test", exam: e.testId, ...test }] }, { ...EXAM_STEPS[1], blocks: [{ t: "review" }] }],
});
/** Đánh id theo thứ tự (id là khóa lưu bài làm: bài thi đã có người làm thì chỉ thêm câu ở cuối) */
export const num = (prefix: string, qs: Question[]): Question[] => qs.map((q, i) => ({ ...q, id: `${prefix}${i + 1}` }));
/** Câu chọn không cần id, dùng kèm num() */
export const ask = (q: string, options: string[], answer: number, why: string) => mc("", q, options, answer, why);
export const hear = (text: string, options: string[], answer: number, why: string, voice: Voice = "a", q = "Bạn nghe thấy từ nào?") => mc("", q, options, answer, why, { say: { text, voice } });
