"use client";
import type React from "react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { audioSrc } from "@/lib/speaking/lessons";
import { COURSES, type SpeakingCourse } from "@/lib/speaking/courses";
import { ACCENTS, VOICES, type Voice } from "@/lib/speaking/voices";
import { matchSpoken } from "@/lib/textGrading";
import { STORE_CHANGE, isSynced, syncProgress } from "@/lib/speaking/progressSync";

export const SPEAKING_API = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/speaking-kids`;

/** Khóa đang học: component con đọc câu chữ, lộ trình và giới hạn theo khóa từ đây */
export const CourseContext = createContext<SpeakingCourse>(COURSES.kids);
export const useCourse = () => useContext(CourseContext);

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

/** Đọc 1 câu, xong thì resolve. `recorded: false` = câu không có sẵn mp3 (AI vừa trả lời) → giọng trình duyệt đúng vùng (Anh/Mỹ/Úc) nếu máy có. */
export function playLine(text: string, voice: Voice = "a", { rate = 1, recorded = true } = {}): Promise<void> {
  stopLine();
  const my = token;
  return new Promise((resolve) => {
    finish = resolve;
    const done = () => { if (my === token) { finish = null; resolve(); } };
    const speak = () => {
      if (my !== token) return;
      if (!window.speechSynthesis) return done();
      const u = new SpeechSynthesisUtterance(text);
      const lang = ACCENTS[VOICES[voice].accent].lang;
      u.lang = lang;
      const en = window.speechSynthesis.getVoices().filter((v) => v.lang.replace("_", "-").startsWith(lang));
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
/** Gửi ghi âm, nhận chữ. `error` = lý do để hiện cho học viên. */
export async function transcribe(audio: Blob, extra: Record<string, string> = {}): Promise<{ text: string; second: string; clarity: number | null; error: string }> {
  const fail = (error: string) => ({ text: "", second: "", clarity: null, error });
  try {
    const fd = new FormData();
    fd.append("audio", audio, "speech");
    for (const [k, v] of Object.entries(extra)) fd.append(k, v);
    const res = await fetch(`${SPEAKING_API}/transcribe`, { method: "POST", body: fd });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return fail(data.error || "Chưa nghe được đoạn này. Thử lại nhé!");
    return { text: data.transcript ?? "", second: data.second ?? "", clarity: data.clarity ?? null, error: "" };
  } catch { return fail("Mạng đang chập chờn. Thử lại nhé!"); }
}

/** Bấm để nói, bấm lần nữa (hoặc hết giờ của khóa) để gửi máy nghe ra chữ. File ghi âm không được lưu. */
export function useRecorder(onText: (text: string, second: string) => void, { seconds, strict = false }: { seconds?: number; strict?: boolean } = {}) {
  const course = useCourse();
  const maxSeconds = seconds ?? course.maxSeconds;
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
    const timer = setTimeout(() => { if (r.state === "recording") r.stop(); }, maxSeconds * 1000);
    r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    r.onstop = async () => {
      clearTimeout(timer);
      stream.getTracks().forEach((t) => t.stop());
      if (!alive.current) return;
      setState("busy");
      const heard = await transcribe(new Blob(chunks, { type: r.mimeType || "audio/webm" }), strict ? { strict: "1" } : {}); // strict: 2 máy nghe, trả thêm `second`
      if (!alive.current) return;
      if (heard.error || !heard.text) setError(heard.error || "Máy chưa nghe thấy gì. Nói to hơn một chút nhé!");
      else onText(heard.text, heard.second);
      setState("idle");
    };
    rec.current = r;
    r.start();
    setState("recording");
  };
  return { state, error, toggle };
}

export function MicButton({ state, onClick, label = "Đọc cho AI chấm" }: { state: "idle" | "recording" | "busy"; onClick: () => void; label?: string }) {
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

type CoachItem = { word: string; ipa: string; heardAs: string; tip: string };

/** Kết quả chấm phát âm 1 lượt đọc: điểm /100, từ chưa rõ, máy nghe thành gì + cách sửa từng từ (AI). */
export function PronunciationResult({ target, heard, strict = false }: { target: string; heard: string; strict?: boolean }) {
  const { id: course } = useCourse();
  const { words, ratio } = matchSpoken(target, heard, strict);
  const missed = words.filter((w) => !w.ok).map((w) => w.text).slice(0, 3);
  const missedKey = missed.join(" ");
  const [items, setItems] = useState<CoachItem[] | null>(null);
  const [failed, setFailed] = useState("");
  useEffect(() => {
    if (!missedKey) return;
    const ctrl = new AbortController();
    fetch(`${SPEAKING_API}/pronunciation`, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
      body: JSON.stringify({ target, heard: heard.slice(0, 300), words: missedKey.split(" "), course }),
    }).then(async (r) => {
      const d = await r.json().catch(() => ({}));
      if (r.ok) setItems(d.items); else setFailed(d.error || "AI chưa góp ý được lúc này.");
    }).catch(() => { if (!ctrl.signal.aborted) setFailed("AI chưa góp ý được lúc này. Bấm Chậm để nghe lại nhé!"); });
    return () => ctrl.abort();
  }, [target, heard, missedKey, course]);
  const score = Math.round(ratio * 100);
  return (
    <div className="mt-3 rounded-xl bg-background px-4 py-3 text-left">
      <div className="flex items-start gap-4">
        <p className={`shrink-0 text-center font-extrabold ${score >= 80 ? "text-emerald-700" : "text-amber-700"}`}>
          <span className="block text-3xl leading-none tabular-nums">{score}</span><span className="text-xs">/100</span>
        </p>
        <div className="min-w-0">
          <p className="text-lg font-bold leading-relaxed">
            {words.map((w, i) => (
              <span key={i} className={w.ok ? "text-emerald-700" : "text-amber-700 underline decoration-dotted underline-offset-4"}>{w.text} </span>
            ))}
          </p>
          <p className="text-sm text-muted">
            {score >= 95 ? "Rất rõ! Người nước ngoài nghe là hiểu ngay."
              : score >= 60 ? "Khá tốt! Đọc rõ hơn các từ gạch chân nhé."
                : "Bấm Chậm để nghe từng từ, rồi thử lại nhé."}
          </p>
        </div>
      </div>
      {missed.length > 0 && (
        <div className="mt-3 border-t border-line pt-3">
          <p className="text-sm text-muted">AI nghe thành: <span className="font-bold text-foreground" lang="en">{heard}</span></p>
          {!items && !failed && <p className="mt-1 text-sm text-muted">AI đang xem cách sửa...</p>}
          {failed && <p className="mt-1 text-sm text-amber-800">{failed}</p>}
          <ul className="mt-2 space-y-2">
            {items?.map((c) => (
              <li key={c.word} className="rounded-lg bg-white border border-line px-3 py-2 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p><b className="text-base text-primary">{c.word}</b> <span className="text-muted">{c.ipa}</span>{c.heardAs && <span className="text-amber-800"> · nghe giống “{c.heardAs}”</span>}</p>
                  <PlayButton text={c.word} recorded={false} slow label="Nghe từ này" />
                </div>
                <p className="mt-1 text-foreground">{c.tip}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Nghe mẫu + nghe chậm + đọc cho AI chấm phát âm. */
export function PracticeLine({ text, voice, recorded = true }: { text: string; voice?: Voice; recorded?: boolean }) {
  const [result, setResult] = useState<{ heard: string; n: number } | null>(null);
  const { state, error, toggle } = useRecorder((heard) => setResult((r) => ({ heard, n: (r?.n ?? 0) + 1 })));
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <PlayButton text={text} voice={voice} recorded={recorded} />
        <PlayButton text={text} voice={voice} recorded={recorded} slow />
        <MicButton state={state} onClick={toggle} />
      </div>
      <div aria-live="polite">
        {error && <p className="mt-2 text-sm text-amber-800">{error}</p>}
        {result && !error && <PronunciationResult key={result.n} target={text} heard={result.heard} />}
      </div>
    </div>
  );
}

/** Nhãn vùng giọng, chỉ hiện ở khóa có nhiều giọng */
export function AccentTag({ voice }: { voice: Voice }) {
  return <span className="ui-badge">{ACCENTS[VOICES[voice].accent].name}</span>;
}

export function PlayButton({ text, voice = "a", slow = false, recorded = true, label }: { text: string; voice?: Voice; slow?: boolean; recorded?: boolean; label?: string }) {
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

// ───────────── Đếm câu/mục đã làm trong 1 bước (mốc 60%, needOf) ─────────────
const ActContext = createContext<(item: string | number) => void>(() => {});
export const ActProvider = ActContext.Provider;
/** Báo đã làm xong 1 câu/mục, báo lại nhiều lần vẫn tính 1 */
export const useAct = () => useContext(ActContext);
/** Dùng cho onClick của khung chứa nút nghe/ghi âm: bấm nút nào cũng tính, nên máy không có micro vẫn học tiếp được */
export const onButton = (work: () => void) => (e: React.MouseEvent) => { if ((e.target as HTMLElement).closest("button")) work(); };
export function useActs(): [(prefix: string) => number, (id: string) => void] {
  const [hits, setHits] = useState<ReadonlySet<string>>(new Set());
  const act = useCallback((id: string) => setHits((h) => (h.has(id) ? h : new Set(h).add(id))), []);
  return [(prefix) => [...hits].filter((h) => h.startsWith(prefix)).length, act];
}
/** Vừa xong 1 bước lần đầu: LearnFrame nghe sự kiện này để hiện dấu tick */
export const STEP_DONE = "lucy-step-done";
const celebrate = () => window.dispatchEvent(new Event(STEP_DONE));

// ───────────── Tiến độ + tuỳ chọn, lưu trên trình duyệt (tiến độ còn đồng bộ vào tài khoản, xem progressSync.ts) ─────────────
const subscribe = (cb: () => void) => {
  window.addEventListener(STORE_CHANGE, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(STORE_CHANGE, cb); window.removeEventListener("storage", cb); };
};
const read = (key: string) => { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } };
export function useStored(key: string): [string, (v: string) => void] {
  const value = useSyncExternalStore(subscribe, () => read(key), () => "");
  const set = useCallback((v: string) => {
    try { localStorage.setItem(key, v); } catch { /* chế độ riêng tư: bỏ qua, chỉ không nhớ được */ }
    window.dispatchEvent(new Event(STORE_CHANGE));
  }, [key]);
  return [value, set];
}

export function useTeacherMode(): [boolean, (on: boolean) => void] {
  const [v, set] = useStored("lucy_speaking_teacher");
  return [v === "1", (on) => set(on ? "1" : "")];
}

/** Tự học hay học với giáo viên. Máy đã bật "Tôi là giáo viên" từ trước thì mặc định là học với giáo viên. */
export type StudyMode = "self" | "class";
export function useStudyMode(): [StudyMode, (m: StudyMode) => void] {
  const [teacher] = useTeacherMode();
  const [v, set] = useStored("lucy_speaking_mode");
  return [v === "self" || v === "class" ? v : teacher ? "class" : "self", set];
}

/** slug → số sao cao nhất (1–3). Có mặt trong đây = đã hoàn thành bài. */
export function useSpeakingProgress(): [Record<string, number>, (slug: string, stars: number) => void] {
  const [raw, set] = useStored("lucy_speaking_done");
  useEffect(syncProgress, []); // trang nào hiện tiến độ cũng gọi hook này
  let done: Record<string, number> = {};
  try { const p = JSON.parse(raw || "{}"); if (p && typeof p === "object") done = p; } catch { /* dữ liệu hỏng → coi như chưa học */ }
  return [done, (slug, stars) => { set(JSON.stringify({ ...done, [slug]: Math.max(stars, done[slug] ?? 0) })); if (!done[slug]) celebrate(); }];
}

/** Bước nào của buổi nào đã học. Qua trò chơi cuối buổi (useSpeakingProgress) = xong cả buổi. */
export function useStepProgress(): [(slug: string, step: string) => boolean, (slug: string, step: string) => void] {
  const [raw, set] = useStored("lucy_speaking_steps");
  const [done] = useSpeakingProgress();
  let steps: Record<string, string[]> = {};
  try { const p = JSON.parse(raw || "{}"); if (p && typeof p === "object") steps = p; } catch { /* dữ liệu hỏng → coi như chưa học */ }
  const has = (slug: string, step: string) => !!done[slug] || !!steps[slug]?.includes?.(step);
  return [has, (slug, step) => { if (has(slug, step)) return; set(JSON.stringify({ ...steps, [slug]: [...(steps[slug] ?? []), step] })); celebrate(); }];
}

/** Khóa học viên đã chọn (slug trong lib/courses.ts). Chỉ để biết hiện khóa nào, chưa phải quyền đã đóng học phí. */
export function useChosenCourses(): [Record<string, 1>, (...slugs: string[]) => void] {
  const [raw, set] = useStored("lucy_courses");
  let all: Record<string, 1> = {};
  try { const p = JSON.parse(raw || "{}"); if (p && typeof p === "object") all = p; } catch { /* dữ liệu hỏng → coi như chưa chọn */ }
  return [all, (...slugs) => set(JSON.stringify({ ...all, ...Object.fromEntries(slugs.map((s) => [s, 1])) }))];
}

/** Đã lấy xong tiến độ và khóa đã chọn từ tài khoản (mất mạng thì tính là xong, dùng bản trên máy). */
export const useSynced = () => useSyncExternalStore(subscribe, isSynced, () => false);

/** Điểm cao nhất (/100) của bài kiểm tra nói cuối module, `pass` = từng đạt. Khóa: "work-1", "kids-2"... */
export function useTestResults(): [Record<string, { score: number; pass: boolean }>, (id: string, score: number, pass: boolean) => void] {
  const [raw, set] = useStored("lucy_speaking_tests");
  let all: Record<string, { score: number; pass: boolean }> = {};
  try { const p = JSON.parse(raw || "{}"); if (p && typeof p === "object") all = p; } catch { /* dữ liệu hỏng → coi như chưa thi */ }
  return [all, (id, score, pass) => set(JSON.stringify({ ...all, [id]: { score: Math.max(score, all[id]?.score ?? 0), pass: pass || !!all[id]?.pass } }))];
}
