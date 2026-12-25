// Kiểm tra dữ liệu buổi học của khóa mới: cd frontend && node scripts/checkCourses.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { COURSE_LESSONS, TALKS, audioNeeded, isRight } from "./courseData.mjs";

const { IELTS_COURSES, OTHER_COURSES } = await import("../src/lib/courses.ts");
const text = (rel) => fs.readFileSync(new URL(rel, import.meta.url), "utf8");
assert.equal(text("../src/lib/courseLessons/courseTalks.json"), text("../../backend/src/data/courseTalks.json"), "courseTalks.json hai bên khác nhau");

// Chấm câu điền
const q = { accept: ["4.50"] };
assert.ok(isRight(q, "4:50") && isRight(q, " 4.50 ") && !isRight(q, "450") && !isRight(q, "") && !isRight(q, undefined));
assert.ok(isRight({ accept: ["g.miller@fastpost.com"] }, "G.Miller@fastpost.com") && isRight({ accept: ["café"] }, "Cafe") && !isRight({ accept: ["towels"] }, "towel"));

for (const c of [...IELTS_COURSES, ...OTHER_COURSES].filter((x) => !x.open)) {
  const names = c.modules.flatMap((m) => m.lessons);
  const have = COURSE_LESSONS.filter((l) => l.course === c.slug).map((l) => l.title);
  assert.deepEqual(have, names.slice(0, have.length), `${c.slug}: tên hoặc thứ tự buổi không khớp đề cương`);
  assert.equal(have.length, c.ready ?? 0, `${c.slug}: sửa "ready" trong courses.ts`);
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
      assert.ok(b.prompt.length <= 600 && b.min >= 50 && words >= b.min && words <= 350, `${id}: đề hoặc bài mẫu sai độ dài (${words} từ)`);
    }
    if (b.t === "talk") assert.equal(TALKS[id]?.tasks.length, b.samples.length, `${id}: số câu mẫu`);
  }
  assert.ok(blocks.some((b) => ["test", "essay", "talk"].includes(b.t)) && blocks.some((b) => b.t === "review"), id);
}
const missing = audioNeeded().filter((a) => !fs.existsSync(new URL(`../public${a.src}`, import.meta.url)));
assert.equal(missing.length, 0, `Thiếu ${missing.length} giọng đọc, chạy courseAudio.mjs:\n${missing.slice(0, 15).map((a) => a.src).join("\n")}`);
console.log(`${COURSE_LESSONS.length} buổi học OK, đủ giọng đọc.`);
