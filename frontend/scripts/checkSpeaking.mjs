// Kiểm tra nội dung 2 khóa Tiếng Anh giao tiếp: cd frontend && node scripts/checkSpeaking.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { LESSON_MINUTES, RESCUE_PHRASES, SELF_MINUTES, SPEAKING_LESSONS, SPEAKING_LEVELS, SPEAKING_STEPS, audioSrc, speakingAudioTexts } from "../src/lib/speaking/lessons.ts";
import { WORK_LESSONS, WORK_LEVELS, WORK_RESCUE, WORK_STEPS } from "../src/lib/speaking/work.ts";
import { VOICES } from "../src/lib/speaking/voices.ts";
import { TESTS, pronunciationScore, testAudioTexts, totalScore } from "../src/lib/speaking/tests.ts";
import { TALKS, TALK_PASS, talkAudioTexts } from "../src/lib/speaking/talks.ts";
import { WORK_BASE, talkSlug } from "../src/lib/speaking/workBase.ts";
import { IELTS, OPENERS, buildExam, examinerOf } from "../src/lib/speaking/ielts.ts";
import { IELTS_PART1, ieltsAudioTexts } from "../src/lib/speaking/ieltsPart1.ts";
import { followUp, liveAudioTexts, topicLine } from "../src/lib/speaking/ieltsLive.ts";
import { testLiveTexts } from "../src/lib/speaking/ieltsTests.ts";
import { matchSpoken } from "../src/lib/textGrading.ts";

const scenes = JSON.parse(fs.readFileSync(new URL("../../backend/src/data/speakingScenes.json", import.meta.url), "utf8"));
const ALL = [...SPEAKING_LESSONS, ...WORK_LESSONS];
assert.deepEqual(ALL.map((l) => l.slug).sort(), Object.keys(scenes).sort(), "mỗi buổi phải có tình huống AI cùng slug ở backend (slug không trùng giữa 2 khóa)");
for (const [L, levels, steps, adult] of [[SPEAKING_LESSONS, SPEAKING_LEVELS, SPEAKING_STEPS, false], [WORK_LESSONS, WORK_LEVELS, WORK_STEPS, true]]) {
  assert.deepEqual(steps.map((s) => s.id), SPEAKING_STEPS.map((s) => s.id));
  assert.equal(steps.reduce((t, s) => t + s.minutes, 0), LESSON_MINUTES);
  assert.equal(steps.reduce((t, s) => t + s.self.minutes, 0), SELF_MINUTES);
  assert.equal(L.length, 12);
  for (const lv of levels) assert.equal(L.filter((l) => l.level === lv.id).length, L.length / levels.length);
  for (const l of L) {
    assert.equal(!!scenes[l.slug].adult, adult, l.slug);
    if (adult) assert.ok(scenes[l.slug].twist, l.slug);
    assert.equal(l.vocab.length, 8, l.slug); // phiếu PDF xếp đáp án theo đúng 8 từ
    assert.equal(new Set(l.vocab.map((v) => (adult ? v.vi : v.pic))).size, 8, `${l.slug}: hình/nghĩa trùng nhau làm trò chơi có 2 đáp án`);
    assert.equal(l.missions.length, 3, l.slug);
    assert.equal(l.quiz.length, 4, l.slug);
    assert.ok(l.patterns.filter((p) => p.en.split(" ").length >= 4).length >= 2, l.slug);
    for (const q of l.quiz) assert.equal(new Set(q.options).size, 3, q.q);
    assert.equal(l.chat.goals.length, scenes[l.slug].goals.length, l.slug);
  }
}
const { moderate, moderateAdult } = createRequire(import.meta.url)("../../backend/src/utils/kidSafety.js");
assert.equal(moderateAdult("I'll cc my manager and call 0901 234 567."), null);
assert.ok(moderateAdult("This is shit") && moderate("My number is 0901 234 567"));

const ratio = (a, b) => matchSpoken(a, b).ratio;
assert.equal(ratio("I'm nine years old.", "I am 9 years old"), 1);
assert.equal(ratio("I can't come.", "I cannot come") < 1, true);
assert.equal(ratio("I can't come.", "um, I can't come"), 1);
assert.equal(ratio("It's ten pounds.", "It's £10."), 1);
assert.equal(ratio("It costs sixty dollars at four forty, not twenty-four.", "It costs $60 at 4:40, not 24."), 1);
assert.ok(ratio("Room sixteen.", "Room 60") < 1);
assert.equal(ratio("At half past five.", "At 5:30."), 1);
assert.equal(ratio("Hello!", ""), 0);
assert.deepEqual(matchSpoken("I like red apples.", "I like apples").words.map((w) => w.ok), [true, true, false, true]);

// Bài kiểm tra nói cuối module
const require = createRequire(import.meta.url);
assert.deepEqual(require("../../backend/src/data/speakingTests.json"), TESTS, "tests.json ở frontend và backend phải giống nhau");
assert.deepEqual(Object.keys(TESTS).sort(), [...SPEAKING_LEVELS.map((l) => `kids-${l.id}`), ...WORK_LEVELS.map((l) => `work-${l.id}`), "work-cuoi-khoa"].sort());
for (const [id, t] of Object.entries(TESTS)) {
  assert.equal(t.read.length, 4, id);
  assert.deepEqual(t.tasks.map((k) => k.type), ["answer", "answer", "act", "act", "talk"], id);
  if (id === "work-cuoi-khoa") { for (const k of t.tasks) assert.ok(WORK_LESSONS.some((l) => l.slug === k.lesson), k.lesson); continue; }
  for (const k of t.tasks) assert.equal(ALL.find((l) => l.slug === k.lesson)?.level, Number(id.split("-")[1]), `${id}: ${k.lesson} không thuộc module`);
}
// Bài tự nói và bài thi hội thoại dài
assert.deepEqual(require("../../backend/src/data/speakingTalks.json"), TALKS, "talks.json ở frontend và backend phải giống nhau");
assert.deepEqual(Object.entries(TALKS).filter(([, t]) => t.chat).map(([id]) => id).sort(), ["kids-cuoi-khoa", ...WORK_BASE.slice(3).map((m) => m.exam.testId), ...WORK_LEVELS.map((l) => `work-${talkSlug(l.id)}`)].sort());
for (const [id, t] of Object.entries(TALKS)) {
  assert.ok(t.intro.min / t.intro.seconds <= 1.15, `${id}: đòi nói quá nhanh`);
  if (t.chat) assert.ok(t.title && VOICES[t.chat.voice] && t.chat.turns >= 10 && t.chat.topics.length === 6, id);
}
const { talkScore } = require("../../backend/src/utils/talkScore.js");
const ten = (n) => ({ intro: n, conversation: n, clarity: n, vocabulary: n, grammar: n });
assert.equal(talkScore(ten(7), { words: 100, minWords: 90, turns: 14, needTurns: 14 }), TALK_PASS);
assert.equal(talkScore(ten(10), { words: 90, minWords: 90, turns: 7, needTurns: 14 }), 73); // bỏ dở nửa hội thoại
assert.equal(talkScore(ten(10), { words: 45, minWords: 90, turns: 14, needTurns: 14 }), 78);
assert.equal(talkScore(ten(6), { words: 200, minWords: 50 }), 60);
const { speakingScore } = require("../../backend/src/utils/speakingScore.js");
const seven = { clarity: 7, vocabulary: 7, grammar: 7 };
assert.equal(speakingScore([7, 7, 7, 7, 7], seven), 70);
assert.equal(speakingScore([10, null, null, null, null], { clarity: 10, vocabulary: 10, grammar: 10 }), 20); // chỉ nói 1/5 câu
assert.equal(speakingScore([99, "x", 0, 0, 0], { clarity: -3, vocabulary: NaN, grammar: 0 }), 8);
assert.equal(pronunciationScore([1, 1, 1, 1], [1, 1, 1, 1, 1]), 100);
assert.equal(pronunciationScore([0.5, 0.5, 0.5, 0.5], [1, 1, 1, 1, 0]), 59);
assert.equal(totalScore(80, 70), 74);
const strict = (a, b) => matchSpoken(a, b, true).ratio;
assert.equal(ratio("Change the price.", "Change the prize"), 1);
assert.ok(strict("Change the price.", "Change the prize") < 1 && strict("She works here.", "She work here") < 1);
assert.equal(strict("On the third floor, page thirteen.", "on the 3rd floor page 13"), 1);
// Khóa người đi làm: mỗi vùng đủ 4 nữ 4 nam và giọng nào cũng có câu đọc
const spoken = new Set(speakingAudioTexts(WORK_LESSONS, WORK_RESCUE).map((t) => t.voice));
assert.deepEqual([...spoken].sort(), Object.keys(VOICES).sort());
assert.equal(new Set(WORK_LESSONS.flatMap((l) => [l.cast.a, l.cast.b])).size, 24);

// IELTS Speaking Part 1
assert.deepEqual(IELTS.lessons.map((l) => l.slug), Object.keys(IELTS_PART1), "chủ đề ở ielts.ts và ieltsPart1.ts phải khớp cả thứ tự");
assert.equal(IELTS.lessons.length, 42);
assert.ok(!IELTS.lessons.some((l) => scenes[l.slug]), "slug không trùng khóa giao tiếp (chung chỗ lưu tiến độ)");
for (const [slug, c] of Object.entries(IELTS_PART1)) {
  assert.equal(c.questions.length, 5, slug);
  assert.equal(c.vocab.length, 6, slug);
  for (const v of c.vocab) assert.ok(c.questions.some((q) => q.b7.toLowerCase().includes(v.en.toLowerCase())), `${slug}: "${v.en}" không có trong câu mẫu band 7+`);
  const qs = [...c.questions, ...c.more].map((q) => q.q);
  assert.equal(new Set(qs).size, qs.length, slug);
  assert.ok(qs.every((q) => q.length <= 200) && c.questions.every((q) => q.b7.length <= 600), slug); // giới hạn của backend
}
const pools = (lv) => Object.fromEntries(IELTS.lessons.filter((l) => l.level === lv || OPENERS.includes(l.slug)).map((l) => [l.slug, IELTS_PART1[l.slug].questions]));
for (const lv of IELTS.levels) {
  const exam = buildExam(pools(lv.id)), topics = [...new Set(exam.map((x) => x.topic))];
  assert.equal(new Set(exam.map((x) => x.q)).size, 12);
  assert.ok(topics.length === 3 && OPENERS.includes(topics[0]) && topics.slice(1).every((t) => IELTS.lessons.find((l) => l.slug === t).level === lv.id));
}
assert.equal(buildExam({ "part-1/home": IELTS_PART1["part-1/home"].questions }).length, 5);

for (const l of IELTS.lessons) assert.ok(!topicLine(l.slug, false).includes("undefined"), l.slug);
assert.equal(followUp("Do you like rainy days?", "Yes I do"), "Why is that?");
assert.equal(followUp("Do you like rainy days?", "No, not really"), "Why not?");
assert.equal(followUp("Where is your hometown?", "It is Hue"), "Can you tell me a bit more about that?");
assert.equal(followUp("Do you like rainy days?", "Yes, because it's cool"), "Can you tell me a bit more about that?");
assert.equal(followUp("Do you like rainy days?", "Yes I like them because the air is cool and I can stay at home with my family"), null);
assert.equal(followUp("Do you like rainy days?", ""), null);
const liveQuestions = (slug) => [...IELTS_PART1[slug].questions, ...IELTS_PART1[slug].more].map((q) => q.q);

const texts = [...speakingAudioTexts(ALL, [...RESCUE_PHRASES, ...WORK_RESCUE]), ...testAudioTexts(), ...ieltsAudioTexts(examinerOf), ...liveAudioTexts(liveQuestions), ...testLiveTexts(), ...talkAudioTexts()];
const missing = texts.filter((t) => !fs.existsSync(new URL(`../public${audioSrc(t.text, t.voice)}`, import.meta.url)));
console.log(`Nội dung OK. Thiếu ${missing.length}/${texts.length} file giọng đọc${missing.length ? " (trang tự đọc bằng giọng trình duyệt):" : "."}`);
if (process.argv.includes("--list")) missing.forEach((m) => console.log(` ${m.voice}: ${m.text}`));
