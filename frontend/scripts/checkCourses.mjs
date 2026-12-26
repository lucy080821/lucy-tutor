// Kiểm tra dữ liệu buổi học của khóa mới: cd frontend && node scripts/checkCourses.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { COURSE_LESSONS, PLACEMENT, audioNeeded, isRight } from "./courseData.mjs";

const { OUTLINED } = await import("../src/lib/courses.ts");
const { COURSE_EXAMS } = await import("../src/lib/courseExams/index.ts");
const { examItems, itemRight } = await import("../src/lib/courseExams/types.ts");
const { WORK_BASE, WORK_FINAL, WORK_SLUG, baseNext } = await import("../src/lib/speaking/workBase.ts");
const { nextLesson } = await import("../src/lib/courseProgress.ts");
const { WORK_LESSONS } = await import("../src/lib/speaking/work.ts");

// Mốc 60% để xong 1 bước: bước nào có việc phải làm thì cũng làm đủ được
const { actsOf, needOf } = await import("../src/lib/courseLessons/types.ts");
assert.deepEqual([0, 1, 3, 5, 8, 10].map(needOf), [0, 1, 2, 3, 5, 6]);
for (const l of COURSE_LESSONS) for (const s of l.steps) for (const [i, b] of s.blocks.entries()) {
  const ids = b.t === "quiz" || b.t === "skim" ? b.qs.map((x) => x.id) : b.t === "lines" ? b.items.map((x) => x.en) : b.t === "pairs" ? b.items.flat().map((x) => x.en) : b.t === "compose" ? b.items.map((x) => x.cue) : null;
  if (ids) assert.ok(new Set(ids).size >= needOf(actsOf(b)), `${l.slug} ${s.id} khối ${i}: câu trùng nhau nên không đủ 60%`);
}

// **ý cần nhớ**: đủ cặp, và chỉ dùng ở phần lý thuyết vì chỗ khác không tô nổi được
for (const l of COURSE_LESSONS) for (const b of l.steps.flatMap((s) => s.blocks)) {
  assert.ok(!/\/[^/]*[ːˈəɪʊɒɔæʌɜθðʃʒŋ][^/]*\//.test(b.title ?? ""), `${l.slug}: tiêu đề bị in hoa nên đừng ghi phiên âm ở "${b.title}"`);
  const theory = b.t === "text" ? b.body : b.t === "rules" ? b.items.map((i) => i.desc) : [];
  for (const x of theory) assert.ok(x.split("**").length % 2, `${l.slug}: thiếu dấu ** ở "${x}"`);
  assert.equal(JSON.stringify(b).split("**").length, theory.join("").split("**").length, `${l.slug}: ** nằm ngoài phần lý thuyết`);
}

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

// Lucy ở máy chủ biết đúng tên 7 khóa
const { ALL_COURSES } = await import("../src/lib/courses.ts");
const tutor = fs.readFileSync(new URL("../../backend/src/routes/courseTutor.routes.js", import.meta.url), "utf8");
assert.deepEqual(Object.fromEntries([...tutor.match(/const COURSES = \{([^}]+)\}/)[1].matchAll(/'([^']+)': '([^']+)'/g)].map((m) => [m[1], m[2]])), Object.fromEntries(ALL_COURSES.map((c) => [c.slug, c.name])));

// Khóa người đi làm: buổi và bài thi khớp khung ở workBase.ts
const work = COURSE_LESSONS.filter((l) => l.course === WORK_SLUG);
assert.deepEqual(work.map((l) => l.slug), [...WORK_BASE.flatMap((m) => [...m.lessons, m.exam]), WORK_FINAL].map((l) => l.slug));
assert.equal(baseNext("am-cuoi").slug, "duoi-s-va-ed");
assert.equal(baseNext("thi-phat-am").slug, WORK_BASE[1].lessons[0].slug);
assert.equal(baseNext("thi-tu-vung"), undefined);
const vocab = work.flatMap((l) => l.steps.flatMap((s) => s.blocks)).filter((b) => b.t === "cards" && b.mode === "learn").flatMap((b) => b.words);
assert.equal(vocab.length, 96);
assert.equal(new Set(vocab.map((w) => w.en.toLowerCase())).size, 96, "từ vựng bị trùng giữa các chủ đề");
// Buổi 90 phút: có đủ phần thực hành và tình huống AI cùng slug ở backend
const scenes = JSON.parse(fs.readFileSync(new URL("../../backend/src/data/speakingScenes.json", import.meta.url), "utf8"));
for (const m of WORK_BASE) for (const { slug } of m.lessons) {
  const l = work.find((x) => x.slug === slug), blocks = l.steps.flatMap((s) => s.blocks), chat = blocks.find((b) => b.t === "chat").chat;
  assert.equal(l.steps.reduce((t, s) => t + s.minutes, 0), 90, slug);
  assert.ok(scenes[slug]?.adult && scenes[slug].twist && scenes[slug].goals.length === 3 && chat.goals.length === 3, `${slug}: tình huống AI`);
  const test = blocks.find((b) => b.t === "test"), compose = blocks.find((b) => b.title === "Nói ngay bằng tiếng Anh"), talk = blocks.find((b) => b.clip);
  assert.deepEqual([talk.clip.turns.length, talk.qs.length, compose.items.length, test.qs.length, test.read.length], [12, 5, 10, 10, 4], slug);
  assert.ok([...talk.clip.turns.flatMap((t) => [t.who, t.text, t.voice]), ...blocks.flatMap((b) => b.t === "lines" ? b.items.flatMap((i) => [i.en, i.vi]) : []), ...compose.items.flatMap((i) => [i.cue, i.sample])].every(Boolean), `${slug}: thiếu cột`);
}
for (const w of vocab) assert.ok(w.exVi && new RegExp(`\\b${w.en}\\b`, "i").test(w.ex), `${w.en}: thiếu cột hoặc câu ví dụ không có nguyên dạng của từ`);
const taught = new Set(WORK_LESSONS.flatMap((l) => l.vocab.map((v) => v.en.toLowerCase())));
console.log(`Từ trùng với 12 buổi tổng hợp: ${vocab.filter((w) => taught.has(w.en.toLowerCase())).map((w) => w.en).join(", ") || "không"}`);
// Khóa Phát âm: 44 âm đều có thẻ dạy ở module 2–5, câu nghe chứa đúng đáp án
{
  const own = COURSE_LESSONS.filter((l) => l.course === "phat-am"), blocksOf = (l) => l.steps.flatMap((s) => s.blocks);
  const chart = own.slice(0, 10).flatMap(blocksOf).filter((b) => b.t === "ipa").flatMap((b) => b.groups.flatMap((g) => g.items.map((i) => i.split("|")[0])));
  const learnt = own.slice(10, 36).flatMap(blocksOf).filter((b) => b.t === "sounds").flatMap((b) => b.items.map((s) => s.ipa.replaceAll("/", "")));
  assert.equal(new Set(chart).size, 44);
  assert.deepEqual([...learnt].sort(), [...new Set(chart)].sort());
  for (const l of own.slice(0, 36)) for (const x of blocksOf(l).flatMap((b) => b.qs ?? [])) if (x.q === "Bạn nghe thấy từ nào?") {
    const has = (o) => new RegExp(`\\b${o}\\b`, "i").test(x.say.text);
    assert.ok(has(x.options[x.answer]) && !x.options.some((o, i) => i !== x.answer && has(o)), `${l.slug} câu ${x.id}: ${x.say.text}`);
  }
}
// Học tiếp: người học dở phần sau không bị kéo về đầu
const L = [1, 2, 3, 4], next = (done, started) => nextLesson(L, (x) => done.includes(x), (x) => started.includes(x));
assert.deepEqual([next([], []), next([1], [1]), next([3], [3]), next([3, 4], [3, 4]), next(L, L)], [1, 2, 4, 1, undefined]);

for (const l of COURSE_LESSONS) {
  const id = `${l.course}/${l.slug}`, isWork = l.course === WORK_SLUG;
  const minutes = l.steps.reduce((t, s) => t + s.minutes, 0), intro = l.course === "phat-am" && COURSE_LESSONS.filter((x) => x.course === l.course).indexOf(l) < 10;
  if (!isWork) assert.ok(intro ? minutes >= 15 && minutes <= 25 : minutes === 40, `${id}: ${minutes} phút`); // module 1 Phát âm cố ý ngắn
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
      assert.ok(`${b.prompt}${b.facts ?? ""}`.length < 1200 && b.min >= 50 && words >= b.min && words <= 350, `${id}: đề hoặc bài mẫu sai độ dài (${words} từ)`);
    }
  }
  if (!isWork) assert.ok(blocks.some((b) => ["test", "essay", "speak"].includes(b.t)) && blocks.some((b) => b.t === "review"), id);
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

// Bài kiểm tra đầu vào: 5 bậc × 4 câu, thang bậc và gợi ý khóa
{
  const { LISTEN, READ, ladder, overall, suggest } = PLACEMENT;
  const all = [...LISTEN, ...READ];
  assert.ok(LISTEN.length === 5 && READ.length === 5 && all.every((r) => r.qs.length === 4 && r.qs.every((x) => x.options.length === 4 && x.options[x.answer] && new Set(x.options).size === 4)));
  assert.equal(new Set(all.flatMap((r) => r.qs.map((x) => x.id))).size, 40);
  for (const at of [0, 1, 2, 3]) assert.ok(all.flatMap((r) => r.qs).filter((x) => x.answer === at).length === 10, `Đáp án dồn về ${"ABCD"[at]}`);
  const key = (rungs, n, slip = 0) => Object.fromEntries(rungs.slice(0, n).flatMap((r) => r.qs.map((x, i) => [x.id, i < slip ? -1 : x.answer])));
  assert.deepEqual([0, 2, 5].map((n) => ladder(READ, key(READ, n))), [0, 2, 5]);
  assert.equal(ladder(LISTEN, key(LISTEN, 5, 1)), 5); // sai 1 câu mỗi bậc vẫn đạt
  assert.equal(ladder(LISTEN, key(LISTEN, 5, 2)), 0);
  assert.equal(overall({ nghe: 4, doc: 4, viet: 3, noi: null }), 3);
  assert.equal(overall({ nghe: null, doc: null, viet: null, noi: null }), null);
  for (const goal of ["giao-tiep", "ielts", "tre-em"]) for (let nghe = 0; nghe < 6; nghe++) for (const noi of [null, 0, 1, 2, 3, 4, 5]) for (const p of suggest(goal, { nghe, doc: nghe, viet: null, noi })) {
    const c = OUTLINED.find((x) => x.slug === p.slug);
    assert.ok(p.level === "exam" || Number.isInteger(p.level) && (!c || c.modules[p.level]), `${goal} ${nghe} ${noi}: ${p.slug} ${p.level}`);
  }
}
// Đề cương chung (sidebar): đường dẫn, số phút đề thi khớp nội dung thật
{
  const { OUTLINES, EXAM_MINUTES, SPEAKING_MINUTES } = await import("../src/lib/courseNav.ts");
  const { ALL_EXAMS, examHref } = await import("../src/lib/courseExams/index.ts");
  const { IELTS_TESTS } = await import("../src/lib/speaking/ieltsTests.ts");
  const { lessonHref } = await import("../src/lib/courseLessons/index.ts");
  const examsOf = (o) => [...o.modules.flatMap((m) => [m.exam, m.after]), ...o.finals].filter(Boolean);
  const all = OUTLINES.flatMap(({ outline: o }) => [...o.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, m }))), ...examsOf(o)]);
  assert.equal(new Set(all.map((x) => x.href)).size, all.length, "Đề cương trùng đường dẫn");
  for (const { info, outline: o } of OUTLINES) assert.deepEqual(o.modules.map((m) => m.lessons.map((l) => l.title)), info.modules.map((m) => m.lessons), info.slug);
  for (const l of COURSE_LESSONS) {
    const x = all.find((y) => y.href === lessonHref(l));
    assert.ok(x, `${lessonHref(l)} không có trong đề cương`);
    if (!x.m) continue;
    assert.deepEqual(l.steps.map((s) => s.id), x.m.steps.map((s) => s.id), l.slug);
    const exam = l.steps.flatMap((s) => s.blocks).find((b) => b.exam)?.exam;
    assert.equal(x.testId, exam, `${l.slug}: khóa điểm`);
  }
  assert.deepEqual(ALL_EXAMS.map((e) => [examHref(e), e.minutes]).sort(), Object.entries(EXAM_MINUTES).flatMap(([c, x]) => Object.entries(x).map(([m, n]) => [`/khoa-hoc/${c}/de-thi/${m}`, n])).sort());
  for (const e of ALL_EXAMS) assert.ok(all.some((x) => x.href === examHref(e)), examHref(e));
  assert.deepEqual(Object.fromEntries(IELTS_TESTS.map((t) => [t.id, t.minutes])), SPEAKING_MINUTES);
}
{
  const { explain } = await import("../src/lib/courseLessons/explain.ts");
  const fill = { id: "x", q: "___", options: [], answer: 0, accept: ["towels"], why: "Đúng.\nBẫy: sheets đã có sẵn." };
  const tf = { id: "y", q: "?", options: ["True", "False", "Not Given"], answer: 1, why: "Bài nói ngược lại." };
  assert.deepEqual(explain(fill, "towels"), { right: "Đúng.", notes: ["Bẫy: sheets đã có sẵn."] });
  assert.equal(explain(fill, "Sheets").mine, "Sheets đã có sẵn.");
  assert.match(explain(fill, "towel").mine, /thiếu s/);
  assert.match(explain(fill, "").mine, /bỏ trống/);
  assert.match(explain(tf, 0).mine, /trái với câu hỏi/);
  // IELTS Reading và Listening: lời giải phải đủ rõ, không chỉ chép lại vài chữ của bài
  for (const l of COURSE_LESSONS.filter((x) => /^ielts-(reading|listening)$/.test(x.course))) for (const q of l.steps.flatMap((s) => s.blocks).filter((b) => b.t === "test").flatMap((b) => b.qs)) assert.ok(q.why.length >= 70, `${l.slug} ${q.id}: lời giải quá ngắn`);
}
const missing = audioNeeded().filter((a) => !fs.existsSync(new URL(`../public${a.src}`, import.meta.url)));
assert.equal(missing.length, 0, `Thiếu ${missing.length} giọng đọc, chạy courseAudio.mjs:\n${missing.slice(0, 15).map((a) => a.src).join("\n")}`);
console.log(`${COURSE_LESSONS.length} buổi học, ${COURSE_EXAMS.length} đề thi OK, đủ giọng đọc.`);
