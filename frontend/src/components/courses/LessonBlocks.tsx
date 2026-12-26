"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CourseContext, MicButton, PlayButton, playLine, PronunciationResult, stopLine, useRecorder, useStored, useTestResults } from "@/components/speaking/kit";
import { COURSES } from "@/lib/speaking/courses";
import { matchSpoken } from "@/lib/textGrading";
import { answerText, clipSrc, isRight, plain, type Block, type Clip, type CourseLesson, type Mouth, type Passage, type Question, type Test } from "@/lib/courseLessons/types";
import TalkExam from "@/components/speaking/TalkExam";
import SpeakBlock, { SpeakReview } from "./SpeakBlock";
import { FigureView } from "./Figures";
import WordCards from "./WordCards";
import { Compose, Essay, EssayReview, Model } from "./WritingSpeakingBlocks";

type Of<T extends Block["t"]> = Extract<Block, { t: T }>;
const H3 = "ui-serif text-2xl md:text-[1.7rem]";
const RIGHT = "border-emerald-600 bg-emerald-50 text-emerald-800";
/** Câu hỏi viết bằng tiếng Việt thì không gắn lang="en" cho trình đọc màn hình */
const VI = /[À-ỹ]/;
const WRONG = "border-red-400 bg-red-50 text-red-800";

export default function BlockView({ block: b, lesson, storeKey }: { block: Block; lesson: CourseLesson; storeKey: string }) {
  switch (b.t) {
    case "text": return <div className="max-w-[40em] space-y-3 text-lg leading-relaxed">{b.title && <h3 className={H3}>{b.title}</h3>}{b.body.map((p) => <p key={p}>{p}</p>)}</div>;
    case "rules": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <dl className="mt-3 max-w-[48em] divide-y divide-line-strong border-y border-line-strong">
          {b.items.map((r) => <div key={r.name} className="py-3.5 grid sm:grid-cols-[15em_1fr] gap-x-6"><dt className="font-bold text-primary">{r.name}</dt><dd>{r.desc}</dd></div>)}
        </dl>
      </div>
    );
    case "skim": return <Skim b={b} />;
    case "demo": return <Demo b={b} />;
    case "pick": return <Pick b={b} />;
    case "quiz": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        {b.intro && <p className="mt-2 text-muted max-w-[42em]">{b.intro}</p>}
        {b.passage && <div className="mt-4 max-w-[46em]"><PassageView p={b.passage} /></div>}
        {b.clip && <div className="mt-4 max-w-[46em]"><ClipPlayer clip={b.clip} transcript /></div>}
        <div className="mt-4 space-y-4">{b.qs.map((q) => <QuickQuestion key={q.id} q={q} />)}</div>
      </div>
    );
    case "ipa": return <IpaChart b={b} />;
    case "sounds": return <Sounds b={b} />;
    case "pairs": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <p className="mt-2 text-muted max-w-[42em]">{b.intro}</p>
        <ul className="mt-4 grid xl:grid-cols-2 gap-4">{b.items.map((pair) => <li key={pair[0].en} className="rounded-2xl bg-white grid grid-cols-2 divide-x divide-line">{pair.map((w, i) => <PairWord key={w.en} word={w} other={pair[1 - i]} />)}</li>)}</ul>
      </div>
    );
    case "lines": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <p className="mt-2 text-muted max-w-[42em]">{b.intro}</p>
        <ul className="mt-4 space-y-4">{b.items.map((l) => <li key={l.en}><ReadLine line={l} /></li>)}</ul>
      </div>
    );
    case "test": return <TestBlock b={b} storeKey={storeKey} />;
    case "review": return (
      <div className="space-y-12">
        {lesson.steps.flatMap((st) => st.blocks.map((x, k) => {
          const stepHref = `#${st.id}`, key = `${st.id}${k}`;
          return x.t === "test" ? <Review key={key} test={x} storeKey={storeKey} stepHref={stepHref} />
            : x.t === "essay" ? <EssayReview key={key} b={x} storeKey={storeKey} stepHref={stepHref} />
            : x.t === "speak" ? <SpeakReview key={key} b={x} storeKey={storeKey} stepHref={stepHref} /> : null;
        }))}
      </div>
    );
    case "model": return <Model b={b} />;
    case "compose": return <Compose b={b} storeKey={storeKey} />;
    case "chart": case "process": case "map": return <FigureView b={b} />;
    case "speak": return <SpeakBlock b={b} storeKey={storeKey} />;
    case "essay": return <Essay b={b} storeKey={storeKey} />;
    case "talk": return <TalkExam id={b.id} />;
    case "cards": return <WordCards mode={b.mode} words={b.words} />;
    case "words": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <ul className="mt-3 grid lg:grid-cols-2 gap-x-10">
          {b.items.map((w) => (
            <li key={w.en} className="flex items-center justify-between gap-4 border-b border-line-strong py-3">
              <div><p><b lang="en" className="text-lg">{w.en}</b> <span className="text-muted">{w.ipa}</span></p><p>{w.vi}</p><p lang="en" className="text-muted">{w.ex}</p></div>
              <PlayButton text={w.en} recorded={!b.tts} />
            </li>
          ))}
        </ul>
      </div>
    );
    case "write": return <Write b={b} storeKey={storeKey} />;
    case "todo": return <div><h3 className={H3}>{b.title}</h3><ul className="mt-3 max-w-[42em] list-disc pl-5 space-y-2 text-lg">{b.items.map((i) => <li key={i}>{i}</li>)}</ul></div>;
  }
}

/** {ee} gạch liền (âm 1), <i> gạch chấm (âm 2), [j] gạch sóng (âm 3): phân biệt bằng kiểu gạch, không chỉ bằng màu */
function Marked({ text }: { text: string }) {
  return <span lang="en">{text.split(/(\{[^}]*\}|<[^>]*>|\[[^\]]*\])/).map((p, i) =>
    p[0] === "{" ? <span key={i} className="text-primary underline decoration-2 underline-offset-4">{p.slice(1, -1)}</span>
      : p[0] === "<" ? <span key={i} className="text-orange-800 underline decoration-dotted decoration-2 underline-offset-4">{p.slice(1, -1)}</span>
        : p[0] === "[" ? <span key={i} className="text-emerald-800 underline decoration-wavy decoration-2 underline-offset-4">{p.slice(1, -1)}</span> : p)}</span>;
}

function PassageView({ p }: { p: Passage }) {
  return (
    <article lang="en" className="rounded-2xl bg-white p-5 md:p-7">
      <h4 className="ui-serif text-2xl">{p.title}</h4>
      {p.paras.map((x) => <p key={x.text} className="mt-3 text-lg leading-[1.75]">{x.label && <b className="text-primary mr-2">{x.label}</b>}{x.text}</p>)}
    </article>
  );
}

function Transcript({ clip }: { clip: Clip }) {
  return <div lang="en" className="mt-3 space-y-2 leading-relaxed">{clip.turns.map((t, i) => <p key={i}>{t.who && <b className="text-primary">{t.who}: </b>}{t.text}</p>)}</div>;
}
export function ClipPlayer({ clip, transcript }: { clip: Clip; transcript?: boolean }) {
  const [error, setError] = useState(false);
  const [reading, setReading] = useState(false);
  const run = useRef(0);
  useEffect(() => () => { run.current++; stopLine(); }, []);
  // Chưa có mp3 (hoặc tải lỗi): đọc từng lượt bằng giọng trình duyệt
  const readAloud = async () => {
    const my = ++run.current;
    if (reading) { stopLine(); setReading(false); return; }
    setReading(true);
    for (const t of clip.turns) { if (my !== run.current) return; await playLine(t.text, t.voice, { recorded: false }); }
    if (my === run.current) setReading(false);
  };
  if (error) return (
    <div className="rounded-2xl bg-white p-4">
      <button type="button" onClick={readAloud} className="btn-primary min-h-[46px] cursor-pointer">{reading ? "Dừng" : "Nghe bài"}</button>
      <p className="mt-2 text-muted">Bản thu chưa có hoặc chưa tải được, bài này tạm dùng giọng đọc của trình duyệt. Bấm Dừng thì lần sau nghe lại từ đầu.</p>
      {transcript && <details className="mt-2"><summary className="cursor-pointer min-h-10 flex items-center font-bold text-primary">Xem lời thoại (sau khi đã trả lời)</summary><Transcript clip={clip} /></details>}
    </div>
  );
  return (
    <div className="rounded-2xl bg-white p-4">
      <audio controls preload="metadata" src={clipSrc(clip)} onPlay={stopLine} onError={() => setError(true)} aria-label="Bài nghe" className="w-full" />
      {transcript && <details className="mt-2"><summary className="cursor-pointer min-h-10 flex items-center font-bold text-primary">Xem lời thoại (sau khi đã trả lời)</summary><Transcript clip={clip} /></details>}
    </div>
  );
}

/** Đồng hồ đếm ngược, chỉ chạy khi có `endAt` */
function useLeft(endAt: number | null) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!endAt) return;
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0), id = setInterval(tick, 500);
    return () => { clearTimeout(first); clearInterval(id); };
  }, [endAt]);
  return endAt && now ? Math.max(0, Math.ceil((endAt - now) / 1000)) : null;
}
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function Skim({ b }: { b: Of<"skim"> }) {
  const [endAt, setEndAt] = useState<number | null>(null);
  const [closed, setClosed] = useState(false);
  const left = useLeft(closed ? null : endAt);
  if (!endAt) return <button type="button" onClick={() => setEndAt(Date.now() + b.seconds * 1000)} className="btn-primary min-h-[46px] cursor-pointer">Bắt đầu đọc {b.seconds} giây</button>;
  if (!closed && left !== 0) return (
    <div className="max-w-[46em]">
      <PassageView p={b.passage} />
      <div className="mt-4 flex items-center gap-5"><span role="timer" className="text-2xl font-bold tabular-nums text-primary">{clock(left ?? b.seconds)}</span><button type="button" onClick={() => setClosed(true)} className="btn-outline cursor-pointer min-h-11">Tôi đọc xong rồi</button></div>
    </div>
  );
  return <div className="max-w-[46em] space-y-4"><p>Bài đọc đã được che lại.</p>{b.qs.map((q) => <QuickQuestion key={q.id} q={q} after={<PassageView p={b.passage} />} />)}</div>;
}

function Demo({ b }: { b: Of<"demo"> }) {
  const [on, setOn] = useState(false);
  return (
    <div className="max-w-[46em]">
      <h3 className={H3}>{b.title}</h3>
      <p lang="en" className="mt-3 rounded-2xl bg-white p-5 md:p-7 text-lg leading-[1.9]">
        {b.sentences.map((s) => <span key={s.text} className={!on ? "" : s.keep ? "bg-orange-200 box-decoration-clone px-1 -mx-1 rounded" : "text-muted/80"}>{s.text} </span>)}
      </p>
      <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className="btn-outline mt-4 min-h-11 cursor-pointer">{on ? "Hiện cả đoạn" : "Tô câu cần đọc"}</button>
      <p aria-live="polite" className="mt-3 text-lg">{on && b.note}</p>
    </div>
  );
}

function Pick({ b }: { b: Of<"pick"> }) {
  const [picked, setPicked] = useState<Record<string, number>>({});
  return (
    <div className="max-w-[46em]">
      <h3 className={H3}>{b.title}</h3>
      <div className="mt-4 space-y-5">
        {b.items.map((it, n) => {
          const p = picked[it.id], ok = p === it.answer;
          return (
            <div key={it.id} role="group" aria-label={`Đoạn ${n + 1}`} className="rounded-2xl bg-white p-4 md:p-6">
              {it.sentences.map((s, i) => (
                <button key={s} type="button" lang="en" disabled={ok} aria-pressed={p === i} onClick={() => setPicked({ ...picked, [it.id]: i })}
                  className={`block w-full text-left text-lg rounded-lg border px-3 py-2 ${ok ? "" : "cursor-pointer hover:bg-primary-soft"} ${p === i ? (ok ? RIGHT : WRONG) : "border-transparent"}`}>{s}</button>
              ))}
              <p aria-live="polite" className="px-3 pt-2">{p === undefined ? <span className="text-muted">Chọn 1 câu.</span> : ok ? <><b className="text-emerald-700">Đúng.</b> {it.why}</> : <><b className="text-red-700">Chưa phải.</b> Câu này là chi tiết hoặc ý mở đầu. Thử câu khác.</>}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const Say = ({ q }: { q: Question }) => q.say ? <span className="flex gap-2"><PlayButton text={q.say.text} voice={q.say.voice} /><PlayButton text={q.say.text} voice={q.say.voice} slow /></span> : null;

/** Câu luyện: chọn là biết đúng sai ngay */
function QuickQuestion({ q, after }: { q: Question; after?: ReactNode }) {
  const [p, setP] = useState<number | string | null>(null);
  const [text, setText] = useState("");
  const ok = p !== null && isRight(q, p);
  const word = q.say && q.q.toLowerCase() === q.say.text; // "nhìn chữ đoán âm": chỉ cho nghe sau khi chọn
  return (
    <div className="rounded-2xl bg-white p-5 max-w-[46em]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={word ? "ui-serif text-2xl" : "text-lg leading-relaxed"} lang={word ? "en" : undefined}>{q.q}</p>
        {(!word || p !== null) && <Say q={q} />}
      </div>
      {q.accept ? (
        <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) setP(text); }} className="mt-3 flex flex-wrap gap-2.5">
          <input aria-label="Câu trả lời" lang="en" value={text} readOnly={p !== null} onChange={(e) => setText(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} className={`ui-input min-h-11 w-full sm:w-72 ${p === null ? "" : ok ? RIGHT : WRONG}`} />
          {p === null && <button type="submit" disabled={!text.trim()} className="btn-primary min-h-11 cursor-pointer disabled:opacity-50">Kiểm tra</button>}
        </form>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2.5">
          {q.options.map((o, i) => (
            <button key={o} type="button" disabled={p !== null} onClick={() => setP(i)}
              className={`min-h-11 px-4 py-2 rounded-xl border text-left ${p === null ? "border-line-strong hover:border-primary cursor-pointer" : i === q.answer ? RIGHT : i === p ? WRONG : "border-line text-muted"}`}>
              {p !== null && (i === q.answer ? "✓ " : i === p ? "✗ " : "")}{o}
            </button>
          ))}
        </div>
      )}
      <div aria-live="polite">{p !== null && <p className="mt-3"><b className={ok ? "text-emerald-700" : "text-red-700"}>{ok ? "Đúng." : "Chưa đúng."}</b> {q.accept && !ok && <>Đáp án: <b lang="en">{answerText(q)}</b>. </>}{q.why}</p>}</div>
      {p !== null && after && <div className="mt-4 border-t border-line">{after}</div>}
    </div>
  );
}

/** Miệng nhìn thẳng: rx, ry của khoang miệng. teeth = đầu lưỡi giữa hai hàm răng, round = môi chu tròn */
const MOUTHS: Record<Mouth, [number, number]> = { wide: [52, 9], relaxed: [36, 13], mid: [44, 16], open: [48, 23], teeth: [44, 12], round: [22, 15] };
function MouthPicture({ kind }: { kind: Mouth }) {
  const [w, h] = MOUTHS[kind];
  return (
    <svg viewBox="0 0 140 70" className="w-36 h-auto" aria-hidden="true">
      <ellipse cx="70" cy="35" rx={w + (kind === "round" ? 12 : 8)} ry={h + 9} fill="#dfa08f" /><ellipse cx="70" cy="35" rx={w} ry={h} fill="#5b2430" />
      <path d={`M${70 - w + 7} ${35 - h * 0.55} Q70 ${35 - h * 1.05} ${70 + w - 7} ${35 - h * 0.55} L${70 + w - 13} ${35 - h * 0.1} Q70 ${35 + h * 0.05} ${70 - w + 13} ${35 - h * 0.1} Z`} fill="#fff" />
      {kind === "teeth" && <ellipse cx="70" cy="39" rx="21" ry="6" fill="#e58a8a" />}
    </svg>
  );
}

function Sounds({ b }: { b: Of<"sounds"> }) {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {b.items.map((s) => (
        <div key={s.ipa} className="rounded-2xl bg-white p-6">
          <div className="flex items-center justify-between gap-3"><h3><span className="ui-serif text-5xl text-primary">{s.ipa}</span><span className="block mt-1 font-bold">{s.name}</span></h3><MouthPicture kind={s.mouth} /></div>
          <p className="mt-4 text-lg">{s.how}</p>
          <p className="mt-3 text-muted">{s.spelling}</p>
          <div className="mt-4 flex flex-wrap gap-2">{s.examples.map((e) => <PlayButton key={e} text={e} label={e} />)}</div>
        </div>
      ))}
    </div>
  );
}

/** Mỗi ô: ký hiệu, từ ví dụ có gạch chân chỗ mang âm. Bấm là nghe từ đó. */
function IpaChart({ b }: { b: Of<"ipa"> }) {
  const [last, setLast] = useState("");
  return (
    <div>
      <h3 className={H3}>{b.title}</h3>
      <p className="mt-2 text-muted max-w-[42em]">{b.intro}</p>
      {b.groups.map((g) => (
        <section key={g.name} aria-label={g.name} className="mt-6">
          <h4 className="font-bold text-lg">{g.name}</h4>
          <p className="text-muted">{g.note}</p>
          <ul className="mt-3 grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-2.5">
            {g.items.map((item) => {
              const [ipa, word, vi] = item.split("|");
              return (
                <li key={ipa}>
                  <button type="button" aria-label={`Nghe âm ${ipa} trong từ ${plain(word)}, ${vi}`} onClick={() => { setLast(ipa); playLine(plain(word)); }}
                    className={`w-full h-full rounded-2xl border bg-white px-2 py-3 text-center cursor-pointer hover:border-primary ${last === ipa ? "border-primary ring-1 ring-primary" : "border-line"}`}>
                    <span className="ui-serif block text-3xl text-primary">{ipa}</span>
                    <span className="block mt-1 text-lg"><Marked text={word} /></span>
                    <span className="block text-sm text-muted">{vi}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

type Pair = Of<"pairs">["items"][number][number];
function PairWord({ word, other }: { word: Pair; other: Pair }) {
  const [heard, setHeard] = useState("");
  const { state, error, toggle } = useRecorder(setHeard, { seconds: 4 });
  const said = heard.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const is = (w: Pair) => [w.en, ...(w.also ?? [])].some((x) => said.includes(x));
  return (
    <div className="p-4 min-w-0">
      <p lang="en" className="ui-serif text-3xl">{word.en}</p>
      <p className="text-muted">{word.ipa}, {word.vi}</p>
      <div className="mt-3 flex flex-wrap gap-2"><PlayButton text={word.en} /><MicButton state={state} onClick={toggle} label="Đọc" /></div>
      <p aria-live="polite" className="mt-2 text-[15px]">
        {error ? <span className="text-amber-800">{error}</span>
          : !heard ? null
            : is(word) ? <b className="text-emerald-700">Máy nghe ra “{word.en}”.</b>
              : is(other) ? <span className="text-red-700">Máy nghe thành <b>“{other.en}”</b>. Nghe lại hai từ rồi thử lần nữa.</span>
                : <span className="text-amber-800">Máy nghe thành “{heard}”. Đọc rõ và chậm hơn nhé.</span>}
      </p>
    </div>
  );
}

/** Nghe mẫu rồi đọc, so đúng từng chữ. onHeard: bài có chấm lưu lại chữ máy nghe ra. */
function ReadLine({ line, onHeard }: { line: { en: string; vi: string }; onHeard?: (heard: string) => void }) {
  const text = plain(line.en);
  const [r, setR] = useState<{ heard: string; n: number } | null>(null);
  const { state, error, toggle } = useRecorder((heard) => { setR((x) => ({ heard, n: (x?.n ?? 0) + 1 })); onHeard?.(heard); }, { seconds: 15 });
  return (
    <div className="rounded-2xl bg-white p-5 max-w-[46em]">
      <p className="text-xl leading-relaxed"><Marked text={line.en} /></p>
      <p className="text-muted">{line.vi}</p>
      <div className="mt-3 flex flex-wrap gap-2"><PlayButton text={text} /><PlayButton text={text} slow /><MicButton state={state} onClick={toggle} label={r ? "Đọc lại" : "Ghi âm"} /></div>
      <div aria-live="polite">
        {error && <p className="mt-2 text-amber-800">{error}</p>}
        {r && !error && (onHeard ? <p className="mt-2 text-muted">Đã ghi lại. Nộp bài để xem điểm, hoặc đọc lại nếu chưa ưng.</p>
          : <CourseContext.Provider value={COURSES.work}><PronunciationResult key={r.n} target={text} heard={r.heard} strict /></CourseContext.Provider>)}
      </div>
    </div>
  );
}

// ───────────── Bài có chấm, lưu trên trình duyệt để bước Chữa bài đọc lại ─────────────
type Saved = { a: Record<string, number | string>; heard: Record<string, string>; endAt: number | null; submitted: boolean };
const EMPTY: Saved = { a: {}, heard: {}, endAt: null, submitted: false };
function useTest(storeKey: string): [Saved, (s: Saved) => void] {
  const [raw, set] = useStored(storeKey);
  const saved = useMemo<Saved>(() => { try { return { ...EMPTY, ...JSON.parse(raw || "{}") }; } catch { return EMPTY; } }, [raw]);
  return [saved, (s) => set(JSON.stringify(s))];
}
const readRatio = (en: string, heard?: string) => heard ? matchSpoken(plain(en), heard, true).ratio : 0;

const rightCount = (t: Test, s: Saved) => t.qs.filter((q) => isRight(q, s.a[q.id])).length;
const readScore = (t: Test, s: Saved) => t.read ? Math.round((t.read.reduce((n, r) => n + readRatio(r.en, s.heard[r.en]), 0) / t.read.length) * 100) : null;
/** Bài thi: có phần đọc to thì câu hỏi và đọc to mỗi phần một nửa. Đạt từ 70/100. */
const EXAM_PASS = 70;
function examScore(t: Test, s: Saved) {
  const asked = (100 * rightCount(t, s)) / t.qs.length, read = readScore(t, s);
  return Math.round(read === null ? asked : (asked + read) / 2);
}

function TestBlock({ b, storeKey }: { b: Test; storeKey: string }) {
  const [s, save] = useTest(storeKey);
  const [, saveResult] = useTestResults();
  const left = useLeft(s.submitted ? null : s.endAt);
  const total = b.qs.length + (b.read?.length ?? 0);
  const answered = b.qs.filter((q) => (s.a[q.id] ?? "") !== "").length + (b.read?.filter((r) => s.heard[r.en]).length ?? 0);
  if (s.submitted) return (
    <div className="space-y-4">
      <Score test={b} s={s} />
      <p className="text-lg">Bấm Tiếp để xem chữa từng câu.</p>
      <button type="button" onClick={() => save(EMPTY)} className="btn-outline min-h-11 cursor-pointer">Làm lại từ đầu</button>
    </div>
  );
  if (!s.endAt) return <div className="max-w-[42em]"><p className="text-lg">{b.intro}</p><button type="button" onClick={() => save({ ...EMPTY, endAt: Date.now() + b.minutes * 60000 })} className="btn-primary mt-5 min-h-[46px] cursor-pointer">Bắt đầu làm bài</button></div>;

  const pickOption = (q: Question, i: number | string) => save({ ...s, a: { ...s.a, [q.id]: i } });
  const number = (q: Question) => b.qs.indexOf(q) + 1;
  // Câu liền nhau cùng cách trả lời thì chung 1 khung, giữ đúng thứ tự câu
  const runs: { kind: string; qs: Question[] }[] = [];
  for (const q of b.qs) {
    const kind = q.accept ? "fill" : q.options.length > 4 ? "match" : "pick";
    const last = runs[runs.length - 1];
    // Nhóm nối: khác danh sách lựa chọn là sang nhóm mới
    if (last?.kind === kind && (kind !== "match" || String(last.qs[0].options) === String(q.options))) last.qs.push(q); else runs.push({ kind, qs: [q] });
  }
  return (
    <div>
      <div className="sticky top-14 md:top-16 z-10 -mx-5 px-5 py-2 bg-background flex items-center justify-between gap-4 border-b border-line-strong">
        <span role="timer" className={`text-xl font-bold tabular-nums ${left !== null && left <= 60 ? "text-red-700" : "text-primary"}`}>{left === 0 ? "Hết giờ, bạn vẫn nộp được" : clock(left ?? b.minutes * 60)}</span>
        <span>Đã làm {answered}/{total}</span>
      </div>
      <div className={b.passage ? "mt-5 grid xl:grid-cols-[1.15fr_1fr] gap-6 items-start" : "mt-5"}>
        {b.passage && <div className="xl:sticky xl:top-32 xl:max-h-[calc(100dvh-9rem)] xl:overflow-y-auto rounded-2xl" tabIndex={0} role="region" aria-label="Bài đọc"><PassageView p={b.passage} /></div>}
        <div className="space-y-4 min-w-0">
          {b.clip && <div className="max-w-[46em]"><p className="mb-3 text-muted">{b.once ? "Nghe đúng 1 lần, không tạm dừng, như thi thật." : "Nghe tối đa 2 lần."} Đọc hết câu hỏi trước khi bấm nghe.</p><ClipPlayer clip={b.clip} /></div>}
          {b.image && <img src={b.image.src} alt={b.image.alt} width={640} height={560} className="w-full max-w-[40em] h-auto rounded-2xl bg-white" />}
          {runs.map(({ kind, qs }) => {
          if (kind === "match") return (
            <div key={qs[0].id} className="rounded-2xl bg-white p-5">
              <p className="font-bold">Câu {number(qs[0])}–{number(qs[qs.length - 1])}. {b.match ?? "Chọn tiêu đề cho từng đoạn"}</p>
              {qs[0].options[0].length > 1 && <ul lang="en" className="mt-2 leading-relaxed text-muted">{qs[0].options.map((o) => <li key={o}>{o}</li>)}</ul>}
              {qs.map((q) => (
                <label key={q.id} className={`mt-3 grid items-center gap-x-3 gap-y-1.5 ${q.q.length > 12 ? "" : "grid-cols-[6.5em_1fr]"}`}><span lang="en"><b>{number(q)}.</b> {q.q}</span>
                  <select lang="en" value={s.a[q.id] ?? ""} onChange={(e) => pickOption(q, Number(e.target.value))} className="ui-input min-h-11 w-full min-w-0">
                    <option value="" disabled>Chọn</option>{q.options.map((o, i) => <option key={o} value={i}>{o}</option>)}
                  </select>
                </label>
              ))}
            </div>
          );
          if (kind === "fill") return (
            <div key={qs[0].id} className="rounded-2xl bg-white p-5 max-w-[46em]">
              <p className="font-bold">Câu {number(qs[0])}–{number(qs[qs.length - 1])}. Điền vào chỗ trống</p>
              <ul lang="en" className="mt-2 divide-y divide-line">
                {qs.map((q) => {
                  const [before, after] = q.q.split("___");
                  return (
                    <li key={q.id} className="py-2.5 text-lg leading-[2.6]"><b>{number(q)}.</b> {before}
                      <input aria-label={`Câu ${number(q)}: ${q.q.replace("___", "chỗ trống")}`} value={s.a[q.id] ?? ""} onChange={(e) => pickOption(q, e.target.value)} maxLength={60} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
                        className="ui-input inline-block align-middle min-h-11 w-44 max-w-full text-base mx-1" />{after}{q.say && <Say q={q} />}</li>
                  );
                })}
              </ul>
            </div>
          );
          return qs.map((q) => (
            <fieldset key={q.id} className="rounded-2xl bg-white p-5 max-w-[46em]">
              <legend className="sr-only">Câu {number(q)}</legend>
              <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-lg"><b>{number(q)}.</b> <span lang={q.say || VI.test(q.q) ? undefined : "en"}>{q.q}</span></p>
                {q.say && <Say q={q} />}</div>
              <div className={`mt-3 flex gap-2.5 ${q.say ? "flex-wrap" : "flex-col"}`}>
                {q.options.map((o, i) => (
                  <label key={o} className={`min-h-11 px-4 py-2 rounded-xl border flex items-center gap-3 cursor-pointer ${s.a[q.id] === i ? "border-primary bg-primary-soft font-bold" : "border-line-strong"}`}>
                    <input type="radio" name={q.id} checked={s.a[q.id] === i} onChange={() => pickOption(q, i)} className="accent-[var(--primary)] w-4 h-4 shrink-0" /><span lang="en">{o}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ));
          })}
          {b.read && <h3 className={`${H3} pt-4`}>Đọc to {b.read.length} câu</h3>}
          {b.read?.map((r) => <ReadLine key={r.en} line={r} onHeard={(heard) => save({ ...s, heard: { ...s.heard, [r.en]: heard } })} />)}
          <button type="button" onClick={() => { stopLine(); save({ ...s, submitted: true }); if (b.exam) { const n = examScore(b, s); saveResult(b.exam, n, n >= EXAM_PASS); } window.scrollTo({ top: 0 }); }} disabled={!answered} className="btn-primary min-h-[46px] cursor-pointer disabled:opacity-50">Nộp bài{answered < total ? ` (còn ${total - answered} câu trống)` : ""}</button>
        </div>
      </div>
    </div>
  );
}

function Score({ test, s }: { test: Test; s: Saved }) {
  const right = rightCount(test, s), read = readScore(test, s), score = examScore(test, s);
  return (
    <div>
    {test.exam && <p className={`mb-5 text-2xl font-bold ${score >= EXAM_PASS ? "text-emerald-700" : "text-amber-800"}`}>{score}/100. {score >= EXAM_PASS ? "Đạt! Bạn đã qua bài thi này." : `Chưa đạt, cần từ ${EXAM_PASS} điểm. Xem chữa bài rồi thi lại nhé.`}</p>}
    <div className="flex flex-wrap gap-x-12 gap-y-3">
      <p><span className="ui-serif block text-6xl text-primary">{right}/{test.qs.length}</span>câu đúng</p>
      {read !== null && <p><span className="ui-serif block text-6xl text-primary">{read}/100</span>điểm đọc to</p>}
    </div>
    </div>
  );
}

function Review({ test, storeKey, stepHref }: { test: Test; storeKey: string; stepHref: string }) {
  const [s] = useTest(storeKey);
  if (!s.submitted) return <p className="text-lg">Bạn chưa nộp bài. <a href={stepHref} className="font-bold text-primary underline underline-offset-4">Làm bài trước</a> rồi quay lại đây để xem chữa.</p>;
  return (
    <div className="space-y-8">
      <Score test={test} s={s} />
      <ol className="space-y-4">
        {test.qs.map((q, n) => {
          const p = s.a[q.id], ok = isRight(q, p);
          return (
            <li key={q.id} className="rounded-2xl bg-white p-5 max-w-[50em]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="text-lg"><b className={ok ? "text-emerald-700" : "text-red-700"}>{n + 1}. {ok ? "Đúng" : "Sai"}</b> <span lang={!q.say && VI.test(q.q) ? undefined : "en"}>{q.say ? q.say.text : q.q}</span></p><Say q={q} />
              </div>
              {!ok && <p className="mt-1">{q.accept ? "Bạn viết" : "Bạn chọn"}: {(p ?? "") === "" ? "bỏ trống" : <span lang="en">{typeof p === "number" ? q.options[p] : p}</span>}</p>}
              <p>Đáp án: <b lang="en">{answerText(q)}</b></p>
              {q.evidence && <blockquote lang="en" className="mt-2 border-l-4 border-highlight pl-3">{q.evidence}</blockquote>}
              <p className="mt-2 text-muted">{q.why}</p>
            </li>
          );
        })}
      </ol>
      {test.clip && <details className="rounded-2xl bg-white p-5 max-w-[50em]"><summary className="cursor-pointer font-bold text-primary min-h-10 flex items-center">Nghe lại và đọc lời thoại</summary><ClipPlayer clip={test.clip} /><Transcript clip={test.clip} /></details>}
      {test.read && (
        <div>
          <h3 className={H3}>{test.read.length} câu đọc to</h3>
          <p className="mt-2 text-muted max-w-[42em]">Điểm tính theo số từ máy nghe ra đúng. Đây là ước lượng từ máy nhận giọng nói, không phải giám khảo chấm từng âm.</p>
          <CourseContext.Provider value={COURSES.work}>
            <ul className="mt-4 space-y-4">{test.read.map((r) => <li key={r.en} className="rounded-2xl bg-white p-5 max-w-[50em]"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-lg"><Marked text={r.en} /></p><PlayButton text={plain(r.en)} /></div>
              {s.heard[r.en] ? <PronunciationResult target={plain(r.en)} heard={s.heard[r.en]} strict /> : <p className="mt-2 text-muted">Bạn chưa đọc câu này.</p>}</li>)}</ul>
          </CourseContext.Provider>
        </div>
      )}
    </div>
  );
}

function Write({ b, storeKey }: { b: Of<"write">; storeKey: string }) {
  const [text, setText] = useStored(`${storeKey}:write`);
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-[46em]">
      <h3 className={H3}>{b.title}</h3>
      <p className="mt-2 mb-4 text-lg">{b.intro}</p>
      <PassageView p={b.passage} />
      <label className="mt-4 block font-bold">Ý chính theo bạn<textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={500} className="ui-input mt-1.5 w-full font-normal" /></label>
      <button type="button" disabled={!text.trim()} onClick={() => setOpen(true)} className="btn-outline mt-3 min-h-11 cursor-pointer disabled:opacity-50">Xem gợi ý</button>
      <p aria-live="polite" className="mt-3 text-lg">{open && b.sample}</p>
    </div>
  );
}
