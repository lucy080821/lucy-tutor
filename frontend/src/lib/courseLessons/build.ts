// Hàm rút gọn khi soạn buổi học: 6 bước cố định, câu chọn và câu điền.
import type { Block, CourseLesson, Question } from "./types";

const STEPS = [["khoi-dong", "Khởi động", 3], ["bai-giang", "Bài giảng ngắn", 8], ["luyen-tung-buoc", "Luyện từng bước", 12], ["lam-bai", "Làm bài có chấm", 12], ["chua-bai", "Chữa bài", 3], ["bai-ve-nha", "Bài về nhà", 2]] as const;
type Six = [Block[], Block[], Block[], Block[], Block[], Block[]];
export const lesson = (course: string, slug: string, title: string, goal: string, blocks: Six): CourseLesson =>
  ({ course, slug, title, goal, steps: STEPS.map(([id, name, minutes], i) => ({ id, name, minutes, blocks: blocks[i] })) });

type Extra = Pick<Question, "evidence" | "say">;
export const mc = (id: string, q: string, options: string[], answer: number, why: string, x: Extra = {}): Question => ({ id, q, options, answer, why, ...x });
export const fill = (id: string, q: string, accept: string[], why: string, x: Extra = {}): Question => ({ id, q, options: [], answer: -1, accept, why, ...x });
