// Tạo mp3 giọng ElevenLabs (Anh/Mỹ/Úc, xem voices.ts) cho các câu trong src/lib/speaking/lessons.ts và work.ts — chỉ câu CHƯA có file.
//   ELEVENLABS_API_KEY=... node scripts/speakingAudio.mjs          tạo file còn thiếu (tốn credit)
//   node scripts/speakingAudio.mjs --list                          chỉ liệt kê file còn thiếu
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { RESCUE_PHRASES, SPEAKING_LESSONS, audioSrc, speakingAudioTexts } from "../src/lib/speaking/lessons.ts";
import { WORK_LESSONS, WORK_RESCUE } from "../src/lib/speaking/work.ts";
import { VOICES } from "../src/lib/speaking/voices.ts";
import { testAudioTexts } from "../src/lib/speaking/tests.ts";
import { talkAudioTexts } from "../src/lib/speaking/talks.ts";
import { examinerOf } from "../src/lib/speaking/ielts.ts";
import { IELTS_PART1, ieltsAudioTexts } from "../src/lib/speaking/ieltsPart1.ts";
import { liveAudioTexts } from "../src/lib/speaking/ieltsLive.ts";
import { testLiveTexts } from "../src/lib/speaking/ieltsTests.ts";

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), "../public");

const liveQuestions = (slug) => [...IELTS_PART1[slug].questions, ...IELTS_PART1[slug].more].map((q) => q.q);
const missing = [...speakingAudioTexts([...SPEAKING_LESSONS, ...WORK_LESSONS], [...RESCUE_PHRASES, ...WORK_RESCUE]), ...testAudioTexts(), ...ieltsAudioTexts(examinerOf), ...liveAudioTexts(liveQuestions), ...testLiveTexts(), ...talkAudioTexts()].filter((t) => !existsSync(join(PUBLIC, audioSrc(t.text, t.voice))));
console.log(`Thiếu ${missing.length} file, ${missing.reduce((s, t) => s + t.text.length, 0)} ký tự`);
if (process.argv.includes("--list")) {
  missing.forEach((t) => console.log(t.voice, t.text));
} else {
  const queue = missing.values(); // 4 luồng lấy chung 1 hàng đợi (gói Creator cho 5 yêu cầu cùng lúc)
  await Promise.all([1, 2, 3, 4].map(async () => { for (const { text, voice } of queue) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICES[voice].id}?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "", "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_turbo_v2_5", language_code: "en" }),
    });
    if (!res.ok) throw new Error(`${text}: ${res.status} ${await res.text()}`);
    const file = join(PUBLIC, audioSrc(text, voice));
    mkdirSync(dirname(file), { recursive: true });
    let mp3 = Buffer.from(await res.arrayBuffer());
    if (VOICES[voice].gain) mp3 = execFileSync("ffmpeg", ["-v", "error", "-i", "pipe:0", "-af", `volume=${VOICES[voice].gain}dB`, "-b:a", "64k", "-f", "mp3", "pipe:1"], { input: mp3 });
    writeFileSync(file, mp3);
    console.log("+", audioSrc(text, voice));
  } }));
}
