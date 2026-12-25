"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ProgressBar } from "@/components/games/GameKit";
import { buildExam, examinerOf, type ExamItem } from "@/lib/speaking/ielts";
import { AccentTag, MicButton, PlayButton, SPEAKING_API, playLine, stopLine, useRecorder, useStored } from "./kit";

const SECONDS = 40;
const MAX_TRIES = 2;
export type Answer = { text: string; seconds: number; tries: number };
type Draft = { items: ExamItem[]; answers: (Answer | null)[] };
export type Graded = { band: number; fluency: number; vocabulary: number; grammar: number; items: ({ note: string; better: string } | null)[]; strength: string; focus: string };
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

/** Giám khảo hỏi lần lượt, học viên trả lời bằng giọng nói, AI ước tính band. Luyện 1 chủ đề; thi thử nằm ở IeltsLive. */
export default function IeltsExam({ id, pool, onGraded, after }: { id: string; pool: Record<string, { q: string; vi: string }[]>; onGraded: (band: number) => void; after?: ReactNode }) {
  // Đề + câu trả lời giữ trên máy: tải lại trang hay AI bận thì không phải nói lại
  const [raw, setRaw] = useStored(`lucy_ielts_draft_${id}`);
  let draft: Draft | null = null;
  try { const p = JSON.parse(raw || "null"); if (Array.isArray(p?.items) && p.items.length && Array.isArray(p.answers)) draft = p; } catch { /* nháp hỏng → làm đề mới */ }
  const [at, setAt] = useState(-1); // -1 = giới thiệu, bằng số câu = xem lại trước khi chấm
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Graded | null>(null);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => stopLine, []);

  const total = draft?.items.length ?? 5;
  const answered = draft?.answers.filter(Boolean).length ?? 0;
  const need = Math.ceil(total / 2);

  const go = (i: number, items = draft?.items) => {
    stopLine(); setError(""); setAt(i);
    top.current?.scrollIntoView({ block: "start" });
    if (items?.[i]) playLine(items[i].q, examinerOf(items[i].topic));
  };
  const start = () => {
    const items = buildExam(pool);
    setRaw(JSON.stringify({ items, answers: items.map(() => null) }));
    setResult(null);
    go(0, items);
  };
  const save = (i: number, a: Answer) => draft && setRaw(JSON.stringify({ ...draft, answers: draft.items.map((_, k) => (k === i ? a : draft.answers[k] ?? null)) }));

  const submit = async () => {
    if (!draft) return;
    setBusy(true); setError("");
    try {
      const res = await fetch(`${SPEAKING_API}/ielts`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: draft.items.map((x, i) => ({ q: x.q, a: draft.answers[i]?.text ?? "", seconds: draft.answers[i]?.seconds ?? 0 })) }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) {
        const bad = Number.isInteger(d.at) ? draft.answers[d.at] : null; // câu có từ bị chặn: cho nói lại dù đã hết lượt
        if (bad) save(d.at, { ...bad, tries: 1 });
        setError(d.error || "Chưa chấm được. Thử lại nhé!");
      } else {
        setResult(d);
        onGraded(d.band);
        top.current?.scrollIntoView({ block: "start" });
      }
    } catch { setError("Mạng đang chập chờn. Câu trả lời vẫn còn, bấm chấm lại nhé!"); }
    setBusy(false);
  };

  return (
    <div ref={top} className="scroll-mt-20">
      {result && draft ? (
        <Result result={result} items={draft.items} answers={draft.answers} after={after} onRestart={start} />
      ) : at < 0 || !draft ? (
        <div className="ui-card p-5 sm:p-7 space-y-5">
          <h2 className="ui-section-title text-xl">Giám khảo hỏi 5 câu về chủ đề này</h2>
          <ol className="list-decimal pl-5 space-y-2 text-foreground">
            <li><b>Nghe câu hỏi.</b> Chữ ẩn đi như thi thật. Nghe không kịp thì bấm hiện chữ.</li>
            <li><b>Trả lời 2 đến 4 câu,</b> khoảng 15 đến 25 giây. Trả lời thẳng, thêm lý do, thêm một ví dụ của bạn.</li>
            <li><b>Nhận band ước tính</b> và câu trả lời của chính bạn được sửa cao hơn khoảng một band.</li>
          </ol>
          <p className="text-sm text-muted">Mỗi câu ghi tối đa {MAX_TRIES} lần. Ghi âm chỉ dùng để nghe ra chữ, không lưu lại. Đừng nói số điện thoại hay địa chỉ thật.</p>
          <div className="flex flex-wrap gap-3">
            {answered > 0 && draft && <button type="button" onClick={() => { const k = draft.items.findIndex((_, i) => !draft.answers[i]); go(k < 0 ? total : k); }} className="btn-primary px-7 py-3 cursor-pointer">Làm tiếp ({answered}/{total} câu)</button>}
            <button type="button" onClick={start} className={`${answered > 0 ? "btn-outline bg-white" : "btn-primary"} px-7 py-3 cursor-pointer`}>{answered > 0 ? "Làm đề mới" : "Bắt đầu"}</button>
          </div>
        </div>
      ) : at < total ? (
        <Question key={at} n={at + 1} total={total} item={draft.items[at]} answer={draft.answers[at] ?? null}
          onSave={(text, seconds) => save(at, { text, seconds, tries: (draft.answers[at]?.tries ?? 0) + 1 })} onNext={() => go(at + 1)} onBack={at > 0 ? () => go(at - 1) : null} />
      ) : (
        <div className="ui-card p-5 sm:p-7">
          <h2 className="ui-section-title text-xl mb-5">Xem lại trước khi chấm</h2>
          <ul className="divide-y divide-line">
            {draft.items.map((x, i) => (
              <li key={x.q} className="py-2 flex items-center justify-between gap-3">
                <span className="min-w-0"><span lang="en">{x.q}</span> {draft.answers[i] ? <span className="text-emerald-700 font-bold">✓ {words(draft.answers[i]!.text)} từ</span> : <span className="text-amber-800 font-bold">chưa trả lời</span>}</span>
                <button type="button" onClick={() => go(i)} className="btn-ghost shrink-0 px-4 py-2 min-h-10 text-sm cursor-pointer" aria-label={`Mở câu ${i + 1}`}>Mở</button>
              </li>
            ))}
          </ul>
          {error && <p role="alert" className="mt-4 text-amber-800 font-bold">{error}</p>}
          <button type="button" onClick={submit} disabled={busy || answered < need} className="btn-primary mt-5 px-7 py-3 cursor-pointer disabled:opacity-50">{busy ? "AI đang chấm, khoảng 20 giây..." : "Chấm band"}</button>
          {answered < need && <p className="mt-2 text-sm text-muted">Cần trả lời ít nhất {need} câu mới ước tính được band.</p>}
        </div>
      )}
    </div>
  );
}

function Question({ n, total, item, answer, onSave, onNext, onBack }: { n: number; total: number; item: ExamItem; answer: Answer | null; onSave: (text: string, seconds: number) => void; onNext: () => void; onBack: (() => void) | null }) {
  const voice = examinerOf(item.topic);
  const spoke = useRef(0);
  const { state, error, toggle } = useRecorder((text) => onSave(text, spoke.current), { seconds: SECONDS });
  const [show, setShow] = useState(false);
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (state !== "recording") return;
    const from = Date.now();
    const timer = setInterval(() => setSec(Math.floor((Date.now() - from) / 1000)), 250);
    return () => { clearInterval(timer); spoke.current = Math.round((Date.now() - from) / 1000); setSec(0); };
  }, [state]);
  const left = MAX_TRIES - (answer?.tries ?? 0);
  return (
    <div className="ui-card p-5 sm:p-7">
      <ProgressBar value={(n - 1) / total} />
      <h2 className="text-sm font-bold text-muted">Câu {n}/{total}</h2>
      <div className="mt-4 rounded-2xl bg-primary-soft p-4">
        <div className="flex flex-wrap items-center gap-2">
          <PlayButton text={item.q} voice={voice} label="Nghe lại câu hỏi" />
          <AccentTag voice={voice} />
          {!show && <button type="button" onClick={() => setShow(true)} className="btn-ghost px-4 py-2 min-h-10 text-sm cursor-pointer">Nghe không kịp, hiện chữ</button>}
        </div>
        {show && <p className="mt-3 text-xl font-extrabold text-primary" lang="en">{item.q}<span className="block text-base font-normal text-muted" lang="vi">{item.vi}</span></p>}
      </div>
      <div className="mt-5" aria-live="polite">
        <div className="flex flex-wrap items-center gap-3">
          {(left > 0 || state !== "idle") && <MicButton state={state} onClick={toggle} label={answer ? `Nói lại (còn ${left} lần)` : "Bấm để trả lời"} />}
          <span className="text-sm text-muted tabular-nums" aria-live="off">{state === "recording" ? `${sec} / ${SECONDS} giây${sec >= 15 && sec <= 25 ? ", độ dài vừa đẹp" : ""}` : `Tối đa ${SECONDS} giây`}</span>
        </div>
        {error && <p className="mt-2 text-sm text-amber-800">{error}</p>}
        {answer && !error && state === "idle" && <p className="mt-3 text-foreground">Máy nghe được {words(answer.text)} từ: <span lang="en">{answer.text}</span>{words(answer.text) < 15 && <span className="block mt-1 text-amber-800">Hơi ngắn. Thêm một lý do hoặc một ví dụ nhé.</span>}</p>}
      </div>
      <div className="mt-6 flex justify-between gap-3">
        {onBack ? <button type="button" onClick={onBack} disabled={state !== "idle"} className="btn-outline bg-white px-5 py-2.5 cursor-pointer disabled:opacity-50">Câu trước</button> : <span />}
        <button type="button" onClick={onNext} disabled={state !== "idle"} className={`${answer ? "btn-primary" : "btn-outline bg-white"} px-6 py-2.5 cursor-pointer disabled:opacity-50`}>{!answer ? "Bỏ qua câu này" : n === total ? "Xem lại bài" : "Câu tiếp"}</button>
      </div>
    </div>
  );
}

export function Result({ result, items, answers, clarity, after, onRestart }: { result: Graded; items: ExamItem[]; answers: (Answer | null)[]; clarity?: number | null; after?: ReactNode; onRestart: () => void }) {
  return (
    <div className="space-y-6">
      <div className="ui-card p-5 sm:p-7">
        <p className="text-sm font-bold text-muted">Band ước tính</p>
        <p className="text-5xl font-extrabold tabular-nums text-primary">{result.band.toFixed(1)}</p>
        <dl className="mt-5 grid sm:grid-cols-3 gap-x-8 gap-y-3">
          {([["Trôi chảy, mạch lạc", result.fluency], ["Vốn từ", result.vocabulary], ["Ngữ pháp", result.grammar]] as const).map(([name, v]) => (
            <div key={name}>
              <div className="flex justify-between text-sm font-bold"><dt>{name}</dt><dd className="tabular-nums">{v}/9</dd></div>
              <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-line overflow-hidden"><div className="h-full bg-primary" style={{ width: `${(v / 9) * 100}%` }} /></div>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-foreground"><b className="text-emerald-700">Làm tốt:</b> {result.strength}</p>
        <p className="mt-1 text-foreground"><b className="text-primary">Tập thêm:</b> {result.focus}</p>
        {typeof clarity === "number" && <p className="mt-1 text-foreground"><b className="text-primary">Độ rõ khi nói:</b> {clarity >= 0.8 ? "máy nghe rõ gần hết lời bạn." : clarity >= 0.65 ? "máy nghe được phần lớn, có vài chỗ chưa chắc. Nói rõ âm cuối hơn nhé." : "nhiều chỗ máy nghe chưa chắc. Nói chậm lại, rõ âm cuối, hoặc thử nơi yên tĩnh hơn."}</p>}
        <p className="mt-4 text-sm text-muted">AI đọc bản chữ của bài nói nên không chấm phát âm, tiêu chí thứ tư khi thi thật. Band này để theo dõi tiến bộ, không thay cho điểm của giám khảo.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={onRestart} className="btn-outline bg-white px-6 py-2.5 cursor-pointer">Làm đề mới</button>
          {after}
        </div>
      </div>
      <section aria-labelledby="tung-cau" className="ui-card p-5 sm:p-7">
        <h2 id="tung-cau" className="ui-section-title text-xl mb-5">Sửa từng câu</h2>
        <ol className="space-y-5">
          {items.map((x, i) => {
            const g = result.items[i];
            return (
              <li key={x.q} className="rounded-2xl border border-line p-4">
                <p className="font-extrabold text-primary" lang="en">{x.q}</p>
                {!g ? <p className="mt-1 text-muted">Bỏ qua.</p> : <>
                  <p className="mt-2 text-foreground"><b>Bạn nói:</b> <span lang="en">{answers[i]?.text}</span></p>
                  {g.note && <p className="mt-2 text-amber-900">{g.note}</p>}
                  <div className="mt-3 rounded-xl bg-primary-soft p-4">
                    <p className="text-sm font-bold text-muted">Cũng ý của bạn, cao hơn khoảng một band. Nghe rồi nói lại, đừng học thuộc.</p>
                    <p className="my-2 text-foreground" lang="en">{g.better}</p>
                    <PlayButton text={g.better} voice={examinerOf(x.topic)} recorded={false} />
                  </div>
                </>}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
