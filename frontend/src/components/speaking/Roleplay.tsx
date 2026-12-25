"use client";
import { useEffect, useRef, useState } from "react";
import type { SpeakingLesson } from "@/lib/speaking/lessons";
import { MicButton, PlayButton, playLine, stopLine, useRecorder } from "./kit";
import { matchSpoken } from "@/lib/textGrading";

type Role = "A" | "B";

/** Đóng vai: máy đọc vai kia, tới lượt em thì dừng lại chờ em nói. */
export default function Roleplay({ dialogue, showVi }: { dialogue: SpeakingLesson["dialogue"]; showVi: boolean }) {
  const { lines, a, b, scene } = dialogue;
  const [role, setRole] = useState<Role>("A");
  const [hideMine, setHideMine] = useState(false);
  const [mode, setMode] = useState<"idle" | "listen" | "play" | "done">("idle");
  const [at, setAt] = useState(-1);
  const [scores, setScores] = useState<Record<number, number>>({});
  const run = useRef(0); // đổi số = huỷ lượt đang chạy
  useEffect(() => () => { run.current++; stopLine(); }, []);

  const stop = () => { run.current++; stopLine(); setMode("idle"); setAt(-1); };

  /** Đọc từ câu `from`; ở chế độ đóng vai thì dừng khi tới câu của em. */
  const go = async (from: number, m: "listen" | "play", mine: Role) => {
    const my = ++run.current;
    stopLine();
    setMode(m);
    for (let i = from; i < lines.length; i++) {
      setAt(i);
      if (m === "play" && lines[i].s === mine) return;
      await playLine(lines[i].en, lines[i].s === "A" ? "a" : "b");
      if (my !== run.current) return;
      await new Promise((r) => setTimeout(r, 350));
      if (my !== run.current) return;
    }
    setAt(-1);
    setMode(m === "play" ? "done" : "idle");
  };
  const next = () => go(at + 1, "play", role);
  const start = (r: Role) => { setRole(r); setScores({}); go(0, "play", r); };

  const { state, error, toggle } = useRecorder((heard) => {
    if (at < 0) return;
    const { ratio } = matchSpoken(lines[at].en, heard);
    setScores((s) => ({ ...s, [at]: ratio }));
    if (ratio >= 0.6) next();
  });
  const myTurn = mode === "play" && at >= 0 && lines[at].s === role;
  const tried = myTurn && scores[at] !== undefined;

  return (
    <div>
      <p className="text-muted">{scene}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-foreground">Em đóng vai:</span>
        {(["A", "B"] as const).map((r) => (
          <button key={r} type="button" onClick={() => { stop(); setRole(r); setScores({}); }} aria-pressed={role === r}
            className={`ui-chip min-h-10 cursor-pointer ${role === r ? "ui-chip-active" : ""}`}>{r === "A" ? a : b}</button>
        ))}
        <label className="flex items-center gap-2 text-sm min-h-10 ml-1 cursor-pointer">
          <input type="checkbox" checked={hideMine} onChange={(e) => setHideMine(e.target.checked)} className="w-4 h-4 accent-[#1E3A8A]" />
          Ẩn câu của em (tự nhớ)
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {mode === "listen" || mode === "play"
          ? <button type="button" onClick={stop} className="btn-outline px-5 py-2 min-h-10 cursor-pointer">Dừng lại</button>
          : <>
            <button type="button" onClick={() => go(0, "listen", role)} className="btn-outline px-5 py-2 min-h-10 cursor-pointer">Nghe cả bài</button>
            <button type="button" onClick={() => start(role)} className="btn-primary px-5 py-2 min-h-10 cursor-pointer">Bắt đầu đóng vai</button>
          </>}
      </div>

      {mode === "done" && (
        <div className="mt-4 rounded-2xl bg-emerald-50 text-emerald-800 p-4 flex flex-wrap items-center gap-3 justify-between">
          <p className="font-bold">Em đã nói hết vai {role === "A" ? a : b}! Thử đổi vai nhé.</p>
          <button type="button" onClick={() => start(role === "A" ? "B" : "A")} className="btn-primary px-5 py-2 min-h-10 cursor-pointer">Đổi vai</button>
        </div>
      )}

      <ol className="mt-5 space-y-3">
        {lines.map((l, i) => {
          const mine = l.s === role;
          const hidden = hideMine && mine && mode !== "listen" && scores[i] === undefined;
          return (
            <li key={i} className={`flex ${mine ? "justify-end" : ""}`}>
              <div className={`max-w-[92%] sm:max-w-[80%] rounded-2xl px-4 py-3 border transition-colors ${at === i ? "border-primary ring-2 ring-primary/20" : "border-line"} ${mine ? "bg-primary-soft" : "bg-white"}`}>
                <p className="text-xs font-bold text-muted">{l.s === "A" ? a : b}{mine && " (em)"}{scores[i] >= 0.6 && <span className="text-emerald-700"> ✓</span>}</p>
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-lg font-bold text-foreground">{hidden ? "• • • • • •" : l.en}</p>
                    {(showVi || hidden) && <p className="text-sm text-muted">{l.vi}</p>}
                  </div>
                  {mode === "idle" && <PlayButton text={l.en} voice={l.s === "A" ? "a" : "b"} label="Nghe" />}
                </div>
                {at === i && myTurn && (
                  <div className="mt-3" aria-live="polite">
                    {tried && scores[i] < 0.6 && <p className="mb-2 text-sm text-amber-800">Máy chưa nghe rõ. Em nói lại, hoặc bấm Câu tiếp theo.</p>}
                    {error && <p className="mb-2 text-sm text-amber-800">{error}</p>}
                    <div className="flex flex-wrap gap-2">
                      <MicButton state={state} onClick={toggle} label="Đến lượt em nói" />
                      <button type="button" onClick={next} disabled={state !== "idle"} className="btn-outline bg-white px-4 py-2 min-h-10 text-sm cursor-pointer disabled:opacity-50">Câu tiếp theo</button>
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
