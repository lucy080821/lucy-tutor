// Câu hỏi phần tự nói của khóa IELTS Speaking. Sửa đề phải chép courseTalks.json sang backend/src/data/courseTalks.json (checkCourses.mjs so 2 bản).
import DATA from "./courseTalks.json" with { type: "json" };
import type { Voice } from "../speaking/voices";

export type TalkTask = { type: "answer"; voice: Voice; say: string; vi: string; seconds: number; points: string[] };
export const TALKS = DATA as Record<string, { level: string; tasks: TalkTask[] }>;
