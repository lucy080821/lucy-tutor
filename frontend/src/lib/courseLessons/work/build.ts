// Hàm soạn buổi cho các module nền tảng: tên, mục tiêu và các bước lấy từ speaking/workBase.ts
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

const pair = (rows: string[]) => rows.map((r) => r.split(" | ") as [string, string]);
type T = { warm: Question[]; how: string[]; rules: string[]; sample: string; drill: Question[]; write: string[]; lines: string[]; practice: string };
/** Buổi học nói thành bài (module Giới thiệu bản thân, Triển khai ý): bài mẫu → luyện từng phần → nói theo → tự nói, AI góp ý */
export const talkLesson = (slug: string, t: T): CourseLesson => base(slug, [
  [{ t: "quiz", title: "Bạn chọn câu nào?", qs: num("k", t.warm) }],
  [{ t: "text", body: t.how }, { t: "rules", title: "Khung để nói", items: pair(t.rules).map(([name, desc]) => ({ name, desc })) },
    { t: "model", title: "Nghe thử một bài", note: "Mỗi dòng ứng với một phần của khung.", parts: t.sample.split(" | ").map((text, i) => ({ label: `Phần ${i + 1}`, text })) }],
  [{ t: "quiz", title: "Luyện nhanh", qs: num("b", t.drill) }, { t: "compose", title: "Viết từng phần của bạn", intro: "Dùng chuyện thật của bạn. Viết xong mới xem câu mẫu.", items: pair(t.write).map(([cue, sample]) => ({ cue, sample })) }],
  [{ t: "lines", title: "Nói theo cho trôi", intro: "Nghe, nói theo, rồi ghi âm để máy chấm phát âm.", items: pair(t.lines).map(([en, vi]) => ({ en, vi })) }],
  [{ t: "talk", id: t.practice }],
]);
/** Bài thi tự nói và hội thoại dài */
export const talkExam = (e: BaseExam): CourseLesson => ({ course: WORK_SLUG, slug: e.slug, title: e.title, goal: e.goal, steps: [{ id: "lam-bai", name: "Làm bài", minutes: 15, blocks: [{ t: "talk", id: e.testId }] }] });
