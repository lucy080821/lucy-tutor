// Hàm rút gọn khi soạn đề Writing: đề Task 1, Task 2, đoạn ngắn, biểu đồ kèm số liệu cho AI.
import type { Block } from "./types";

export type Essay = Extract<Block, { t: "essay" }>;
export const short = (min: number, intro: string, prompt: string, facts: string | undefined, sample: string, ...checklist: string[]): Essay => ({ t: "essay", task: "GENERAL", min, intro, prompt, facts, sample, checklist });
export const task1 = (intro: string, topic: string, facts: string, sample: string, ...checklist: string[]): Essay => ({
  t: "essay", task: "IELTS_TASK1", min: 150, intro, facts, sample, checklist,
  prompt: `${topic}\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\nWrite at least 150 words.`,
});
export const task2 = (prompt: string, sample: string, ...checklist: string[]): Essay => ({
  t: "essay", task: "IELTS_TASK2", min: 250, intro: "Viết cả bài từ dàn ý ở bước trước, 25 phút. Bài thi thật cho 40 phút, gồm cả lập dàn ý và soát lại.",
  prompt: `${prompt}\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\nWrite at least 250 words.`, sample, checklist,
});
export type ChartB = Extract<Block, { t: "chart" }>;
export const chart = (kind: ChartB["kind"], title: string, unit: string, max: number, x: string[], ...series: [string, number[]][]): ChartB => ({ t: "chart", kind, title, unit, max, x, series: series.map(([name, values]) => ({ name, values })) });
export const facts = (b: ChartB) => `Data (${b.unit || "number"}): ${b.series.map((s) => `${s.name}: ${s.values.map((v, i) => `${v} in ${b.x[i]}`).join(", ")}`).join(". ")}.`;
