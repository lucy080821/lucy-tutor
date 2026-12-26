"use client";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { CourseContext, MicButton, onButton, PlayButton, playLine, PronunciationResult, stopLine, useAct, useRecorder, useStored, useTestResults } from "@/components/speaking/kit";
import AiChat from "@/components/speaking/AiChat";
import { COURSES } from "@/lib/speaking/courses";
import { matchSpoken } from "@/lib/textGrading";
import { answerText, clipSrc, isRight, needOf, plain, type Block, type Clip, type CourseLesson, type Line, type Mouth, type Passage, type Question, type Test } from "@/lib/courseLessons/types";
import PassageText from "@/components/highlight/PassageText";
import AddWordButton from "@/components/highlight/AddWordButton";
import { MatchBank, MatchGroup, MatchSlot } from "@/components/ielts/exam/MatchDrop";
import AnswerCard from "./AnswerCard";
import ScoreCard from "./ScoreCard";
import SpeakBlock, { SpeakReview } from "./SpeakBlock";
import { FigureView } from "./Figures";
import WordCards from "./WordCards";
import { Compose, Essay, EssayReview, Model } from "./WritingSpeakingBlocks";

type Of<T extends Block["t"]> = Extract<Block, { t: T }>;
const H3 = "ui-serif text-xl";
const RIGHT = "border-emerald-600 bg-emerald-50 text-emerald-800";
/** Câu hỏi viết bằng tiếng Việt thì không gắn lang="en" cho trình đọc màn hình */
const VI = /[À-ỹ]/;
const WRONG = "border-red-400 bg-red-50 text-red-800";

export default function BlockView({ block: b, lesson, storeKey }: { block: Block; lesson: CourseLesson; storeKey: string }) {
  switch (b.t) {
    case "text": return <div className="space-y-3 text-lg leading-relaxed">{b.title && <h3 className={H3}>{b.title}</h3>}{b.body.map((p) => <p key={p}><Key text={p} /></p>)}</div>;
    case "rules": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <dl className="mt-3 divide-y divide-line-strong border-y border-line-strong">
          {b.items.map((r) => <div key={r.name} className="py-3 grid sm:grid-cols-[14rem_1fr] gap-x-6 gap-y-1"><dt className="font-bold text-primary">{r.name}</dt><dd><Key text={r.desc} /></dd></div>)}
        </dl>
      </div>
    );
    case "skim": return <Skim b={b} />;
    case "demo": return <Demo b={b} />;
    case "pick": return <Pick b={b} />;
    case "quiz": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        {b.intro && <p className="mt-2 text-muted">{b.intro}</p>}
        {b.passage && <div className="mt-4"><PassageView p={b.passage} /></div>}
        {b.clip && <div className="mt-4"><ClipPlayer clip={b.clip} transcript /></div>}
        <div className="mt-4 space-y-4">{b.qs.map((q) => <QuickQuestion key={q.id} q={q} />)}</div>
      </div>
    );
    case "ipa": return <IpaChart b={b} />;
    case "sounds": return <Sounds b={b} />;
    case "pairs": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <p className="mt-2 text-muted">{b.intro}</p>
        <ul className="mt-4 grid xl:grid-cols-2 gap-4">{b.items.map((pair) => <li key={pair[0].en} className="rounded-2xl bg-white grid grid-cols-2 divide-x divide-line">{pair.map((w, i) => <PairWord key={w.en} word={w} other={pair[1 - i]} />)}</li>)}</ul>
      </div>
    );
    case "lines": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <p className="mt-2 text-muted">{b.intro}</p>
        <ul className="mt-4 space-y-4">{b.items.map((l) => <li key={l.en}><ReadLine line={l} /></li>)}</ul>
      </div>
    );
    case "chat": return <CourseContext.Provider value={COURSES.work}><AiChat slug={lesson.slug} chat={b.chat} voice={b.voice} showVi /></CourseContext.Provider>;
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
    case "cards": return <WordCards mode={b.mode} words={b.words} />;
    case "words": return (
      <div>
        <h3 className={H3}>{b.title}</h3>
        <ul className="mt-3 grid lg:grid-cols-2 gap-x-10">
          {b.items.map((w) => (
            <li key={w.en} className="flex items-center justify-between gap-4 border-b border-line-strong py-3">
              <div><p><b lang="en" className="text-lg">{w.en}</b> <span className="text-muted">{w.ipa}</span></p><p>{w.vi}</p><p lang="en" className="text-muted">{w.ex}</p></div>
              <div className="flex shrink-0 flex-col items-stretch gap-2"><PlayButton text={w.en} recorded={!b.tts} /><AddWordButton w={w} /></div>
            </li>
          ))}
        </ul>
      </div>
    );
    case "write": return <Write b={b} storeKey={storeKey} />;
    case "todo": return <div><h3 className={H3}>{b.title}</h3><ul className="mt-3 list-disc pl-5 space-y-2 text-lg">{b.items.map((i) => <li key={i}>{i}</li>)}</ul></div>;
  }
}

/** **ý cần nhớ** trong phần lý thuyết */
export const Key = ({ text }: { text: string }) => text.split("**").map((p, i) => (i % 2 ? <strong key={i} className="font-bold bg-amber-100 rounded-sm px-0.5 box-decoration-clone">{p}</strong> : p));

/** {ee} gạch liền (âm 1), <i> gạch chấm (âm 2), [j] gạch sóng (âm 3): phân biệt bằng kiểu gạch, không chỉ bằng màu */
function Marked({ text }: { text: string }) {
  return <span lang="en">{text.split(/(\{[^}]*\}|<[^>]*>|\[[^\]]*\])/).map((p, i) =>
    p[0] === "{" ? <span key={i} className="text-primary underline decoration-2 underline-offset-4">{p.slice(1, -1)}</span>
      : p[0] === "<" ? <span key={i} className="text-orange-800 underline decoration-dotted decoration-2 underline-offset-4">{p.slice(1, -1)}</span>
        : p[0] === "[" ? <span key={i} className="text-emerald-800 underline decoration-wavy decoration-2 underline-offset-4">{p.slice(1, -1)}</span> : p)}</span>;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const passageHtml = (p: Passage) => p.paras.map((x) => `<p class="mt-3">${x.label ? `<b class="text-primary">${x.label}</b>&nbsp; ` : ""}${esc(x.text)}</p>`).join("");
function PassageView({ p }: { p: Passage }) {
  return (
    <article lang="en" className="rounded-2xl bg-white p-5 md:p-7">
      <h4 className="ui-serif text-xl">{p.title}</h4>
      <PassageText id={p.title} html={passageHtml(p)} className="text-lg leading-[1.75]" />
    </article>
  );
}

function Transcript({ clip }: { clip: Clip }) {
  return <div lang="en" className="mt-3 space-y-2 leading-relaxed">{clip.turns.map((t, i) => <p key={i}>{t.who && <b className="text-primary">{t.who}: </b>}{t.text}</p>)}</div>;
}
export function ClipPlayer({ clip, transcript }: { clip: Clip; transcript?: boolean }) {
  const [error, setError] = useState(false);
  return (
    <div className="rounded-2xl bg-white p-4">
      <audio controls preload="metadata" src={clipSrc(clip)} onPlay={stopLine} onError={() => setError(true)} aria-label="Bài nghe" className="w-full" />
      {error && <p role="alert" className="mt-2 text-amber-800">Chưa tải được bài nghe. Kiểm tra mạng rồi tải lại trang.</p>}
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
    <div>
      <PassageView p={b.passage} />
      <div className="mt-4 flex items-center gap-5"><span role="timer" className="text-2xl font-bold tabular-nums text-primary">{clock(left ?? b.seconds)}</span><button type="button" onClick={() => setClosed(true)} className="btn-outline cursor-pointer min-h-11">Tôi đọc xong rồi</button></div>
    </div>
  );
  return <div className="space-y-4"><p>Bài đọc đã được che lại.</p>{b.qs.map((q) => <QuickQuestion key={q.id} q={q} after={<PassageView p={b.passage} />} />)}</div>;
}

function Demo({ b }: { b: Of<"demo"> }) {
  const [on, setOn] = useState(false);
  return (
    <div>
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
  const act = useAct();
  return (
    <div>
      <h3 className={H3}>{b.title}</h3>
      <div className="mt-4 space-y-5">
        {b.items.map((it, n) => {
          const p = picked[it.id], ok = p === it.answer;
          return (
            <div key={it.id} role="group" aria-label={`Đoạn ${n + 1}`} className="rounded-2xl bg-white p-4 md:p-6">
              {it.sentences.map((s, i) => (
                <button key={s} type="button" lang="en" disabled={ok} aria-pressed={p === i} onClick={() => { setPicked({ ...picked, [it.id]: i }); act(it.id); }}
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
  const [p, choose] = useState<number | string | null>(null);
  const act = useAct();
  const setP = (v: number | string) => { choose(v); act(q.id); };
  const [text, setText] = useState("");
  const ok = p !== null && isRight(q, p);
  const word = q.say && q.q.toLowerCase() === q.say.text; // "nhìn chữ đoán âm": chỉ cho nghe sau khi chọn
  return (
    <div className="rounded-2xl bg-white p-5">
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

/** Mỗi khẩu hình 1 ảnh. Cách đặt miệng đã có chữ mô tả bên dưới nên không cần alt */
const MouthPicture = ({ kind, small }: { kind: Mouth; small?: boolean }) => <img src={`/images/mouths/${kind}.webp`} alt="" width={340} height={190} loading="lazy" className={`${small ? "w-28" : "w-44"} h-auto shrink-0 rounded-xl`} />;

function Sounds({ b }: { b: Of<"sounds"> }) {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {b.items.map((s) => (
        <div key={s.ipa} className="rounded-2xl bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><h3><span className="ui-serif text-5xl text-primary whitespace-nowrap!">{s.ipa}</span><span className="block mt-1 font-bold">{s.name}</span></h3><div className="flex items-center gap-1"><MouthPicture kind={s.mouth} small={!!s.to} />{s.to && <><span aria-hidden="true" className="text-2xl text-primary">→</span><MouthPicture kind={s.to} small /></>}</div></div>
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
      <p className="mt-2 text-muted">{b.intro}</p>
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
  const act = useAct();
  const { state, error, toggle } = useRecorder(setHeard, { seconds: 4 });
  const said = heard.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const is = (w: Pair) => [w.en, ...(w.also ?? [])].some((x) => said.includes(x));
  return (
    <div className="p-4 min-w-0">
      <p lang="en" className="ui-serif text-3xl">{word.en}</p>
      <p className="text-muted">{word.ipa}, {word.vi}</p>
      <div onClick={onButton(() => act(word.en))} className="mt-3 flex flex-wrap gap-2"><PlayButton text={word.en} /><MicButton state={state} onClick={toggle} label="Đọc" /></div>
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
function ReadLine({ line, onHeard }: { line: Line; onHeard?: (heard: string) => void }) {
  const text = plain(line.en);
  const act = useAct();
  const [r, setR] = useState<{ heard: string; n: number } | null>(null);
  const { state, error, toggle } = useRecorder((heard) => { setR((x) => ({ heard, n: (x?.n ?? 0) + 1 })); onHeard?.(heard); }, { seconds: 15 });
  return (
    <div className="rounded-2xl bg-white p-5">
      <p className="text-xl leading-relaxed"><Marked text={line.en} /></p>
      <p className="text-muted">{line.vi}</p>
      <div onClick={onButton(() => { if (!onHeard) act(line.en); })} className="mt-3 flex flex-wrap gap-2"><PlayButton text={text} voice={line.voice} /><PlayButton text={text} voice={line.voice} slow /><MicButton state={state} onClick={toggle} label={r ? "Đọc lại" : "Ghi âm"} /></div>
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
  const act = useAct();
  useEffect(() => { if (s.submitted) act("nop"); }, [s.submitted, act]);
  const total = b.qs.length + (b.read?.length ?? 0);
  const answered = b.qs.filter((q) => (s.a[q.id] ?? "") !== "").length + (b.read?.filter((r) => s.heard[r.en]).length ?? 0);
  const need = needOf(total);
  if (s.submitted) return (
    <div className="space-y-6">
      <Results test={b} s={s} />
      <button type="button" onClick={() => { save(EMPTY); window.scrollTo({ top: 0 }); }} className="btn-outline min-h-11 cursor-pointer">Làm lại từ đầu</button>
    </div>
  );
  if (!s.endAt) return <div><p className="text-lg">{b.intro}</p><button type="button" onClick={() => save({ ...EMPTY, endAt: Date.now() + b.minutes * 60000 })} className="btn-primary mt-5 min-h-[46px] cursor-pointer">Bắt đầu làm bài</button></div>;

  const pickOption = (q: Question, i: number | string) => save({ ...s, a: { ...s.a, [q.id]: i } });
  const number = (q: Question) => b.qs.indexOf(q) + 1;
  // Câu liền nhau cùng cách trả lời thì chung 1 khung, giữ đúng thứ tự câu
  const runs: { kind: string; qs: Question[] }[] = [];
  for (const q of b.qs) {
    const kind = q.accept ? "fill" : q.options.length > 4 ? "match" : "pick";
    if (runs[runs.length - 1]?.kind === kind) runs[runs.length - 1].qs.push(q); else runs.push({ kind, qs: [q] });
  }
  return (
    <div>
      <div className="sticky top-14 md:top-16 z-10 -mx-5 px-5 py-2 bg-background flex items-center justify-between gap-4 border-b border-line-strong">
        <span role="timer" className={`text-xl font-bold tabular-nums ${left !== null && left <= 60 ? "text-red-700" : "text-primary"}`}>{left === 0 ? "Hết giờ, bạn vẫn nộp được" : clock(left ?? b.minutes * 60)}</span>
        <span>Đã làm {answered}/{total}</span>
      </div>
      <div className={b.passage ? "learn-wide mt-5 grid xl:grid-cols-[1.15fr_1fr] gap-6 items-start" : "mt-5"}>
        {b.passage && <div className="xl:sticky xl:top-32 xl:max-h-[calc(100dvh-9rem)] xl:overflow-y-auto rounded-2xl" tabIndex={0} role="region" aria-label="Bài đọc"><PassageView p={b.passage} /></div>}
        <div className="space-y-4 min-w-0">
          {b.clip && <div><p className="mb-3 text-muted">{b.once ? "Nghe đúng 1 lần, không tạm dừng, như thi thật." : "Nghe tối đa 2 lần."} Đọc hết câu hỏi trước khi bấm nghe.</p><ClipPlayer clip={b.clip} /></div>}
          {b.image && <img src={b.image.src} alt={b.image.alt} width={640} height={560} className="w-full h-auto rounded-2xl bg-white" />}
          {runs.map(({ kind, qs }) => {
          if (kind === "match") return (
            <div key={qs[0].id} className="rounded-2xl bg-white p-5">
              <p className="font-bold">Câu {number(qs[0])}–{number(qs[qs.length - 1])}. {b.match ?? "Chọn tiêu đề cho từng đoạn"}</p>
              {qs[0].options[0].length > 1 ? (
                <MatchGroup options={qs[0].options} once={qs[0].options.length > qs.length} values={Object.fromEntries(qs.map((q) => [q.id, s.a[q.id] as number | undefined]))} onChange={(patch) => save({ ...s, a: { ...s.a, ...patch } as Saved["a"] })}>
                  <div className="mt-2"><MatchBank /></div>
                  <ul className="mt-4 space-y-3">
                    {qs.map((q) => (
                      <li key={q.id} className={`grid items-start gap-x-3 gap-y-1.5 ${q.q.length > 12 ? "" : "grid-cols-[6.5em_1fr]"}`}><span lang="en" className={q.q.length > 12 ? "" : "pt-2"}><b>{number(q)}.</b> {q.q}</span><MatchSlot id={q.id} label={`Câu ${number(q)}`} /></li>
                    ))}
                  </ul>
                </MatchGroup>
              ) : (
                <ul className="mt-3 space-y-3">
                  {qs.map((q) => (
                    <li key={q.id} role="group" aria-label={`Câu ${number(q)}: ${q.q}`}><span lang="en"><b>{number(q)}.</b> {q.q}</span>
                      <span className="mt-1.5 flex flex-wrap gap-1.5">{q.options.map((o, i) => <button key={o} type="button" aria-pressed={s.a[q.id] === i} onClick={() => pickOption(q, i)} className={`w-11 h-10 rounded-lg border-2 font-bold cursor-pointer ${s.a[q.id] === i ? "border-primary bg-primary text-white" : "border-line-strong hover:border-primary"}`}>{o}</button>)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
          if (kind === "fill") return (
            <div key={qs[0].id} className="rounded-2xl bg-white p-5">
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
            <fieldset key={q.id} className="rounded-2xl bg-white p-5">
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
          <button type="button" onClick={() => { stopLine(); save({ ...s, submitted: true }); if (b.exam) { const n = examScore(b, s); saveResult(b.exam, n, n >= EXAM_PASS); } window.scrollTo({ top: 0 }); }} disabled={answered < need} className="btn-primary min-h-[46px] cursor-pointer disabled:opacity-50">Nộp bài{answered < need ? ` (làm ít nhất ${need} câu, đã làm ${answered})` : answered < total ? ` (còn ${total - answered} câu trống)` : ""}</button>
        </div>
      </div>
    </div>
  );
}

/** Bước Chữa bài: chỉ nhắc lại câu sai, cả bài đã hiện ngay sau khi nộp */
function Review({ test, storeKey, stepHref }: { test: Test; storeKey: string; stepHref: string }) {
  const [s] = useTest(storeKey);
  if (!s.submitted) return <p className="text-lg">Bạn chưa nộp bài. <a href={stepHref} className="font-bold text-primary underline underline-offset-4">Làm bài trước</a> rồi quay lại đây để xem chữa.</p>;
  return <Results test={test} s={s} wrongOnly />;
}

const MARK = "min-w-12 h-10 px-2 inline-flex items-center justify-center gap-1 rounded-lg border font-bold";
function Results({ test, s, wrongOnly }: { test: Test; s: Saved; wrongOnly?: boolean }) {
  const all = test.qs.map((q, i) => ({ q, n: i + 1, ok: isRight(q, s.a[q.id]) })), wrong = all.filter((x) => !x.ok);
  const read = readScore(test, s), score = examScore(test, s);
  const source = test.passage || test.clip || test.image;
  const shown = wrongOnly ? wrong : all;
  return (
    <div className="space-y-8">
      <ScoreCard right={all.length - wrong.length} total={all.length} extra={read === null ? undefined : { value: read / 100, text: `${read}/100`, label: "điểm đọc to" }}
        title={test.exam && `${score}/100. ${score >= EXAM_PASS ? "Đạt! Bạn đã qua bài thi này." : "Chưa đạt lần này."}`}
        note={test.exam && score < EXAM_PASS ? `Cần từ ${EXAM_PASS} điểm. Xem chữa bài rồi thi lại nhé.` : !wrong.length ? (wrongOnly ? "Không có câu nào phải chữa. Bạn sang bước tiếp theo nhé." : "Bạn đọc lại lời giải thích bên dưới để chắc chắn mình hiểu vì sao đúng.")
          : wrongOnly ? "Dưới đây chỉ còn các câu bạn làm sai. Tự nói lại lý do trước khi đọc lời giải thích." : "Bấm vào ô đỏ để tới thẳng câu cần xem lại."}>
        <ol aria-label="Kết quả từng câu" className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
          {all.map((x) => (
            <li key={x.n}>{x.ok
              ? <span className={`${MARK} border-emerald-600 bg-surface text-emerald-700`}>{x.n}<span aria-hidden="true">✓</span><span className="sr-only"> đúng</span></span>
              : <button type="button" aria-label={`Câu ${x.n} sai, tới xem lại`} onClick={() => document.getElementById(`cau-${x.n}`)?.scrollIntoView({ behavior: "smooth" })} className={`${MARK} border-red-400 bg-red-50 text-red-800 cursor-pointer`}>{x.n}<span aria-hidden="true">✗</span></button>}</li>
          ))}
        </ol>
      </ScoreCard>
      {shown.length > 0 && <div className={source ? "learn-wide grid xl:grid-cols-[1fr_1.15fr] gap-6 items-start" : ""}>
        {source && <div className="order-last xl:order-first xl:sticky xl:top-20 xl:max-h-[calc(100dvh-10rem)] xl:overflow-y-auto space-y-4 rounded-2xl" tabIndex={0} role="region" aria-label={test.passage ? "Bài đọc" : "Bài nghe và lời thoại"}>
          {test.passage && <PassageView p={test.passage} />}
          {test.image && <img src={test.image.src} alt={test.image.alt} width={640} height={560} className="w-full h-auto rounded-2xl bg-white" />}
          {test.clip && <><ClipPlayer clip={test.clip} /><div className="rounded-2xl bg-white p-5"><p className="font-bold">Lời thoại</p><Transcript clip={test.clip} /></div></>}
        </div>}
        <ol className="space-y-4 min-w-0">{shown.map(({ q, n }) => <AnswerCard key={q.id} q={q} n={n} answer={s.a[q.id]} owner={q.options.length > 4 ? test.qs.findIndex((x) => x.options.length === q.options.length && x.answer === s.a[q.id]) + 1 : undefined} listen={q.say && <Say q={q} />} />)}</ol>
      </div>}
      {test.read && (
        <div>
          <h3 className={H3}>{test.read.length} câu đọc to</h3>
          <p className="mt-2 text-muted">Điểm tính theo số từ máy nghe ra đúng. Đây là ước lượng từ máy nhận giọng nói, không phải giám khảo chấm từng âm.</p>
          <CourseContext.Provider value={COURSES.work}>
            <ul className="mt-4 space-y-4">{test.read.map((r) => <li key={r.en} className="rounded-2xl bg-white p-5"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-lg"><Marked text={r.en} /></p><PlayButton text={plain(r.en)} voice={r.voice} /></div>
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
  const act = useAct();
  return (
    <div>
      <h3 className={H3}>{b.title}</h3>
      <p className="mt-2 mb-4 text-lg">{b.intro}</p>
      <PassageView p={b.passage} />
      <label className="mt-4 block font-bold">Ý chính theo bạn<textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={500} className="ui-input mt-1.5 w-full font-normal" /></label>
      <button type="button" disabled={!text.trim()} onClick={() => { setOpen(true); act("viet"); }} className="btn-outline mt-3 min-h-11 cursor-pointer disabled:opacity-50">Xem gợi ý</button>
      <p aria-live="polite" className="mt-3 text-lg">{open && b.sample}</p>
    </div>
  );
}
