// Kiểm tra dữ liệu buổi học của khóa mới: cd frontend && node scripts/checkCourses.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { COURSE_LESSONS, audioNeeded, isRight } from "./courseData.mjs";

const { IELTS_COURSES, OTHER_COURSES } = await import("../src/lib/courses.ts");
const { WORK_BASE, WORK_FINAL, WORK_SLUG, basePlace } = await import("../src/lib/speaking/workBase.ts");
const { nextLesson } = await import("../src/lib/speaking/courses.ts");
const { WORK_LESSONS } = await import("../src/lib/speaking/work.ts");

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

// Khóa người đi làm: buổi và bài thi khớp khung ở workBase.ts
const work = COURSE_LESSONS.filter((l) => l.course === WORK_SLUG);
assert.deepEqual(work.map((l) => l.slug), [...WORK_BASE.flatMap((m) => [...m.lessons, m.exam]), WORK_FINAL].map((l) => l.slug));
assert.equal(basePlace("am-cuoi").next.slug, "duoi-s-va-ed");
assert.equal(basePlace("thi-phat-am").next.slug, WORK_BASE[1].lessons[0].slug);
assert.equal(basePlace("thi-tu-vung").next, undefined);
const vocab = work.flatMap((l) => l.steps.flatMap((s) => s.blocks)).filter((b) => b.t === "cards" && b.mode === "learn").flatMap((b) => b.words);
assert.equal(vocab.length, 96);
assert.equal(new Set(vocab.map((w) => w.en.toLowerCase())).size, 96, "từ vựng bị trùng giữa các chủ đề");
for (const w of vocab) assert.ok(w.exVi && new RegExp(`\\b${w.en}\\b`, "i").test(w.ex), `${w.en}: thiếu cột hoặc câu ví dụ không có nguyên dạng của từ`);
const taught = new Set(WORK_LESSONS.flatMap((l) => l.vocab.map((v) => v.en.toLowerCase())));
console.log(`Từ trùng với 12 buổi tổng hợp: ${vocab.filter((w) => taught.has(w.en.toLowerCase())).map((w) => w.en).join(", ") || "không"}`);
// Học tiếp: người học dở phần sau không bị kéo về đầu
const L = [1, 2, 3, 4], next = (done, started) => nextLesson(L, (x) => done.includes(x), (x) => started.includes(x));
assert.deepEqual([next([], []), next([1], [1]), next([3], [3]), next([3, 4], [3, 4]), next(L, L)], [1, 2, 4, 1, undefined]);

for (const l of COURSE_LESSONS) {
  const id = `${l.course}/${l.slug}`, isWork = l.course === WORK_SLUG;
  if (!isWork) assert.equal(l.steps.reduce((t, s) => t + s.minutes, 0), 40, id);
  if (!isWork) assert.equal(new Set(l.steps.map((s) => s.id)).size, 6, id);
  assert.ok(l.steps.every((s) => s.blocks?.length), `${id}: có bước trống`);
  const ids = new Set();
  const blocks = l.steps.flatMap((s) => s.blocks);
  for (const b of blocks) {
    const source = [...(b.passage?.paras ?? []), ...(b.clip?.turns ?? [])].map((p) => p.text);
    for (const x of b.qs ?? []) {
      const at = `${id} câu ${x.id}`;
      assert.ok(!ids.has(x.id), `${at}: trùng id`); ids.add(x.id);
      if (x.accept) assert.ok(x.accept.length && x.accept.every((a) => isRight(x, a)), at);
      else assert.ok(x.options[x.answer] && new Set(x.options).size === x.options.length, at);
      if (isWork && !x.accept) assert.ok(x.options.length <= 4, `${at}: quá 4 lựa chọn sẽ bị hiện thành dạng nối tiêu đề`);
      if (b.t === "test" && x.accept) assert.equal(x.q.split("___").length, 2, `${at}: cần đúng 1 chỗ trống`);
      if (b.t === "test" && source.length) assert.ok(x.evidence, `${at}: thiếu câu trích`);
      if (x.evidence) assert.ok(source.some((p) => p.includes(x.evidence)), `${at}: câu trích không có trong bài`);
    }
    if (b.t === "pick") for (const it of b.items) assert.ok(it.sentences[it.answer], id);
    if (b.t === "essay") {
      const words = b.sample.match(/[A-Za-z0-9'’-]+/g).length;
      assert.ok(b.prompt.length <= 600 && b.min >= 50 && words >= b.min && words <= 350, `${id}: đề hoặc bài mẫu sai độ dài (${words} từ)`);
    }
  }
  if (!isWork) assert.ok(blocks.some((b) => ["test", "essay"].includes(b.t)) && blocks.some((b) => b.t === "review"), id);
}
const missing = audioNeeded().filter((a) => !fs.existsSync(new URL(`../public${a.src}`, import.meta.url)));
// Câu lẻ thiếu mp3 thì trang đọc bằng giọng trình duyệt (kit.tsx), riêng bài nghe nhiều người thì không có gì thay
assert.ok(!missing.some((a) => a.turns), `Thiếu bài nghe, chạy courseAudio.mjs:\n${missing.filter((a) => a.turns).map((a) => a.src).join("\n")}`);
console.log(`${COURSE_LESSONS.length} buổi học OK. Thiếu ${missing.length} giọng đọc${missing.length ? ", đang dùng giọng trình duyệt. Chạy courseAudio.mjs để tạo." : "."}`);
