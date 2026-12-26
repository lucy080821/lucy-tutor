"use client";
import type { ReactNode } from "react";
import { answerText, isRight, type Question } from "@/lib/courseLessons/types";
import { explain } from "@/lib/courseLessons/explain";

const VI = /[À-ỹ]/;
const lang = (s: string) => (VI.test(s) ? undefined : "en");
const NONE = "bỏ trống";

/** Một câu đã nộp: hiện lại bài làm, chỗ đúng, chỗ sai và lời giải thích */
export default function AnswerCard({ q, n, answer: p, listen, owner }: { q: Question; n: number; answer: number | string | undefined; listen?: ReactNode; /** Câu nối: câu thật sự dùng lựa chọn này, 0 là không câu nào */ owner?: number }) {
  const ok = isRight(q, p), blank = p === undefined || p === "", { right, mine: known, notes } = explain(q, p);
  const mine = known ?? (!ok && owner !== undefined ? (owner ? `Lựa chọn này là đáp án của câu ${owner}. So hai câu với nhau để thấy khác ở đâu.` : "Đây là lựa chọn gây nhiễu, không câu nào dùng tới. So nó với câu trích ở trên: bài không nói ý này ở đây.") : undefined);
  const said = blank ? NONE : typeof p === "number" ? q.options[p] : p;
  const [before, after] = q.accept ? q.q.split("___") : [q.q];
  const wrong = <span className={`text-red-700 ${blank ? "italic" : "line-through"}`}>{said}</span>, answer = <b className="text-emerald-700">{answerText(q)}</b>;
  return (
    <li id={`cau-${n}`} className="scroll-mt-24 rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className={`font-bold ${ok ? "text-emerald-700" : "text-red-700"}`}>Câu {n}. {ok ? "✓ Đúng" : blank ? "✗ Bỏ trống" : "✗ Sai"}</p>{listen}
      </div>
      <p className="mt-1 text-lg" lang={q.say ? "en" : lang(q.q)}>
        {q.say ? q.say.text : q.accept && after !== undefined ? <>{before}{!ok && !blank && <>{wrong} </>}{answer}{after}</> : q.q}
      </p>
      {q.accept ? (after === undefined || q.say) && <p className="mt-1">Bạn viết: {ok ? answer : <>{wrong}. Đáp án: {answer}</>}</p>
        : q.options.length > 4 ? <p className="mt-1">{ok ? <>Bạn chọn: {answer}</> : <>Bạn chọn: {wrong}<br />Đáp án: {answer}</>}</p>
          : (
            <ul className="mt-3 space-y-2">
              {q.options.map((o, i) => (
                <li key={o} className={`rounded-xl border px-4 py-2 flex flex-wrap items-baseline justify-between gap-x-4 ${i === q.answer ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold" : i === p ? "border-red-400 bg-red-50 text-red-800" : "border-line text-muted"}`}>
                  <span lang={lang(o)}>{i === q.answer ? "✓ " : i === p ? "✗ " : ""}{o}</span>
                  {(i === p || i === q.answer) && <span className="text-sm font-bold">{i === p ? (ok ? "Bạn chọn, đúng" : "Bạn chọn") : "Đáp án đúng"}</span>}
                </li>
              ))}
            </ul>
          )}
      <div className="mt-4 space-y-3">
        {q.evidence && <div><p className="font-bold">Câu trong bài</p><blockquote lang="en" className="mt-1 border-l-4 border-highlight pl-3">{q.evidence}</blockquote></div>}
        {mine && <div><p className="font-bold text-red-700">Vì sao bạn sai</p><p>{mine}</p></div>}
        <div><p className="font-bold text-emerald-700">Vì sao đáp án này đúng</p><p>{right}</p></div>
        {notes.length > 0 && <div><p className="font-bold">Lưu ý</p><ul className="list-disc pl-5 space-y-1">{notes.map((x) => <li key={x}>{x}</li>)}</ul></div>}
      </div>
    </li>
  );
}
