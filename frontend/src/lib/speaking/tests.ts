// Bài kiểm tra nói cuối module. Đề ở tests.json; sửa đề phải chép y nguyên sang backend/src/data/speakingTests.json.
import DATA from "./tests.json" with { type: "json" };
import type { Voice } from "./voices";

export type TestTask = { type: "answer" | "act" | "talk"; lesson: string; voice: Voice; say: string; vi: string; where?: string; points?: string[]; seconds: number };
export type SpeakingTest = { level: string; read: string[]; tasks: TestTask[] };
export const TESTS = DATA as Record<string, SpeakingTest>;

/** Giọng đọc mẫu câu khó: đổi vùng theo câu ở khóa người đi làm */
export const readVoice = (id: string, i: number): Voice => (id.startsWith("work") ? (["a", "us-m2", "au-f2", "uk-m2"] as const)[i % 4] : i % 2 ? "b" : "a");

/** Đạt khi tổng ≥ TOTAL và phát âm ≥ mức riêng. Bài luyện thường chỉ cần 60. */
export const PASS = { total: 70, pronunciation: { work: 80, kids: 70 } };
/** Phát âm: 70% đọc câu khó, 30% độ rõ khi tự nói. Tổng: 40% phát âm, 60% tự nói. */
export const pronunciationScore = (read: number[], free: number[]) => Math.round(100 * (0.7 * avg(read) + 0.3 * avg(free)));
export const totalScore = (pronunciation: number, speaking: number) => Math.round(0.4 * pronunciation + 0.6 * speaking);
const avg = (n: number[]) => (n.length ? n.reduce((t, x) => t + x, 0) / n.length : 0);

export const testAudioTexts = () => Object.entries(TESTS).flatMap(([id, t]) => [...t.read.map((text, i) => ({ text, voice: readVoice(id, i) })), ...t.tasks.map((k) => ({ text: k.say, voice: k.voice }))]);
