// Tạo mp3 giọng Anh-Anh (ElevenLabs) cho các câu trong src/lib/speaking/lessons.ts và work.ts — chỉ câu CHƯA có file.
//   ELEVENLABS_API_KEY=... node scripts/speakingAudio.mjs          tạo file còn thiếu (tốn credit)
//   node scripts/speakingAudio.mjs --list                          chỉ liệt kê file còn thiếu
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { RESCUE_PHRASES, SPEAKING_LESSONS, audioSrc, speakingAudioTexts } from "../src/lib/speaking/lessons.ts";
import { WORK_LESSONS, WORK_RESCUE } from "../src/lib/speaking/work.ts";

const VOICES = { a: "Xb7hH8MSUJpSbSDYk0k2" /* Alice, nữ */, b: "V8As32pFPYIJy7WVR5Li" /* Oliver V, nam */ };
const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), "../public");

const missing = speakingAudioTexts([...SPEAKING_LESSONS, ...WORK_LESSONS], [...RESCUE_PHRASES, ...WORK_RESCUE]).filter((t) => !existsSync(join(PUBLIC, audioSrc(t.text, t.voice))));
console.log(`Thiếu ${missing.length} file, ${missing.reduce((s, t) => s + t.text.length, 0)} ký tự`);
if (process.argv.includes("--list")) {
  missing.forEach((t) => console.log(t.voice, t.text));
} else {
  for (const { text, voice } of missing) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICES[voice]}?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "", "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_turbo_v2_5", language_code: "en" }),
    });
    if (!res.ok) throw new Error(`${text}: ${res.status} ${await res.text()}`);
    const file = join(PUBLIC, audioSrc(text, voice));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log("+", audioSrc(text, voice));
  }
}
