// Kiểm tra nội dung trang Tiếng Anh giao tiếp lớp 3–9: cd frontend && node scripts/checkSpeaking.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { LESSON_MINUTES, SPEAKING_LESSONS as L, SPEAKING_LEVELS, SPEAKING_STEPS, audioSrc, speakingAudioTexts } from "../src/lib/speaking/lessons.ts";
import { matchSpoken } from "../src/lib/textGrading.ts";

const scenes = JSON.parse(fs.readFileSync(new URL("../../backend/src/data/speakingScenes.json", import.meta.url), "utf8"));
assert.deepEqual(L.map((l) => l.slug).sort(), Object.keys(scenes).sort(), "mỗi bài phải có tình huống AI cùng slug ở backend");
assert.equal(SPEAKING_STEPS.reduce((t, s) => t + s.minutes, 0), LESSON_MINUTES);
for (const lv of SPEAKING_LEVELS) assert.equal(L.filter((l) => l.level === lv.id).length, 3);
for (const l of L) {
  assert.equal(l.vocab.length, 8, l.slug); // phiếu PDF xếp đáp án theo đúng 8 từ
  assert.equal(new Set(l.vocab.map((v) => v.pic)).size, 8, `${l.slug}: hình trùng nhau làm trò chơi có 2 đáp án`);
  assert.equal(l.missions.length, 3, l.slug);
  assert.equal(l.quiz.length, 4, l.slug);
  assert.ok(l.patterns.filter((p) => p.en.split(" ").length >= 4).length >= 2, l.slug);
  for (const q of l.quiz) assert.equal(new Set(q.options).size, 3, q.q);
  assert.equal(l.chat.goals.length, scenes[l.slug].goals.length, l.slug);
}

const ratio = (a, b) => matchSpoken(a, b).ratio;
assert.equal(ratio("I'm nine years old.", "I am 9 years old"), 1);
assert.equal(ratio("I can't come.", "I cannot come") < 1, true);
assert.equal(ratio("I can't come.", "um, I can't come"), 1);
assert.equal(ratio("It's ten pounds.", "It's £10."), 1);
assert.equal(ratio("At half past five.", "At 5:30."), 1);
assert.equal(ratio("Hello!", ""), 0);
assert.deepEqual(matchSpoken("I like red apples.", "I like apples").words.map((w) => w.ok), [true, true, false, true]);

const missing = speakingAudioTexts().filter((t) => !fs.existsSync(new URL(`../public${audioSrc(t.text, t.voice)}`, import.meta.url)));
console.log(`Nội dung OK. Thiếu ${missing.length}/${speakingAudioTexts().length} file giọng đọc${missing.length ? " (trang tự đọc bằng giọng trình duyệt):" : "."}`);
missing.forEach((m) => console.log(` ${m.voice}: ${m.text}`));
