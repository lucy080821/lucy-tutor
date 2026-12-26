"use client";
import { useEffect, useRef, useState } from "react";
import { getSessionUserId } from "@/lib/session";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
export const post = async (path: string, body: object) => {
  const res = await fetch(`${API}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
};

export const loginHref = () => `/auth?next=${encodeURIComponent(window.location.pathname + window.location.hash)}`;

/** AI dịch từ/cụm từ theo câu đang đọc, học viên sửa lại nếu muốn rồi lưu vào Phòng Gym */
export default function AddVocabCard({ text, sentence, top, left, onClose }: { text: string; sentence: string; top: number; left: number; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [userId] = useState(getSessionUserId);
  const [word, setWord] = useState(text);
  const [meaning, setMeaning] = useState("");
  const [extra, setExtra] = useState({ phonetic: "", pos: "" });
  const [step, setStep] = useState<"loading" | "ready" | "saving" | "saved" | "existed">("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;
    let live = true;
    post("/api/ai/lookup-word", { word: text, sentence }).then((d) => {
      if (!live) return;
      setStep("ready");
      if (d.found === false) { setError("AI chưa dịch được. Bạn tự gõ nghĩa rồi lưu nhé."); return; }
      setWord(d.word); setMeaning(d.meaning); setExtra({ phonetic: d.phonetic, pos: d.pos });
    }).catch(() => { if (live) { setStep("ready"); setError("AI chưa dịch được. Bạn tự gõ nghĩa rồi lưu nhé."); } });
    return () => { live = false; };
  }, [userId, text, sentence]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) onClose(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [onClose]);

  const save = async () => {
    setStep("saving"); setError("");
    try {
      const d = await post("/api/srs/vocab/custom", { userId, word: word.trim(), meaning: meaning.trim(), ...extra, example: sentence, skipIfExists: true });
      setStep(d.existed ? "existed" : "saved");
    } catch { setStep("ready"); setError("Chưa lưu được. Kiểm tra mạng rồi thử lại."); }
  };

  return (
    <div ref={ref} role="dialog" aria-label="Thêm từ vào Phòng Gym" lang="vi" style={{ position: "fixed", top, left, transform: "translateX(-50%)", zIndex: 301 }} className="w-[min(320px,calc(100vw-24px))] bg-surface border border-line rounded-2xl shadow-card-hover p-4 text-base text-foreground">
      <div className="flex items-start justify-between gap-2">
        <p className="font-bold text-primary">Thêm vào Phòng Gym từ vựng</p>
        <button type="button" onClick={onClose} aria-label="Đóng" className="w-9 h-9 -mt-2 -mr-2 shrink-0 rounded-full text-muted hover:bg-primary-soft cursor-pointer">×</button>
      </div>
      {!userId ? (
        <>
          <p className="mt-1">Đăng nhập miễn phí để AI dịch và lưu “{text}” vào bộ từ của bạn.</p>
          <a href={loginHref()} className="btn-primary mt-3 w-full min-h-10 text-sm">Đăng nhập</a>
        </>
      ) : step === "loading" ? <p role="status" className="mt-2 text-muted">AI đang dịch “{text}”…</p>
        : step === "saved" || step === "existed" ? (
          <p role="status" className="mt-2"><b lang="en">{word}</b> {step === "saved" ? "đã vào Phòng Gym." : "đã có sẵn trong Phòng Gym."} <a href="/gym" target="_blank" className="font-bold text-primary underline underline-offset-4">Mở để ôn</a></p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); save(); }} className="mt-2 space-y-2">
            <label className="block text-sm text-muted">Từ hoặc cụm từ<input lang="en" value={word} onChange={(e) => setWord(e.target.value)} maxLength={100} className="ui-input mt-1 w-full text-foreground" /></label>
            {(extra.phonetic || extra.pos) && <p className="text-sm text-muted">{extra.phonetic} {extra.pos}</p>}
            <label className="block text-sm text-muted">Nghĩa trong câu này<input value={meaning} onChange={(e) => setMeaning(e.target.value)} maxLength={200} className="ui-input mt-1 w-full text-foreground" /></label>
            <button type="submit" disabled={step === "saving" || !word.trim() || !meaning.trim()} className="btn-primary w-full min-h-10 text-sm cursor-pointer disabled:opacity-50">{step === "saving" ? "Đang lưu…" : "Lưu vào Phòng Gym"}</button>
          </form>
        )}
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}
