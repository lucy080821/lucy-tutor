// Hàm soạn buổi cho 3 module nền tảng: tên, mục tiêu và các bước lấy từ speaking/workBase.ts
import { EXAM_STEPS, WORK_BASE, WORK_SLUG, type BaseExam } from "../../speaking/workBase";
import type { SpeakingLesson } from "../../speaking/lessons";
import type { Voice } from "../../speaking/voices";
import { mc } from "../build";
import type { Block, CourseLesson, Question, Test } from "../types";

/** `talk`, `dich`: mỗi dòng 1 câu, các cột cách nhau bằng " | " (ai nói | tiếng Anh | dịch; tiếng Việt | câu mẫu | ghi chú) */
export type Extra = { title: string; cast: Record<string, Voice>; talk: string; qs: Question[]; dich: string; chat: Omit<SpeakingLesson["chat"], "voice"> & { voice: Voice }; test: Question[] };
const rows = (raw: string) => raw.trim().split("\n").map((l) => l.split(" | "));
/** 6 bước thực hành chung, đúng thứ tự PRACTICE ở workBase.ts. Mỗi lượt thoại 1 file giọng đọc, dùng cho cả bài nghe, câu nói theo và câu đọc to. */
const practice = (slug: string, x: Extra): Block[][] => {
  const lines = rows(x.talk).map(([who, en, vi]) => ({ who, en, vi, voice: x.cast[who] }));
  const { voice, ...chat } = x.chat;
  const read = lines.map((l) => l.en.length).sort((a, b) => b - a)[3];
  return [
    [{ t: "quiz", title: x.title, intro: "Lần 1 nghe để nắm chuyện gì đang xảy ra. Lần 2 nghe rồi trả lời. Lần 3 mở lời thoại, vừa nghe vừa nhìn chữ.", clip: { id: `work-${slug}`, turns: lines.map(({ who, en, voice }) => ({ who, text: en, voice })) }, qs: num("x", x.qs) }],
    [{ t: "lines", title: "Nói lại cả cuộc trò chuyện", intro: "Nghe từng câu, nhại đúng nhịp và ngữ điệu của người nói, rồi ghi âm. Xong một lượt thì thử nói lại mà không nhìn chữ.", items: lines.map(({ en, vi, voice }) => ({ en, vi, voice })) }],
    [{ t: "compose", title: "Nói ngay bằng tiếng Anh", intro: "Nhìn câu tiếng Việt, nói to câu tiếng Anh trước, rồi gõ lại và so với mẫu. Khác mẫu mà đủ ý, đúng ngữ pháp thì vẫn tốt.", items: rows(x.dich).map(([cue, sample, note]) => ({ cue, sample, note })) }],
    [{ t: "chat", chat: { ...chat, voice: "a" }, voice }],
    [{ t: "test", minutes: 11, intro: "10 câu hỏi và 4 câu đọc to, không tính vào điểm thi. Phần này cho biết bạn đã chắc bài chưa.", qs: num("c", x.test), read: lines.filter((l) => l.en.length >= read).slice(0, 4).map(({ en, vi, voice }) => ({ en, vi, voice })) }],
    [{ t: "review" }],
  ];
};

/** `blocks`: các bước riêng của module, phần thực hành chung chen trước bước cuối */
export const base = (slug: string, blocks: Block[][], extra: Extra): CourseLesson => {
  const m = WORK_BASE.find((x) => x.lessons.some((l) => l.slug === slug))!;
  const l = m.lessons.find((x) => x.slug === slug)!;
  const all = [...blocks.slice(0, -1), ...practice(slug, extra), ...blocks.slice(-1)];
  return { course: WORK_SLUG, ...l, steps: m.steps.map((s, i) => ({ ...s, blocks: all[i] })) };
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
