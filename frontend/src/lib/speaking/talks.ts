// Bài tự nói (luyện trong buổi học) và bài thi "tự giới thiệu + hội thoại dài". Đề ở talks.json; sửa đề phải chép y nguyên sang
// backend/src/data/speakingTalks.json. Bài thi có `chat`; id dạng "<khóa>-..." cũng là khóa lưu điểm trong lucy_speaking_tests.
import DATA from "./talks.json" with { type: "json" };
import type { Voice } from "./voices";

export type Talk = {
  title?: string;
  level: string;
  /** `min`: số từ tối thiểu để không bị trừ điểm */
  intro: { vi: string; points: string[]; seconds: number; min: number; sample?: string };
  /** `turns`: số lượt nói của người học */
  chat?: { voice: Voice; turns: number; who: string; persona: string; topics: string[]; opener: string; openerVi: string };
};
export const TALKS = DATA as Record<string, Talk>;
export const TALK_PASS = 70;
export const talkAudioTexts = () => Object.values(TALKS).flatMap((t) => (t.chat ? [{ text: t.chat.opener, voice: t.chat.voice }] : []));
