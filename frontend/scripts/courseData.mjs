// Cho Node đọc thẳng dữ liệu buổi học (.ts import nhau không ghi đuôi file) + liệt kê mọi câu cần giọng đọc.
import { registerHooks } from "node:module";
registerHooks({ resolve(s, ctx, next) { try { return next(s, ctx); } catch (e) { if (s.startsWith(".")) return next(`${s}.ts`, ctx); throw e; } } });
export const { COURSE_LESSONS } = await import("../src/lib/courseLessons/index.ts");
export const { plain, clipSrc, isRight } = await import("../src/lib/courseLessons/types.ts");
export const { TALKS } = await import("../src/lib/courseLessons/talks.ts");
export const { audioSrc } = await import("../src/lib/speaking/lessons.ts");
export const { VOICES } = await import("../src/lib/speaking/voices.ts");

/** { src, voice, text } cho từng câu lẻ, { src, turns } cho bài nghe nhiều lượt */
export function audioNeeded() {
  const all = new Map();
  const line = (text, voice = "a") => { const src = audioSrc(text, voice); all.set(src, { src, text, voice }); };
  for (const l of COURSE_LESSONS) for (const b of l.steps.flatMap((s) => s.blocks)) {
    for (const q of b.qs ?? []) if (q.say) line(q.say.text, q.say.voice);
    if (b.clip) all.set(clipSrc(b.clip), { src: clipSrc(b.clip), turns: b.clip.turns });
    if (b.t === "sounds") b.items.forEach((s) => s.examples.forEach((e) => line(e)));
    if (b.t === "pairs") b.items.flat().forEach((w) => line(w.en));
    if (b.t === "words") b.items.forEach((w) => line(w.en));
    if (b.t === "model" && b.voice) b.parts.forEach((p) => line(p.text, b.voice));
    for (const r of [...(b.read ?? []), ...(b.t === "lines" ? b.items : [])]) line(plain(r.en));
    if (b.t === "talk") TALKS[`${l.course}/${l.slug}`].tasks.forEach((t) => line(t.say, t.voice));
  }
  return [...all.values()];
}
