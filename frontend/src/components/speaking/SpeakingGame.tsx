"use client";
import { useEffect, useState } from "react";
import { castOf, type SpeakingLesson } from "@/lib/speaking/lessons";
import { ProgressBar, starsFromRatio } from "@/components/games/GameKit";
import { shuffle } from "@/lib/games/grade3";
import { PlayButton, playLine } from "./kit";

const SECONDS = 15;
export const PASS_RATIO = 0.7;

type Round =
  | { kind: "listen"; say: string; answer: string; options: string[] }
  | { kind: "reply"; say: string; answer: string; options: string[] }
  | { kind: "order"; say: string; vi: string; answer: string; options: string[] };

function buildRounds(l: SpeakingLesson): Round[] {
  const listen = shuffle(l.vocab).slice(0, 3).map((v): Round => ({
    kind: "listen", say: v.en, answer: v.en,
    options: shuffle([v.en, ...shuffle(l.vocab.filter((x) => x.en !== v.en)).slice(0, 3).map((x) => x.en)]),
  }));
  const reply = shuffle(l.quiz).map((q): Round => ({ kind: "reply", say: q.q, answer: q.options[0], options: shuffle([...q.options]) }));
  const order = shuffle(l.patterns.filter((p) => p.en.split(" ").length >= 4)).slice(0, 2).map((p): Round => {
    const words = p.en.split(" ");
    let mixed = shuffle([...words]);
    if (mixed.join(" ") === p.en) mixed = [...words].reverse();
    return { kind: "order", say: p.en, vi: p.vi, answer: p.en, options: mixed };
  });
  return [...listen, ...reply, ...order];
}

export default function SpeakingGame({ lesson, timed, onDone }: { lesson: SpeakingLesson; timed: boolean; onDone: (ratio: number) => void }) {
  const [rounds, setRounds] = useState<Round[]>([]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null); // null = chưa trả lời; "" = hết giờ
  const [tiles, setTiles] = useState<number[]>([]);
  const [left, setLeft] = useState(SECONDS);
  const { model } = castOf(lesson);
  const r = rounds[i];
  const over = rounds.length > 0 && !r;

  const start = () => {
    const rs = buildRounds(lesson);
    setRounds(rs); setI(0); setScore(0); setPicked(null); setTiles([]); setLeft(SECONDS);
    playLine(rs[0].say, model);
  };
  const answer = (value: string) => {
    if (!r || picked !== null) return;
    setPicked(value);
    if (value === r.answer) setScore((s) => s + 1);
    if (r.kind !== "listen") playLine(r.answer, model, { recorded: r.kind === "order" });
  };
  const next = () => {
    const n = i + 1;
    setI(n); setPicked(null); setTiles([]); setLeft(SECONDS);
    if (rounds[n] && rounds[n].kind !== "order") playLine(rounds[n].say, model);
    if (!rounds[n]) onDone(score / rounds.length);
  };
  // Xếp câu cần nhiều thao tác hơn nên không tính giờ
  const ticking = timed && !!r && picked === null && r.kind !== "order";
  useEffect(() => {
    if (!ticking) return;
    const t = setTimeout(() => { if (left <= 1) setPicked(""); else setLeft(left - 1); }, 1000);
    return () => clearTimeout(t);
  }, [ticking, left]);

  if (!rounds.length) {
    return (
      <div>
        <p className="text-muted">9 câu: nghe rồi chọn {lesson.vocab[0].pic ? "hình" : "nghĩa"}, đáp lại câu hỏi thật nhanh, và xếp lại câu bị xáo trộn. Đúng từ 7 câu là hoàn thành buổi học.</p>
        <button type="button" onClick={start} className="btn-primary mt-5 px-7 py-3 cursor-pointer">Bắt đầu chơi</button>
      </div>
    );
  }
  if (over) {
    const ratio = score / rounds.length;
    return (
      <div className="text-center py-4">
        <p className="text-4xl font-extrabold text-primary">{score}/{rounds.length}</p>
        <p className="mt-2 text-lg font-bold text-foreground">{ratio >= PASS_RATIO ? "Hoàn thành buổi học!" : "Gần được rồi! Xem lại từ vựng và thử lần nữa nhé."}</p>
        {ratio >= PASS_RATIO && <p className="text-muted">Nhận được {starsFromRatio(ratio)}/3 sao.</p>}
        <button type="button" onClick={start} className="btn-outline mt-5 px-6 py-2.5 cursor-pointer">Chơi lại</button>
      </div>
    );
  }
  const pic = (en: string) => lesson.vocab.find((v) => v.en === en);
  const built = tiles.map((t) => r.options[t]).join(" ");
  return (
    <div>
      <ProgressBar value={i / rounds.length} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold text-foreground">
          Câu {i + 1}/{rounds.length}: {r.kind === "listen" ? `Nghe và chọn đúng ${lesson.vocab[0].pic ? "hình" : "nghĩa"}` : r.kind === "reply" ? "Chọn câu đáp lại phù hợp" : "Xếp thành câu đúng"}
        </p>
        {ticking && <span className={`ui-badge tabular-nums ${left <= 5 ? "!bg-amber-50 !text-amber-800" : ""}`}>{left} giây</span>}
      </div>

      {r.kind === "listen" && <div className="mt-4"><PlayButton text={r.say} voice={model} label="Nghe lại" /></div>}
      {r.kind === "reply" && <div className="mt-4 flex flex-wrap items-center gap-3"><p className="text-xl font-extrabold text-primary">{r.say}</p><PlayButton text={r.say} voice={model} /></div>}
      {r.kind === "order" && (
        <div className="mt-4">
          <p className="text-muted">{r.vi}</p>
          <p className="mt-2 min-h-14 rounded-xl border-2 border-dashed border-line-strong px-4 py-3 text-xl font-bold text-primary" aria-live="polite">{built || <span className="font-normal text-base text-muted">Bấm từng từ theo đúng thứ tự</span>}</p>
        </div>
      )}

      {r.kind === "order" ? (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {r.options.map((w, k) => (
              <button key={k} type="button" disabled={tiles.includes(k) || picked !== null} onClick={() => setTiles([...tiles, k])}
                className="btn-outline px-4 py-2 min-h-11 text-lg cursor-pointer disabled:opacity-30">{w}</button>
            ))}
          </div>
          {picked === null && (
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => answer(built)} disabled={tiles.length < r.options.length} className="btn-primary px-6 py-2 min-h-10 cursor-pointer disabled:opacity-50">Kiểm tra</button>
              <button type="button" onClick={() => setTiles(tiles.slice(0, -1))} disabled={!tiles.length} className="btn-ghost px-4 py-2 min-h-10 cursor-pointer disabled:opacity-50">Xoá từ cuối</button>
            </div>
          )}
        </>
      ) : (
        <div className={`mt-4 grid gap-3 ${r.kind === "listen" ? "grid-cols-2 sm:grid-cols-4" : "sm:grid-cols-3"}`}>
          {r.options.map((o) => {
            const tone = picked === null ? "border-line-strong bg-white hover:border-primary" : o === r.answer ? "border-emerald-500 bg-emerald-50" : o === picked ? "border-red-300 bg-red-50" : "border-line bg-white opacity-60";
            return (
              <button key={o} type="button" disabled={picked !== null} onClick={() => answer(o)} aria-label={r.kind === "listen" ? pic(o)?.vi : undefined}
                className={`rounded-2xl border-2 p-4 min-h-14 font-bold text-foreground cursor-pointer transition-colors ${tone}`}>
                {r.kind === "listen" ? <>{pic(o)?.pic ? <span className="block text-5xl">{pic(o)?.pic}</span> : <span className="block">{pic(o)?.vi}</span>}{picked !== null && <span className="block mt-2">{o}</span>}</> : o}
              </button>
            );
          })}
        </div>
      )}

      {picked !== null && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
          <p className={`font-bold ${picked === r.answer ? "text-emerald-700" : "text-red-700"}`}>
            {picked === r.answer ? "Đúng rồi!" : <>{picked === "" ? "Hết giờ." : "Chưa đúng."} Đáp án: {r.answer}</>}
          </p>
          <button type="button" autoFocus onClick={next} className="btn-primary px-6 py-2 min-h-10 cursor-pointer">{i + 1 < rounds.length ? "Câu tiếp" : "Xem kết quả"}</button>
        </div>
      )}
    </div>
  );
}
