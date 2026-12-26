"use client";
import { useEffect, useRef, useState } from "react";
import { TALKS, TALK_PASS } from "@/lib/speaking/talks";
import { MicButton, PlayButton, SPEAKING_API, playLine, stopLine, useRecorder, useStored, useTestResults } from "./kit";

type Msg = { role: "user" | "assistant"; content: string; vi?: string };
type Graded = { score: number; intro: number; conversation: number | null; clarity: number; vocabulary: number; grammar: number; introNote: string; introBetter: string; fixes: { said: string; better: string; why: string }[]; strength: string; focus: string };
type Draft = { intro?: string; tries?: number; msgs?: Msg[]; result?: Graded };

const MAX_TRIES = 2;
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;
const post = async (path: string, body: object) => {
  const res = await fetch(`${SPEAKING_API}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d.error || "AI đang bận. Thử lại nhé!");
  return d;
};
const errorText = (e: unknown) => (e instanceof Error && !/fetch/i.test(e.message) && e.message) || "Mạng đang chập chờn. Bài nói vẫn còn, bấm lại nhé!";

/** Tự nói theo dàn ý. Đề có `chat` là bài thi: nói xong thì trò chuyện dài với AI, rồi chấm điểm. Không có `chat`: bài luyện, chỉ góp ý. */
export default function TalkExam({ id }: { id: string }) {
  const { intro, chat } = TALKS[id];
  const kids = id.startsWith("kids");
  const you = kids ? "Em" : "Bạn";
  // Giữ trên máy: lỡ tải lại trang hay AI bận thì không phải nói lại từ đầu
  const [raw, setRaw] = useStored(`lucy_speaking_test_${id}`);
  let draft: Draft = {};
  try { const p = JSON.parse(raw || "{}"); if (p && typeof p === "object") draft = p; } catch { /* nháp hỏng → làm lại từ đầu */ }
  const save = (d: Draft) => setRaw(JSON.stringify(d));
  const [, saveResult] = useTestResults();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [talking, setTalking] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const msgs = draft.msgs ?? [];
  useEffect(() => stopLine, []);

  const submit = async () => {
    setBusy(true); setError("");
    try {
      const result: Graded = await post("/talk", { talk: id, intro: draft.intro, messages: msgs.map(({ role, content }) => ({ role, content })) });
      if (chat) saveResult(id, result.score, result.score >= TALK_PASS);
      save({ ...draft, result });
      top.current?.scrollIntoView({ block: "start" });
    } catch (e) { setError(errorText(e)); }
    setBusy(false);
  };
  const startChat = () => {
    setTalking(true);
    if (!msgs.length) save({ ...draft, msgs: [{ role: "assistant", content: chat!.opener, vi: chat!.openerVi }] });
    playLine(msgs.length ? msgs[msgs.length - 1].content : chat!.opener, chat!.voice, { recorded: msgs.length < 2 });
    top.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div ref={top} className="scroll-mt-20">
      {draft.result ? <Result {...{ id, result: draft.result, draft }} onRestart={() => { save({}); setTalking(false); setError(""); }} />
        : chat && talking && msgs.length > 0 ? <Chat {...{ id, msgs, busy, error, submit }} intro={draft.intro!} onMsgs={(m) => save({ ...draft, msgs: m })} />
          : (
            <div className="ui-card p-5 sm:p-7 space-y-5">
              {chat && (
                <div className="rounded-2xl bg-primary-soft p-4 text-foreground">
                  <p className="font-bold text-primary">Hai phần, khoảng 15 phút, cần {TALK_PASS}/100 để đạt</p>
                  <p className="mt-1">Phần 1: {you.toLowerCase()} tự nói theo dàn ý. Phần 2: trò chuyện thật, {chat.turns} lượt nói, với {chat.who}. Người này hỏi tiếp từ chính những gì {you.toLowerCase()} vừa kể.</p>
                  {!kids && <p className="mt-1">AI chấm bài này khó hơn bài luyện: trả lời cụt, né câu hỏi khó hoặc không bao giờ hỏi lại đều mất điểm. Trong lúc nói không có gợi ý và không sửa lỗi.</p>}
                </div>
              )}
              <div>
                <h3 className="ui-section-title text-xl">{chat ? "Phần 1: tự nói" : "Tự nói"}</h3>
                <p className="mt-4 text-lg text-foreground">{intro.vi}</p>
                <ul className="mt-2 list-disc pl-5 text-foreground">{intro.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              {intro.sample && <details><summary className="min-h-10 flex items-center font-bold text-primary cursor-pointer">Xem một bài mẫu, rồi nói bằng chuyện của em</summary><p lang="en" className="mt-2 text-foreground">{intro.sample}</p><div className="mt-2"><PlayButton text={intro.sample} recorded={false} label="Nghe bài mẫu" /></div></details>}
              <IntroMic seconds={intro.seconds} min={intro.min} said={draft.intro} left={chat ? MAX_TRIES - (draft.tries ?? 0) : Infinity}
                onText={(text) => { setError(""); save({ ...draft, intro: text, tries: (draft.tries ?? 0) + 1 }); }} />
              {error && <p role="alert" className="text-amber-800 font-bold">{error}</p>}
              {draft.intro && (chat
                ? <button type="button" onClick={startChat} className="btn-primary px-7 py-3 cursor-pointer">{msgs.length ? "Nói chuyện tiếp" : "Sang phần 2: trò chuyện"}</button>
                : <button type="button" onClick={submit} disabled={busy} className="btn-primary px-7 py-3 cursor-pointer disabled:opacity-50">{busy ? "AI đang nghe lại..." : "Nhờ AI góp ý"}</button>)}
              <p className="text-sm text-muted">{kids ? "Đừng nói họ tên đầy đủ, trường học, địa chỉ hay số điện thoại." : "Đừng nói tên khách hàng, số liệu nội bộ hay thông tin riêng tư."} Ghi âm chỉ dùng để nghe ra chữ, không lưu lại. AI đọc bản chữ nên không chấm phát âm ở bài này.</p>
            </div>
          )}
    </div>
  );
}

function IntroMic({ seconds, min, said, left, onText }: { seconds: number; min: number; said?: string; left: number; onText: (t: string) => void }) {
  const { state, error, toggle } = useRecorder(onText, { seconds });
  return (
    <div aria-live="polite">
      <div className="flex flex-wrap items-center gap-3">
        {(left > 0 || state !== "idle") && <MicButton state={state} onClick={toggle} label={!said ? "Bấm để nói" : Number.isFinite(left) ? `Nói lại (còn ${left} lần)` : "Nói lại"} />}
        <span className="text-sm text-muted">Tối đa {seconds} giây, nên nói từ {min} từ</span>
      </div>
      {error && <p className="mt-2 text-sm text-amber-800">{error}</p>}
      {said && state === "idle" && <p className="mt-3 text-foreground">Máy nghe được {words(said)} từ{words(said) < min && <b className="text-amber-800">, hơi ngắn nên sẽ bị trừ điểm</b>}: <span lang="en">{said}</span></p>}
    </div>
  );
}

function Chat({ id, intro, msgs, onMsgs, busy, error, submit }: { id: string; intro: string; msgs: Msg[]; onMsgs: (m: Msg[]) => void; busy: boolean; error: string; submit: () => void }) {
  const chat = TALKS[id].chat!;
  const [waiting, setWaiting] = useState(false);
  const [problem, setProblem] = useState("");
  const [shown, setShown] = useState(-1); // lượt của AI đang mở chữ
  const alive = useRef(true);
  const box = useRef<HTMLOListElement>(null);
  useEffect(() => { alive.current = true; return () => { alive.current = false; stopLine(); }; }, []);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [msgs.length, waiting]);
  const turns = msgs.filter((m) => m.role === "user").length;
  const pending = msgs[msgs.length - 1].role === "user"; // đã nói mà AI chưa đáp (mạng lỗi, tải lại trang)
  const finished = turns >= chat.turns && !pending;

  const ask = async (next: Msg[]) => {
    setWaiting(true); setProblem("");
    try {
      const d = await post("/chat", { talk: id, intro, messages: next.map(({ role, content }) => ({ role, content })) });
      onMsgs([...next, { role: "assistant", content: d.reply, vi: d.replyVi }]);
      if (alive.current) playLine(d.reply, chat.voice, { recorded: false });
    } catch (e) { setProblem(errorText(e)); }
    setWaiting(false);
  };
  const { state, error: micError, toggle } = useRecorder((text) => {
    const next: Msg[] = [...msgs, { role: "user", content: text.slice(0, id.startsWith("kids") ? 300 : 600) }];
    onMsgs(next); ask(next);
  }, { seconds: id.startsWith("kids") ? 20 : 45 });

  return (
    <div className="ui-card p-5 sm:p-7">
      <h3 className="ui-section-title text-xl">Phần 2: trò chuyện</h3>
      <p className="mt-4 text-foreground">Với {chat.who}. Lượt {Math.min(turns + (pending ? 0 : 1), chat.turns)}/{chat.turns}. Nói 2 đến 4 câu mỗi lượt, và nhớ hỏi lại.</p>
      <ol ref={box} aria-live="polite" className="mt-4 max-h-[46vh] overflow-y-auto space-y-3 rounded-2xl bg-background p-3 sm:p-4">
        {msgs.map((m, i) => m.role === "user" ? <li key={i} className="ml-auto w-fit max-w-[90%] rounded-2xl bg-primary text-white px-4 py-3" lang="en">{m.content}</li> : (
          <li key={i} className="max-w-[90%] rounded-2xl bg-white border border-line px-4 py-3">
            {shown === i && <p className="mb-2"><span lang="en" className="font-bold text-foreground">{m.content}</span>{m.vi && <span className="block text-sm text-muted">{m.vi}</span>}</p>}
            <div className="flex flex-wrap gap-2">
              <PlayButton text={m.content} voice={chat.voice} recorded={i === 0} label="Nghe lại" />
              {shown !== i && <button type="button" onClick={() => setShown(i)} className="btn-ghost px-4 py-2 min-h-10 text-sm cursor-pointer">Hiện chữ</button>}
            </div>
          </li>
        ))}
        {waiting && <li className="text-sm text-muted">Đang trả lời...</li>}
      </ol>
      {(problem || micError || error) && <p role="alert" className="mt-3 text-amber-800 font-bold">{problem || micError || error}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {finished ? <p className="basis-full font-bold text-primary">Cuộc trò chuyện đã xong. Nộp bài để AI chấm.</p>
          : pending ? !waiting && (
            <>
              <button type="button" onClick={() => ask(msgs)} className="btn-primary px-6 py-2.5 cursor-pointer">Gửi lại</button>
              <button type="button" onClick={() => { setProblem(""); onMsgs(msgs.slice(0, -1)); }} className="btn-outline bg-white px-5 py-2.5 cursor-pointer">Nói lại câu này</button>
            </>
          ) : <MicButton state={state} onClick={toggle} label="Bấm để nói" />}
        {turns > 0 && !pending && state === "idle" && <button type="button" onClick={submit} disabled={busy} className={`${finished ? "btn-primary" : "btn-ghost"} px-6 py-2.5 cursor-pointer disabled:opacity-50`}>{busy ? "AI đang chấm..." : finished ? "Nộp bài" : "Dừng và nộp sớm (bị trừ điểm)"}</button>}
      </div>
    </div>
  );
}

function Result({ id, result: r, draft, onRestart }: { id: string; result: Graded; draft: Draft; onRestart: () => void }) {
  const { chat } = TALKS[id];
  const pass = r.score >= TALK_PASS;
  const rows: [string, number][] = [["Phần tự nói", r.intro], ...(r.conversation !== null ? [["Hội thoại", r.conversation] as [string, number]] : []), ["Rõ ý, mạch lạc", r.clarity], ["Vốn từ", r.vocabulary], ["Ngữ pháp", r.grammar]];
  return (
    <div className="space-y-6">
      <div className="ui-card p-5 sm:p-7">
        <p className={`text-5xl font-extrabold tabular-nums ${pass ? "text-emerald-700" : "text-amber-700"}`}>{r.score}<span className="text-xl">/100</span></p>
        {chat && <h3 className="mt-2 text-xl font-extrabold text-foreground">{pass ? "Đạt!" : `Chưa đạt, cần từ ${TALK_PASS} điểm. Xem góp ý rồi thi lại nhé.`}</h3>}
        <dl className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-3">
          {rows.map(([name, v]) => (
            <div key={name}>
              <div className="flex justify-between text-sm font-bold"><dt>{name}</dt><dd className="tabular-nums">{Math.round(v * 10)}/100</dd></div>
              <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-line overflow-hidden"><div className="h-full bg-primary" style={{ width: `${v * 10}%` }} /></div>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-foreground"><b className="text-emerald-700">Làm tốt:</b> {r.strength}</p>
        <p className="mt-1 text-foreground"><b className="text-primary">Tập thêm:</b> {r.focus}</p>
        <button type="button" onClick={onRestart} className="btn-outline bg-white mt-5 px-6 py-2.5 cursor-pointer">{chat ? "Thi lại" : "Nói lại từ đầu"}</button>
      </div>
      <div className="ui-card p-5 sm:p-7">
        <h3 className="ui-section-title text-xl">Phần tự nói</h3>
        <p className="mt-4 text-foreground"><b>Bài của bạn:</b> <span lang="en">{draft.intro}</span></p>
        {r.introNote && <p className="mt-2 text-amber-900">{r.introNote}</p>}
        <div className="mt-3 rounded-xl bg-primary-soft p-4">
          <p className="text-sm font-bold text-muted">Cũng ý đó, nói tốt hơn. Nghe rồi nói lại, đừng học thuộc.</p>
          <p className="my-2 text-foreground" lang="en">{r.introBetter}</p>
          <PlayButton text={r.introBetter} voice={chat?.voice} recorded={false} />
        </div>
      </div>
      {r.fixes.length > 0 && (
        <div className="ui-card p-5 sm:p-7">
          <h3 className="ui-section-title text-xl">Câu nên sửa</h3>
          <ul className="mt-4 space-y-4">{r.fixes.map((f) => <li key={f.said} className="rounded-2xl border border-line p-4 text-foreground"><p lang="en" className="text-muted">{f.said}</p><p lang="en" className="font-bold text-primary">{f.better}</p>{f.why && <p className="mt-1">{f.why}</p>}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
