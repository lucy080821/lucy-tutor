"use client";
import { useEffect, useRef, useState } from "react";
import type { SpeakingLesson } from "@/lib/speaking/lessons";
import type { Voice } from "@/lib/speaking/voices";
import { MicButton, PlayButton, PracticeLine, SPEAKING_API, playLine, stopLine, useAct, useCourse, useRecorder } from "./kit";

type Msg = { role: "user" | "assistant"; content: string; vi?: string; better?: string; tip?: string };

/** `slug`: tình huống ở backend/src/data/speakingScenes.json */
export default function AiChat({ slug, chat, voice, showVi }: { slug: string; chat: SpeakingLesson["chat"]; voice: Voice; showVi: boolean }) {
  const { rescue, maxChars, privacy } = useCourse();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [goals, setGoals] = useState<number[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [finished, setFinished] = useState(false);
  const act = useAct();
  const sent = useRef(0);
  const alive = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { alive.current = true; return () => { alive.current = false; stopLine(); }; }, []);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs, busy]);

  const start = () => {
    setMsgs([{ role: "assistant", content: chat.opener, vi: chat.openerVi }]);
    setGoals([]); setFinished(false); setError(""); setText("");
    playLine(chat.opener, voice);
  };

  const send = async (raw: string) => {
    const content = raw.trim().slice(0, maxChars);
    if (!content || busy || finished) return;
    stopLine();
    act(++sent.current); // tính cả lượt lỗi: AI hỏng thì vẫn học tiếp được
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next); setText(""); setError(""); setBusy(true);
    try {
      const res = await fetch(`${SPEAKING_API}/chat`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const d = await res.json().catch(() => ({}));
      if (!alive.current) return;
      if (!res.ok) throw new Error(d.error);
      next[next.length - 1] = { role: "user", content, better: d.better, tip: d.tip };
      setMsgs([...next, { role: "assistant", content: d.reply, vi: d.replyVi }]);
      setGoals((g) => [...new Set([...g, ...d.goalsDone])]);
      setFinished(d.finished);
      playLine(d.reply, voice, { recorded: false });
    } catch (e) {
      if (!alive.current) return;
      // Trả câu về ô chữ để gửi lại, không mất chữ
      setMsgs(msgs); setText(content);
      setError((e instanceof Error && e.message && !/fetch/i.test(e.message) && e.message) || "Chưa kết nối được với AI. Thử lại nhé!");
    } finally {
      if (alive.current) setBusy(false);
    }
  };
  const mic = useRecorder(send);
  const fixes = [...new Set(msgs.map((m) => m.better).filter((b): b is string => !!b))].slice(-3);

  return (
    <div>
      <p className="text-muted">Nói chuyện với <b className="text-foreground">{chat.role}</b>. Nói một câu, nghe đáp lại, rồi nói tiếp. Câu ngắn cũng được, sai cũng không sao.</p>
      <ul className="mt-4 grid sm:grid-cols-3 gap-2">
        {chat.goals.map((g, i) => (
          <li key={g} className={`rounded-xl border px-3 py-2 text-sm ${goals.includes(i) ? "bg-emerald-50 border-emerald-200 text-emerald-800 font-bold" : "border-line text-muted"}`}>
            <span aria-hidden="true">{goals.includes(i) ? "✓ " : `${i + 1}. `}</span>{g}{goals.includes(i) && <span className="sr-only"> (đã xong)</span>}
          </li>
        ))}
      </ul>

      {!msgs.length ? (
        <button type="button" onClick={start} className="btn-primary mt-5 px-7 py-3 cursor-pointer">Bắt đầu nói chuyện</button>
      ) : (
        <>
          <div ref={box} className="mt-4 max-h-[46vh] overflow-y-auto space-y-3 rounded-2xl bg-background p-3 sm:p-4" aria-live="polite">
            {msgs.map((m, i) => m.role === "assistant" ? (
              <div key={i} className="max-w-[90%] rounded-2xl bg-white border border-line px-4 py-3">
                <p className="text-lg font-bold text-foreground">{m.content}</p>
                {showVi && m.vi && <p className="text-sm text-muted">{m.vi}</p>}
                <div className="mt-2"><PlayButton text={m.content} voice={voice} recorded={i === 0} label="Nghe lại" /></div>
              </div>
            ) : (
              <div key={i} className="ml-auto w-fit max-w-[90%]">
                <p className="rounded-2xl bg-primary text-white px-4 py-3 text-lg">{m.content}</p>
                {m.better && (
                  <div className="mt-1 rounded-xl bg-amber-50 text-amber-900 px-3 py-2 text-sm">
                    <p>Nói tự nhiên hơn: <b>{m.better}</b></p>
                    {m.tip && <p className="mt-0.5">{m.tip}</p>}
                  </div>
                )}
              </div>
            ))}
            {busy && <p className="text-sm text-muted">Đang trả lời...</p>}
          </div>

          {finished ? (
            <div className="mt-4 rounded-2xl bg-emerald-50 text-emerald-800 p-4 flex flex-wrap gap-3 items-center justify-between">
              <p className="font-bold">Đã nói trọn một cuộc hội thoại! Đạt {goals.length}/3 mục tiêu.</p>
              <button type="button" onClick={start} className="btn-primary px-5 py-2 min-h-10 cursor-pointer">Nói lại lần nữa</button>
              {fixes.length > 0 && (
                <div className="basis-full text-foreground">
                  <p className="font-bold">Đọc lại câu đã sửa để AI chấm phát âm</p>
                  <ul className="mt-2 space-y-3">
                    {fixes.map((f) => <li key={f} className="rounded-xl bg-white p-4"><p className="text-lg font-bold text-primary mb-3">{f}</p><PracticeLine text={f} recorded={false} /></li>)}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <>
              <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="mt-3 flex flex-wrap gap-2">
                <MicButton state={mic.state} onClick={mic.toggle} label="Bấm để nói" />
                <input value={text} onChange={(e) => setText(e.target.value)} maxLength={maxChars} aria-label="Gõ câu tiếng Anh" placeholder="Hoặc gõ câu tiếng Anh ở đây" className="ui-input flex-1 min-w-[180px]" />
                <button type="submit" disabled={busy || !text.trim()} className="btn-outline px-5 py-2 min-h-10 cursor-pointer disabled:opacity-50">Gửi</button>
              </form>
              {(error || mic.error) && <p role="alert" className="mt-2 text-sm text-amber-800">{error || mic.error}</p>}
              <p className="mt-4 text-sm font-bold text-foreground">Bí quá? Bấm một câu cứu nguy để gửi luôn:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {rescue.map((r) => (
                  <button key={r.en} type="button" disabled={busy} onClick={() => send(r.en)} title={r.vi} className="ui-chip min-h-10 text-left cursor-pointer disabled:opacity-50">{r.en}</button>
                ))}
              </div>
            </>
          )}
        </>
      )}
      <p className="mt-4 text-xs text-muted">Ghi âm chỉ dùng để nghe ra chữ, không lưu lại. {privacy}</p>
    </div>
  );
}
