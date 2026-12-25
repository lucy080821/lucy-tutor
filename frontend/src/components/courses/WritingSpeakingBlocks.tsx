"use client";
import { useMemo, useState } from "react";
import { WritingResult, type Result as EssayResult } from "@/components/tools/FreeWritingChecker";
import { CourseContext, MicButton, PlayButton, SPEAKING_API, stopLine, useRecorder, useStored } from "@/components/speaking/kit";
import { COURSES } from "@/lib/speaking/courses";
import { TALKS, type TalkTask } from "@/lib/courseLessons/talks";
import type { Block } from "@/lib/courseLessons/types";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
type Of<T extends Block["t"]> = Extract<Block, { t: T }>;
const H3 = "ui-serif text-2xl md:text-[1.7rem]";
const countWords = (t: string) => (t.match(/[A-Za-z0-9'’-]+/g) || []).length;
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
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-white p-5">
      <label className="block text-lg">{it.cue}
        <textarea lang="en" value={text} onChange={(e) => setText(e.target.value)} rows={2} maxLength={400} className="ui-input mt-2 w-full" /></label>
      <button type="button" disabled={!text.trim()} onClick={() => setOpen(true)} className="btn-outline mt-2 min-h-11 cursor-pointer disabled:opacity-50">So với câu mẫu</button>
      <div aria-live="polite">{open && <><p lang="en" className="mt-3 text-lg font-bold">{it.sample}</p>{it.note && <p className="text-muted">{it.note}</p>}</>}</div>
    </div>
  );
}

const LINE = [{ color: "#3459c9", dash: undefined }, { color: "#c2621a", dash: "7 5" }];
/** Biểu đồ đường kiểu đề Task 1: tối đa 2 đường, thang 0–80, nhãn tên nằm ở đầu phải; bảng số nằm dưới */
export function ChartBlock({ b }: { b: Of<"chart"> }) {
  const X = (i: number) => 44 + (i * 380) / (b.x.length - 1), Y = (v: number) => 230 - v * 2.6;
  return (
    <figure className="max-w-[46em] rounded-2xl bg-white p-5">
      <figcaption><span lang="en" className="font-bold">{b.title}</span><span className="block text-muted">Số liệu minh họa, soạn riêng cho bài học.</span></figcaption>
      <svg viewBox="0 0 520 262" role="img" aria-label={`${b.title}. Số liệu đầy đủ ở bảng bên dưới.`} className="mt-3 w-full h-auto text-[13px] max-sm:text-[19px]">
        {[0, 20, 40, 60, 80].map((v) => <g key={v}><line x1="44" x2="424" y1={Y(v)} y2={Y(v)} stroke="#dfe3ec" /><text x="36" y={Y(v) + 4} textAnchor="end" fill="#4b5568">{v}{b.unit}</text></g>)}
        {b.x.map((x, i) => <text key={x} x={X(i)} y="252" textAnchor="middle" fill="#4b5568">{x}</text>)}
        {b.series.map((s, k) => (
          <g key={s.name}>
            <polyline points={s.values.map((v, i) => `${X(i)},${Y(v)}`).join(" ")} fill="none" stroke={LINE[k].color} strokeDasharray={LINE[k].dash} strokeWidth="2.5" strokeLinejoin="round" />
            {s.values.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r="4.5" fill={LINE[k].color} stroke="#fff" strokeWidth="2"><title>{`${s.name}, ${b.x[i]}: ${v}${b.unit}`}</title></circle>)}
            <text x="434" y={Y(s.values[s.values.length - 1]) + 4} fill="#1c2233" fontWeight="700">{s.name}</text>
          </g>
        ))}
      </svg>
      <details className="mt-2"><summary className="cursor-pointer min-h-10 flex items-center font-bold text-primary">Xem bảng số liệu</summary>
        <table className="ui-table w-full"><thead><tr><th>Year</th>{b.series.map((s) => <th key={s.name}>{s.name}</th>)}</tr></thead>
          <tbody>{b.x.map((x, i) => <tr key={x}><td>{x}</td>{b.series.map((s) => <td key={s.name}>{s.values[i]}{b.unit}</td>)}</tr>)}</tbody></table>
      </details>
    </figure>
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
  const submit = async () => {
    setBusy(true); setError("");
    try {
      const res = await fetch(`${API}/api/free-tools/writing-check`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taskType: b.task, prompt: b.prompt, essay: text }) });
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

// ───────────── Bài nói AI chấm ─────────────
type Graded = { score: number; items: ({ task: number; note: string; better: string } | null)[]; strength: string; focus: string };
type TalkSaved = { heard: Record<number, string>; result: Graded | null };
const NO_TALK: TalkSaved = { heard: {}, result: null };

export function Talk({ b, id, storeKey }: { b: Of<"talk">; id: string; storeKey: string }) {
  const { tasks } = TALKS[id];
  const [s, save] = useJson<TalkSaved>(`${storeKey}:talk`, NO_TALK);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const said = tasks.filter((_, i) => s.heard[i]).length;
  const submit = async () => {
    stopLine(); setBusy(true); setError("");
    try {
      const res = await fetch(`${SPEAKING_API}/test`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, answers: tasks.map((_, i) => s.heard[i] ?? "") }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) setError(data.error || "Chưa chấm được. Câu trả lời vẫn được giữ, thử lại sau nhé.");
      else save({ ...s, result: data });
    } catch { setError("Mạng đang chập chờn. Câu trả lời vẫn được giữ, bấm nộp lại nhé."); }
    setBusy(false);
  };
  return (
    <CourseContext.Provider value={COURSES.work}>
      <p className="text-lg max-w-[42em]">{b.intro}</p>
      <p className="mt-2 text-muted max-w-[42em]">Ghi âm chỉ dùng để máy nghe ra chữ, không lưu lại. Đừng nói số điện thoại hay địa chỉ thật.</p>
      <ol className="mt-4 space-y-4">{tasks.map((t, i) => <li key={t.say}><TalkItem n={i + 1} task={t} heard={s.heard[i]} onHeard={(text) => save({ heard: { ...s.heard, [i]: text }, result: null })} /></li>)}</ol>
      {error && <p role="alert" className="mt-4 text-amber-800">{error}</p>}
      <button type="button" onClick={submit} disabled={busy || !said} className="btn-primary mt-5 min-h-[46px] cursor-pointer disabled:opacity-50">{busy ? "AI đang chấm" : `Nộp cho AI chấm${said < tasks.length ? ` (còn ${tasks.length - said} câu chưa nói)` : ""}`}</button>
      <p aria-live="polite" className="mt-4 text-lg">{s.result && <><b className="text-primary">Đã chấm: {s.result.score}/100.</b> Bấm Tiếp để xem góp ý từng câu.</>}</p>
    </CourseContext.Provider>
  );
}
function TalkItem({ n, task, heard, onHeard }: { n: number; task: TalkTask; heard?: string; onHeard: (t: string) => void }) {
  const { state, error, toggle } = useRecorder(onHeard, { seconds: task.seconds });
  return (
    <div className="rounded-2xl bg-white p-5 max-w-[46em]">
      <p className="text-lg"><b>{n}.</b> <span lang="en">{task.say}</span></p>
      <p className="text-muted">{task.vi} Nói tối đa {task.seconds} giây.</p>
      <div className="mt-3 flex flex-wrap gap-2"><PlayButton text={task.say} voice={task.voice} /><MicButton state={state} onClick={toggle} label={heard ? "Nói lại" : "Trả lời"} /></div>
      <div aria-live="polite">{error ? <p className="mt-2 text-amber-800">{error}</p> : heard && <p className="mt-2">Máy nghe ra: <span lang="en">“{heard}”</span></p>}</div>
    </div>
  );
}
export function TalkReview({ b, id, storeKey, stepHref }: { b: Of<"talk">; id: string; storeKey: string; stepHref: string }) {
  const { tasks } = TALKS[id];
  const [s] = useJson<TalkSaved>(`${storeKey}:talk`, NO_TALK);
  if (!Object.keys(s.heard).length) return <NotYet href={stepHref} what="trả lời câu nào" />;
  return (
    <div className="space-y-6">
      {s.result ? (
        <div className="max-w-[46em] space-y-2 text-lg">
          <p><span className="ui-serif block text-6xl text-primary">{s.result.score}/100</span>điểm nói ước lượng, không phải band IELTS</p>
          <p><b>Làm tốt:</b> {s.result.strength}</p><p><b>Tập trung sửa:</b> {s.result.focus}</p>
        </div>
      ) : <p className="text-lg">Các câu này chưa được AI chấm. Bạn so với câu mẫu bên dưới nhé.</p>}
      <ol className="space-y-4">
        {tasks.map((t, i) => (
          <li key={t.say} className="rounded-2xl bg-white p-5 max-w-[50em] space-y-2">
            <p className="text-lg"><b>{i + 1}. <span lang="en">{t.say}</span></b></p>
            <p>Bạn nói: {s.heard[i] ? <span lang="en">{s.heard[i]}</span> : "chưa trả lời"}</p>
            {s.result?.items[i] && <><p className="text-muted">{s.result.items[i]!.note}</p><p>Câu của bạn, đã sửa: <span lang="en" className="text-emerald-800">{s.result.items[i]!.better}</span></p></>}
            <p className="border-l-4 border-highlight pl-3">Trả lời mẫu: <span lang="en">{b.samples[i]}</span></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
