// Kiểm tra dữ liệu buổi học của khóa mới: cd frontend && node scripts/checkCourses.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { READING_01 } from "../src/lib/courseLessons/reading-01.ts";
import { PRONUNCIATION_01 } from "../src/lib/courseLessons/pronunciation-01.ts";
import { plain, testOf } from "../src/lib/courseLessons/types.ts";
import { audioSrc } from "../src/lib/speaking/lessons.ts";

const outline = fs.readFileSync(new URL("../src/lib/courses.ts", import.meta.url), "utf8");
const missing = new Set();
const audio = (text, voice = "a") => { if (!fs.existsSync(new URL(`../public${audioSrc(text, voice)}`, import.meta.url))) missing.add(`${voice}: ${text}`); };

for (const l of [READING_01, PRONUNCIATION_01]) {
  assert.ok(outline.includes(`"${l.title}"`), `${l.slug}: tên buổi không khớp đề cương trong courses.ts`);
  assert.equal(l.steps.reduce((t, s) => t + s.minutes, 0), 40, l.slug);
  assert.equal(new Set(l.steps.map((s) => s.id)).size, l.steps.length);
  const ids = new Set();
  for (const b of l.steps.flatMap((s) => s.blocks)) {
    for (const q of b.qs ?? []) {
      assert.ok(!ids.has(q.id), `trùng id ${q.id}`); ids.add(q.id);
      assert.ok(q.options[q.answer] && new Set(q.options).size === q.options.length, q.id);
      if (q.evidence) assert.ok(b.passage.paras.some((p) => p.text.includes(q.evidence) && (!p.label || q.id.length > 1 || !/[A-Z]/.test(q.id) || p.label === q.id)), `${q.id}: câu trích không có trong bài`);
      if (q.say) audio(q.say.text, q.say.voice);
    }
    if (b.t === "pick") for (const it of b.items) assert.ok(it.sentences[it.answer]);
    if (b.t === "sounds") b.items.forEach((s) => s.examples.forEach((e) => audio(e)));
    if (b.t === "pairs") b.items.flat().forEach((w) => audio(w.en));
    if (b.t === "words") b.items.forEach((w) => audio(w.en));
    for (const r of [...(b.read ?? []), ...(b.t === "lines" ? b.items : [])]) audio(plain(r.en));
  }
  assert.ok(testOf(l), l.slug);
}
assert.equal(missing.size, 0, `Thiếu giọng đọc:\n${[...missing].join("\n")}`);
console.log("Buổi học OK, đủ giọng đọc.");
