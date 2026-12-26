"use client";
import { useEffect, useMemo, useState } from "react";
import { WritingResult, type Result as EssayResult } from "@/components/tools/FreeWritingChecker";
import { PlayButton, useAct, useStored } from "@/components/speaking/kit";
import type { Block } from "@/lib/courseLessons/types";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
type Of<T extends Block["t"]> = Extract<Block, { t: T }>;
const H3 = "ui-serif text-2xl md:text-[1.7rem]";
export const countWords = (t: string) => (t.match(/[A-Za-z0-9'’-]+/g) || []).length;
/** Dữ liệu JSON lưu trên trình duyệt, hỏng thì coi như chưa có */
function useJson<T>(key: string, empty: T): [T, (v: T) => void] {
  const [raw, set] = useStored(key);
  const value = useMemo<T>(() => { try { return raw ? JSON.parse(raw) : empty; } catch { return empty; } }, [raw, empty]);
  return [value, (v) => set(JSON.stringify(v))];
}

export function Model({ b }: { b: Of<"model"> }) {
  return (
    <div className="max-w-[48em]">
      <h3 className={H3}>{b.title}</h3>
      {b.intro && <p className="mt-2 text-lg">{b.intro}</p>}
      <dl className="mt-3 rounded-2xl bg-white px-5 divide-y divide-line">
        {b.parts.map((p) => (
          <div key={p.text} className="py-3.5 grid sm:grid-cols-[11em_1fr] gap-x-5 gap-y-1">
            <dt className="font-bold text-primary">{p.label}</dt>
            <dd className="flex items-start justify-between gap-3"><span lang="en" className="text-lg leading-relaxed">{p.text}</span>{b.voice && <span className="shrink-0"><PlayButton text={p.text} voice={b.voice} /></span>}</dd>
          </div>
        ))}
      </dl>
      {b.note && <p className="mt-3 text-lg">{b.note}</p>}
    </div>
  );
}

export function Compose({ b, storeKey }: { b: Of<"compose">; storeKey: string }) {
  return (
    <div className="max-w-[46em]">
      <h3 className={H3}>{b.title}</h3>
      <p className="mt-2 text-muted">{b.intro}</p>
      <ul className="mt-4 space-y-4">{b.items.map((it, i) => <li key={it.cue}><ComposeItem it={it} storeKey={`${storeKey}:cau-${b.title}-${i}`} /></li>)}</ul>
    </div>
  );
}
function ComposeItem({ it, storeKey }: { it: Of<"compose">["items"][number]; storeKey: string }) {
  const [text, setText] = useStored(storeKey);
  const act = useAct();
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-white p-5">
      <label className="block text-lg">{it.cue}
        <textarea lang="en" value={text} onChange={(e) => setText(e.target.value)} rows={2} maxLength={400} className="ui-input mt-2 w-full" /></label>
      <button type="button" disabled={!text.trim()} onClick={() => { setOpen(true); act(it.cue); }} className="btn-outline mt-2 min-h-11 cursor-pointer disabled:opacity-50">So với câu mẫu</button>
      <div aria-live="polite">{open && <><p lang="en" className="mt-3 text-lg font-bold">{it.sample}</p>{it.note && <p className="text-muted">{it.note}</p>}</>}</div>
    </div>
  );
}

// ───────────── Bài viết AI chấm ─────────────
const NO_ESSAY: EssayResult | null = null;
export function Essay({ b, storeKey }: { b: Of<"essay">; storeKey: string }) {
  const [text, setText] = useStored(`${storeKey}:essay`);
  const [result, setResult] = useJson<EssayResult | null>(`${storeKey}:essay-result`, NO_ESSAY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const words = countWords(text);
  const act = useAct();
  // Đủ số từ là được đi tiếp: AI hết lượt chấm thì vẫn tự đối chiếu được
  useEffect(() => { if (words >= b.min) act("bai-viet"); }, [words, b.min, act]);
  const submit = async () => {
    setBusy(true); setError("");
    try {
      const res = await fetch(`${API}/api/free-tools/writing-check`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taskType: b.task, prompt: b.facts ? `${b.prompt}\n${b.facts}` : b.prompt, essay: text }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) setError(`${data.error || "Chưa chấm được lúc này."} Bài viết vẫn được giữ trên máy này. Bạn cứ bấm Tiếp để tự đối chiếu với bài mẫu.`);
      else setResult(data);
    } catch { setError("Mạng đang chập chờn. Bài viết vẫn được giữ, bấm chấm lại nhé."); }
    setBusy(false);
  };
  return (
    <div className="max-w-[46em]">
      <p className="text-lg">{b.intro}</p>
      <p lang="en" className="mt-4 rounded-2xl bg-white p-5 text-lg leading-relaxed whitespace-pre-line">{b.prompt}</p>
      <label className="mt-4 block font-bold">Bài viết của bạn
        <textarea lang="en" value={text} onChange={(e) => setText(e.target.value)} rows={10} maxLength={2500} spellCheck={false} className="ui-input mt-1.5 w-full font-normal text-lg leading-relaxed" /></label>
      <p className={words < b.min ? "text-muted" : "text-emerald-700"}>{words} từ, cần ít nhất {b.min} từ</p>
      {error && <p role="alert" className="mt-3 text-amber-800">{error}</p>}
      <button type="button" onClick={submit} disabled={busy || words < b.min} className="btn-primary mt-3 min-h-[46px] cursor-pointer disabled:opacity-50">{busy ? "AI đang chấm, khoảng 10–30 giây" : result ? "Chấm lại" : "Nộp cho AI chấm"}</button>
      <p className="mt-2 text-muted">Mỗi ngày bạn có vài lượt chấm miễn phí, nên đọc lại bài một lần trước khi nộp.</p>
      <p aria-live="polite" className="mt-4 text-lg">{result && !busy && <><b className="text-primary">Đã chấm: {result.overallBand.toFixed(1)}/9.</b> Bấm Tiếp để xem từng lỗi và bài mẫu.</>}</p>
    </div>
  );
}
export function EssayReview({ b, storeKey, stepHref }: { b: Of<"essay">; storeKey: string; stepHref: string }) {
  const [text] = useStored(`${storeKey}:essay`);
  const [result] = useJson<EssayResult | null>(`${storeKey}:essay-result`, NO_ESSAY);
  if (!text.trim()) return <NotYet href={stepHref} what="viết bài" />;
  return (
    <div className="space-y-6">
      <h3 className={H3}>Bài viết của bạn</h3>
      {result ? <WritingResult result={result} /> : <p className="text-lg">Bài này chưa được AI chấm. Bạn tự soát theo danh sách dưới đây.</p>}
      <div className="max-w-[46em]"><h3 className={H3}>Tự soát lại</h3><ul className="mt-3 list-disc pl-5 space-y-2 text-lg">{b.checklist.map((c) => <li key={c}>{c}</li>)}</ul></div>
      <div className="max-w-[46em]"><h3 className={H3}>Bài mẫu</h3><p lang="en" className="mt-3 rounded-2xl bg-white p-5 text-lg leading-[1.75] whitespace-pre-line">{b.sample}</p></div>
    </div>
  );
}
const NotYet = ({ href, what }: { href: string; what: string }) => <p className="text-lg">Bạn chưa {what}. <a href={href} className="font-bold text-primary underline underline-offset-4">Quay lại làm</a> rồi xem chữa ở đây.</p>;
