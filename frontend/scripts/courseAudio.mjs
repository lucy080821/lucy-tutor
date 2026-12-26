// Tạo mp3 ElevenLabs cho buổi học của khóa mới, chỉ file CHƯA có (cần ffmpeg).
//   ELEVENLABS_API_KEY=... node scripts/courseAudio.mjs      (--list: chỉ liệt kê)
// Muốn đọc lại câu nào thì xóa file mp3 của câu đó rồi chạy lại.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { VOICES, audioNeeded, audioSrc } from "./courseData.mjs";

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), "../public");
const TMP = mkdtempSync(join(tmpdir(), "course-audio-"));
const ffmpeg = (...args) => execFileSync("ffmpeg", ["-y", "-v", "error", ...args]);

async function speak(text, voice, model) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICES[voice].id}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "", "Content-Type": "application/json" },
    body: JSON.stringify({ text, model_id: model, ...(model === "eleven_turbo_v2_5" ? { language_code: "en" } : {}) }),
  });
  if (!res.ok) throw new Error(`${text}: ${res.status} ${await res.text()}`);
  return res.json();
}
let n = 0;
const temp = (base64) => { const f = join(TMP, `${n++}.mp3`); writeFileSync(f, Buffer.from(base64, "base64")); return f; };
const gain = (voice) => `volume=${VOICES[voice].gain ?? 0}dB`;

async function make({ src, text, voice, turns }) {
  const out = join(PUBLIC, src);
  mkdirSync(dirname(out), { recursive: true });
  if (turns) {
    // Bài nghe: từng lượt nói đưa về cùng độ to, cách nhau 0,45 giây
    const files = [];
    for (const t of turns) {
      const own = join(PUBLIC, audioSrc(t.text, t.voice)); // câu đã có file riêng thì dùng lại, khỏi tốn ký tự
      files.push(existsSync(own) ? own : temp((await speak(t.text, t.voice, "eleven_turbo_v2_5")).audio_base64));
    }
    ffmpeg(...files.flatMap((f) => ["-i", f]), "-filter_complex",
      `${files.map((_, i) => `[${i}]aresample=44100,loudnorm=I=-18:TP=-2,aresample=44100,apad=pad_dur=0.45[a${i}]`).join(";")};${files.map((_, i) => `[a${i}]`).join("")}concat=n=${files.length}:v=0:a=1`,
      "-ac", "1", "-b:a", "64k", out);
  } else if (/^[a-z]+$/i.test(text)) {
    // Từ đơn đọc trơ hay bị lệch → đặt trong câu rồi cắt lấy phần cuối
    const lead = "The next word is: ";
    const r = await speak(`${lead}${text}.`, voice, "eleven_multilingual_v2");
    const start = Math.max(r.alignment.character_end_times_seconds[lead.length - 3], r.alignment.character_start_times_seconds[lead.length] - 0.06);
    ffmpeg("-ss", String(start), "-i", temp(r.audio_base64), "-af", `${gain(voice)},afade=t=in:d=0.02`, "-ac", "1", "-b:a", "64k", out);
  } else ffmpeg("-i", temp((await speak(text, voice, "eleven_turbo_v2_5")).audio_base64), "-af", gain(voice), "-ac", "1", "-b:a", "64k", out);
  console.log("+", src);
}

const missing = audioNeeded().filter((a) => !existsSync(join(PUBLIC, a.src)));
console.log(`Thiếu ${missing.length} file, ${missing.flatMap((a) => a.turns ?? [a]).reduce((s, t) => s + t.text.length, 0)} ký tự (tính cả câu dùng chung)`);
if (process.argv.includes("--list")) missing.forEach((a) => console.log(a.src));
else {
  // Câu lẻ trước, bài nghe ghép sau. 4 luồng lấy chung 1 hàng đợi (gói Creator cho 5 yêu cầu cùng lúc)
  for (const list of [missing.filter((a) => !a.turns), missing.filter((a) => a.turns)]) {
    const queue = list.values();
    await Promise.all([1, 2, 3, 4].map(async () => { for (const a of queue) await make(a); }));
  }
}
