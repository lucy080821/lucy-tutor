"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { audioSrc } from "@/lib/speaking/lessons";
import { matchSpoken } from "@/lib/textGrading";

export const SPEAKING_API = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/speaking-kids`;

// ───────────── Giọng đọc ─────────────
// 1 thẻ <audio> dùng chung: iOS chỉ cho phát tiếp tự động trên thẻ đã được người dùng bấm phát.
let audio: HTMLAudioElement | null = null;
let token = 0;
let finish: (() => void) | null = null;

export function stopLine() {
  token++;
  audio?.pause();
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
  finish?.();
  finish = null;
}

/** Đọc 1 câu, xong thì resolve. `recorded: false` = câu không có sẵn mp3 (AI vừa trả lời) → giọng Anh của trình duyệt. */
export function playLine(text: string, voice: "a" | "b" = "a", { rate = 1, recorded = true } = {}): Promise<void> {
  stopLine();
  const my = token;
  return new Promise((resolve) => {
    finish = resolve;
    const done = () => { if (my === token) { finish = null; resolve(); } };
    const speak = () => {
      if (my !== token) return;
      if (!window.speechSynthesis) return done();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      const en = window.speechSynthesis.getVoices().filter((v) => v.lang.replace("_", "-").startsWith("en-GB"));
      if (en.length) u.voice = en.find((v) => /natural|online|google/i.test(v.name)) ?? en[0];
      u.rate = 0.9 * rate;
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
      setTimeout(done, 3000 + text.length * 150); // vài trình duyệt không bắn onend → tránh kẹt lượt
    };
    if (!recorded) return speak();
    audio ??= new Audio();
    audio.onended = done;
    audio.onerror = speak;
    audio.src = audioSrc(text, voice);
    audio.playbackRate = rate;
    audio.play().catch((e) => { if (e?.name === "NotAllowedError") done(); });
  });
}

// ───────────── Ghi âm ─────────────
const MAX_SECONDS = 15;

/** Bấm để nói, bấm lần nữa (hoặc hết 15 giây) để gửi máy nghe ra chữ. File ghi âm không được lưu. */
export function useRecorder(onText: (text: string) => void) {
  const [state, setState] = useState<"idle" | "recording" | "busy">("idle");
  const [error, setError] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; if (rec.current?.state === "recording") rec.current.stop(); };
  }, []);

  const toggle = async () => {
    if (state === "busy") return;
    if (state === "recording") { rec.current?.stop(); return; }
    stopLine();
    setError("");
    setState("busy");
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState("idle");
      setError("Chưa mở được micro. Bấm vào biểu tượng ổ khoá cạnh địa chỉ trang để cho phép micro, hoặc cứ nghe và đọc to theo.");
      return;
    }
    if (!alive.current) { stream.getTracks().forEach((t) => t.stop()); return; }
    const r = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });
    const chunks: Blob[] = [];
    const timer = setTimeout(() => { if (r.state === "recording") r.stop(); }, MAX_SECONDS * 1000);
    r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    r.onstop = async () => {
      clearTimeout(timer);
      stream.getTracks().forEach((t) => t.stop());
      if (!alive.current) return;
      setState("busy");
      try {
        const fd = new FormData();
        fd.append("audio", new Blob(chunks, { type: r.mimeType || "audio/webm" }), "speech");
        const res = await fetch(`${SPEAKING_API}/transcribe`, { method: "POST", body: fd });
        const data = await res.json().catch(() => ({}));
        if (!alive.current) return;
        if (!res.ok) setError(data.error || "Chưa nghe được đoạn này. Em thử lại nhé!");
        else if (!data.transcript) setError("Máy chưa nghe thấy gì. Em nói to hơn một chút nhé!");
        else onText(data.transcript);
      } catch {
        if (alive.current) setError("Mạng đang chập chờn. Em thử lại nhé!");
      }
      if (alive.current) setState("idle");
    };
    rec.current = r;
    r.start();
    setState("recording");
  };
  return { state, error, toggle };
}

export function MicButton({ state, onClick, label = "Em đọc thử" }: { state: "idle" | "recording" | "busy"; onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} disabled={state === "busy"}
      className={`${state === "recording" ? "btn-highlight animate-pulse motion-reduce:animate-none" : "btn-primary"} inline-flex items-center justify-center gap-2 px-4 py-2 min-h-10 text-sm cursor-pointer disabled:opacity-60`}>
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v4" />
      </svg>
      {state === "recording" ? "Nói xong, bấm dừng" : state === "busy" ? "Đang nghe..." : label}
    </button>
  );
}

/** Nghe mẫu + nghe chậm + đọc thử có chấm từng từ. */
export function PracticeLine({ text, recorded = true }: { text: string; recorded?: boolean }) {
  const [result, setResult] = useState<ReturnType<typeof matchSpoken> | null>(null);
  const { state, error, toggle } = useRecorder((heard) => setResult(matchSpoken(text, heard)));
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <PlayButton text={text} recorded={recorded} />
        <PlayButton text={text} recorded={recorded} slow />
        <MicButton state={state} onClick={toggle} />
      </div>
      <div aria-live="polite">
        {error && <p className="mt-2 text-sm text-amber-800">{error}</p>}
        {result && !error && (
          <div className="mt-3 rounded-xl bg-background px-4 py-3">
            <p className="text-lg font-bold leading-relaxed">
              {result.words.map((w, i) => (
                <span key={i} className={w.ok ? "text-emerald-700" : "text-amber-700 underline decoration-dotted underline-offset-4"}>{w.text} </span>
              ))}
            </p>
            <p className="text-sm text-muted mt-1">
              {result.ratio >= 0.95 ? "Rất rõ! Người nước ngoài nghe là hiểu ngay."
                : result.ratio >= 0.6 ? "Khá tốt! Nghe lại rồi nói rõ hơn các từ gạch chân nhé."
                  : "Bấm Chậm để nghe từng từ, rồi thử lại nhé."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function PlayButton({ text, voice = "a", slow = false, recorded = true, label }: { text: string; voice?: "a" | "b"; slow?: boolean; recorded?: boolean; label?: string }) {
  const name = label ?? (slow ? "Chậm" : "Nghe");
  return (
    <button type="button" onClick={() => playLine(text, voice, { rate: slow ? 0.7 : 1, recorded })} aria-label={`${name}: ${text}`}
      className="btn-outline bg-white inline-flex items-center justify-center gap-2 px-4 py-2 min-h-10 text-sm cursor-pointer">
      {!slow && (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 010 7" />
        </svg>
      )}
      {name}
    </button>
  );
}

// ───────────── Tiến độ + tuỳ chọn, lưu trên trình duyệt ─────────────
const CHANGE = "lucy:speaking-store";
const subscribe = (cb: () => void) => {
  window.addEventListener(CHANGE, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(CHANGE, cb); window.removeEventListener("storage", cb); };
};
const read = (key: string) => { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } };
function useStored(key: string): [string, (v: string) => void] {
  const value = useSyncExternalStore(subscribe, () => read(key), () => "");
  const set = useCallback((v: string) => {
    try { localStorage.setItem(key, v); } catch { /* chế độ riêng tư: bỏ qua, chỉ không nhớ được */ }
    window.dispatchEvent(new Event(CHANGE));
  }, [key]);
  return [value, set];
}

export function useTeacherMode(): [boolean, (on: boolean) => void] {
  const [v, set] = useStored("lucy_speaking_teacher");
  return [v === "1", (on) => set(on ? "1" : "")];
}

/** slug → số sao cao nhất (1–3). Có mặt trong đây = đã hoàn thành bài. */
export function useSpeakingProgress(): [Record<string, number>, (slug: string, stars: number) => void] {
  const [raw, set] = useStored("lucy_speaking_done");
  let done: Record<string, number> = {};
  try { const p = JSON.parse(raw || "{}"); if (p && typeof p === "object") done = p; } catch { /* dữ liệu hỏng → coi như chưa học */ }
  return [done, (slug, stars) => set(JSON.stringify({ ...done, [slug]: Math.max(stars, done[slug] ?? 0) }))];
}
