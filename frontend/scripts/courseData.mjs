// Cho Node đọc thẳng dữ liệu buổi học (.ts import nhau không ghi đuôi file) + liệt kê mọi câu cần giọng đọc.
import { registerHooks } from "node:module";
registerHooks({ resolve(s, ctx, next) { try { return next(s, ctx); } catch (e) { if (s.startsWith(".")) return next(`${s}.ts`, ctx); throw e; } } });
export const { COURSE_LESSONS } = await import("../src/lib/courseLessons/index.ts");
export const { COURSE_EXAMS } = await import("../src/lib/courseExams/index.ts");
export const PLACEMENT = await import("../src/lib/placement.ts");
export const { plain, clipSrc, isRight } = await import("../src/lib/courseLessons/types.ts");
export const { audioSrc } = await import("../src/lib/speaking/lessons.ts");
export const { VOICES } = await import("../src/lib/speaking/voices.ts");

/** { src, voice, text } cho từng câu lẻ, { src, turns } cho bài nghe nhiều lượt */
export function audioNeeded() {
  const all = new Map();
  const line = (text, voice = "a") => { const src = audioSrc(text, voice); all.set(src, { src, text, voice }); };
  for (const l of COURSE_LESSONS) for (const b of l.steps.flatMap((s) => s.blocks)) {
    for (const q of b.qs ?? []) if (q.say) line(q.say.text, q.say.voice);
    if (b.t === "chat") line(b.chat.opener, b.voice);
    if (b.clip) all.set(clipSrc(b.clip), { src: clipSrc(b.clip), turns: b.clip.turns });
    if (b.t === "speak" && b.part === 3) b.items.forEach((i) => line(i.q, b.voice));
    if (b.t === "sounds") b.items.forEach((s) => s.examples.forEach((e) => line(e)));
    if (b.t === "ipa") b.groups.forEach((g) => g.items.forEach((i) => line(plain(i.split("|")[1]))));
    if (b.t === "pairs") b.items.flat().forEach((w) => line(w.en));
    if (b.t === "cards") b.words.forEach((w) => line(w.en));
    if (b.t === "words" && !b.tts) b.items.forEach((w) => line(w.en));
    if (b.t === "model" && b.voice) b.parts.forEach((p) => line(p.text, b.voice));
    for (const r of [...(b.read ?? []), ...(b.t === "lines" ? b.items : [])]) line(plain(r.en), r.voice);
  }
  for (const { clip } of PLACEMENT.LISTEN) all.set(clipSrc(clip), { src: clipSrc(clip), turns: clip.turns });
  for (const i of PLACEMENT.SPEAK) line(i.q);
  for (const { clip } of COURSE_EXAMS.flatMap((e) => e.parts)) if (clip) all.set(clipSrc(clip), { src: clipSrc(clip), turns: clip.turns });
  return [...all.values()];
}
