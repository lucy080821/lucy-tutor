// Kiểm tra dữ liệu buổi học của khóa mới: cd frontend && node scripts/checkCourses.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { COURSE_LESSONS, audioNeeded, isRight } from "./courseData.mjs";

const { OUTLINED } = await import("../src/lib/courses.ts");
const { COURSE_EXAMS } = await import("../src/lib/courseExams/index.ts");
const { examItems, itemRight } = await import("../src/lib/courseExams/types.ts");

// Chấm câu điền
const q = { accept: ["4.50"] };
assert.ok(isRight(q, "4:50") && isRight(q, " 4.50 ") && !isRight(q, "450") && !isRight(q, "") && !isRight(q, undefined));
assert.ok(isRight({ accept: ["g.miller@fastpost.com"] }, "G.Miller@fastpost.com") && isRight({ accept: ["café"] }, "Cafe") && !isRight({ accept: ["towels"] }, "towel"));

for (const c of OUTLINED) {
  const names = c.modules.flatMap((m) => m.lessons);
  const own = COURSE_LESSONS.filter((l) => l.course === c.slug);
  const have = own.map((l) => l.title);
  assert.deepEqual(have, names.slice(0, have.length), `${c.slug}: tên hoặc thứ tự buổi không khớp đề cương`);
  assert.deepEqual(own.map((l) => l.slug), c.slugs ?? [], `${c.slug}: sửa "slugs" trong courses.ts`);
  if (c.open) assert.equal(have.length, names.length, `${c.slug}: chưa đủ buổi mà đã mở`);
  for (const e of COURSE_EXAMS.filter((x) => x.course === c.slug)) for (const i of examItems(e)) {
    const at = `${c.slug} ${e.mode} câu ${i.n}`;
    assert.ok(c.modules.some((m) => m.name === i.group.module), `${at}: không có module ${i.group.module}`);
    assert.ok(itemRight(i, Array.isArray(i.answer) ? i.answer[0] : i.answer) && (Array.isArray(i.answer) ? !i.group.options : i.group.options[i.answer]), at);
    const p = e.parts[i.part];
    assert.ok([...(p.paras ?? []), ...(p.clip?.turns.map((t) => t.text) ?? [])].some((t) => t.includes(i.evidence)), `${at}: câu trích không có trong bài`);
  }
}
assert.equal(new Set(COURSE_LESSONS.map((l) => `${l.course}/${l.slug}`)).size, COURSE_LESSONS.length);

for (const l of COURSE_LESSONS) {
  const id = `${l.course}/${l.slug}`;
  assert.equal(l.steps.reduce((t, s) => t + s.minutes, 0), 40, id);
  assert.equal(new Set(l.steps.map((s) => s.id)).size, 6, id);
  const ids = new Set();
  const blocks = l.steps.flatMap((s) => s.blocks);
  for (const b of blocks) {
    const source = [...(b.passage?.paras ?? []), ...(b.clip?.turns ?? [])].map((p) => p.text);
    for (const x of b.qs ?? []) {
      const at = `${id} câu ${x.id}`;
      assert.ok(!ids.has(x.id), `${at}: trùng id`); ids.add(x.id);
      if (x.accept) assert.ok(x.accept.length && x.accept.every((a) => isRight(x, a)), at);
      else assert.ok(x.options[x.answer] && new Set(x.options).size === x.options.length, at);
      if (b.t === "test" && x.accept) assert.equal(x.q.split("___").length, 2, `${at}: cần đúng 1 chỗ trống`);
      if (b.t === "test" && source.length) assert.ok(x.evidence, `${at}: thiếu câu trích`);
      if (x.evidence) assert.ok(source.some((p) => p.includes(x.evidence)), `${at}: câu trích không có trong bài`);
    }
    if (b.t === "pick") for (const it of b.items) assert.ok(it.sentences[it.answer], id);
    if (b.t === "essay") {
      const words = b.sample.match(/[A-Za-z0-9'’-]+/g).length;
      assert.ok(`${b.prompt}${b.facts ?? ""}`.length < 1200 && b.min >= 50 && words >= b.min && words <= 350, `${id}: đề hoặc bài mẫu sai độ dài (${words} từ)`);
    }
  }
  assert.ok(blocks.some((b) => ["test", "essay", "speak"].includes(b.t)) && blocks.some((b) => b.t === "review"), id);
}
for (const e of COURSE_EXAMS.filter((x) => x.parts.some((p) => p.groups))) assert.equal(examItems(e).length, 40, `${e.course} ${e.mode}: phải đủ 40 câu`);
const { IELTS_MORE } = await import("../src/lib/speaking/ielts.ts");
assert.deepEqual(COURSE_LESSONS.filter((l) => l.course === "ielts-speaking").map(({ slug, title }) => ({ slug, title })), IELTS_MORE.flatMap((m) => m.lessons), "IELTS_MORE trong ielts.ts không khớp bài học");
for (const b of COURSE_LESSONS.flatMap((l) => l.steps.flatMap((s) => s.blocks)).filter((b) => b.t === "speak")) for (const i of b.items) {
  const n = i.sample.split(/\s+/).length;
  assert.ok(b.part === 2 ? i.points.length === 4 && n >= 190 && n <= 330 : n >= 45 && n <= 95, `${i.q}: ${n} từ`);
}
const { WRITING_EXAMS, writingPrompt } = await import("../src/lib/courseExams/writing.ts");
const count = (t) => t.match(/[A-Za-z0-9'’-]+/g).length;
for (const e of WRITING_EXAMS) for (const t of e.tasks) assert.ok(count(t.sample) >= t.min && count(t.sample) <= 350 && `${writingPrompt(t)}${t.facts ?? ""}`.length < 1200, `Writing ${e.mode} ${t.task}: ${count(t.sample)} từ`);
const missing = audioNeeded().filter((a) => !fs.existsSync(new URL(`../public${a.src}`, import.meta.url)));
assert.equal(missing.length, 0, `Thiếu ${missing.length} giọng đọc, chạy courseAudio.mjs:\n${missing.slice(0, 15).map((a) => a.src).join("\n")}`);
console.log(`${COURSE_LESSONS.length} buổi học, ${COURSE_EXAMS.length} đề thi OK, đủ giọng đọc.`);
