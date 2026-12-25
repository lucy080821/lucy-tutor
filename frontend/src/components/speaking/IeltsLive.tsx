"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ExamItem } from "@/lib/speaking/ielts";
import { LINES, LIVE, followUp } from "@/lib/speaking/ieltsLive";
import type { Card, Group, LiveScript } from "@/lib/speaking/ieltsTests";
import CueCard from "./CueCard";
import { SPEAKING_API, playLine, stopLine, transcribe } from "./kit";
import { Result, type Graded } from "./IeltsExam";

/** 1 câu hỏi đã hỏi, gồm cả phần hỏi thêm. `parts`: từng đoạn trả lời theo thứ tự */
type Part = { audio: Blob; seconds: number; text: string; clarity: number | null; error: string };
type Turn = { item: ExamItem; part: 1 | 2 | 3; follow: string; parts: Part[] };
type Heard = { audio: Blob; seconds: number; spoke: boolean; cut: boolean };
type Stage = "intro" | "live" | "grading" | "failed" | "result";

/** Giới hạn 1 lượt nói. `pause`: im lặng bao lâu thì coi là nói xong */
type Limit = { answer: number; pause: number; silent: number };
const SHORT: Limit = { answer: LIVE.answerMs, pause: LIVE.pauseMs, silent: LIVE.silentMs };
const TALK: Limit = { answer: LIVE.talkMs, pause: LIVE.talkPauseMs, silent: 15_000 };
const DISCUSS: Limit = { answer: LIVE.discussMs, pause: 3_500, silent: 12_000 };
const now = () => Date.now();
const wait = (ms: number) => new Promise<null>((r) => setTimeout(() => r(null), ms));

/** Ghi 1 lượt nói: tự kết thúc khi im lặng, quá giờ, hoặc học viên bấm "Tôi nói xong". */
function listen(stream: MediaStream, meter: AnalyserNode, finish: { current: (() => void) | null }, onLevel: (v: number) => void, max: Limit): Promise<Heard> {
  return new Promise((resolve) => {
    const rec = new MediaRecorder(stream, { audioBitsPerSecond: 32000 });
    const chunks: Blob[] = [];
    const from = performance.now();
    const buf = new Float32Array(meter.fftSize);
    let noise = 1, voiced = 0, lastVoice = from, cut = false;
    const stop = () => { if (rec.state === "recording") rec.stop(); };
    const timer = setInterval(() => {
      const at = performance.now();
      meter.getFloatTimeDomainData(buf);
      const rms = Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length);
      noise = Math.min(Math.max(noise, 0.0005) * 1.03, rms); // tiếng ồn nền: bám theo mức nhỏ nhất vừa nghe
      if (rms > Math.max(0.01, noise * 3)) { voiced++; lastVoice = at; }
      onLevel(Math.min(1, rms * 8));
      if (at - from > max.answer) { cut = true; stop(); }
      else if (voiced >= 3 ? at - lastVoice > max.pause : at - from > max.silent) stop();
    }, 100);
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      clearInterval(timer);
      finish.current = null;
      onLevel(0);
      resolve({ audio: new Blob(chunks, { type: rec.mimeType || "audio/webm" }), seconds: Math.round((lastVoice - from) / 1000), spoke: voiced >= 3, cut });
    };
    // Bấm nút = chắc chắn đã nói, kể cả khi micro nhỏ tiếng nên máy không đo được
    finish.current = () => { voiced = Math.max(voiced, 3); lastVoice = performance.now(); stop(); };
    rec.start();
  });
}

/** Thi nói với giám khảo: chào hỏi, hỏi liên tục, hỏi thêm; mỗi câu nói 1 lần. `script` dựng lại mỗi lần bấm thi (đề module bốc ngẫu nhiên). */
export default function IeltsLive({ script, name, onGraded, after }: { script: () => LiveScript; name: string; onGraded: (band: number) => void; after?: ReactNode }) {
  const [stage, setStage] = useState<Stage>("intro");
  const [mine, setMine] = useState(false); // đang tới lượt học viên nói
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [graded, setGraded] = useState<{ result: Graded; turns: Turn[] } | null>(null);
  const [canRepeat, setCanRepeat] = useState(false);
  const [plan, setPlan] = useState<LiveScript>(script);
  const [text, setText] = useState<{ q: string; vi: string } | null>(null); // thi thử: chữ của câu đang hỏi
  const [showText, setShowText] = useState(false);
  const [card, setCard] = useState<{ card: Card; until: number | null } | null>(null); // until: mốc hết giờ chuẩn bị
  const [paused, setPaused] = useState(false);
  const hold = useRef<{ wait: Promise<void>; free: () => void; since: number } | null>(null);
  const lost = useRef(0); // tổng thời gian đã tạm dừng, không tính vào đồng hồ
  const need = Math.min(3, Math.ceil(((plan.part1?.flatMap((g) => g.items).length ?? 0) + (plan.cards?.length ?? 0) * 2 + (plan.part3?.items.length ?? 0)) / 2)); // số câu tối thiểu để ước tính band
  const turns = useRef<Turn[]>([]);
  const session = useRef(0); // tăng lên = bỏ phiên đang chạy
  const finish = useRef<(() => void) | null>(null);
  const repeat = useRef(false);
  const release = useRef<() => void>(() => {});
  const ring = useRef<HTMLSpanElement>(null);
  const top = useRef<HTMLDivElement>(null);

  /** Tạm dừng: ngắt câu đang nói, bỏ lượt ghi dở; làm tiếp thì giám khảo hỏi lại đúng câu đó */
  const pause = () => {
    let free = () => {};
    const wait = new Promise<void>((r) => { free = r; });
    hold.current = { wait, free, since: now() };
    setPaused(true); stopLine(); finish.current?.();
  };
  const resume = () => { const h = hold.current; if (!h) return; const gone = now() - h.since; lost.current += gone; setCard((c) => (c?.until ? { ...c, until: c.until + gone } : c)); hold.current = null; setPaused(false); h.free(); };

  const quit = () => { session.current++; resume(); stopLine(); finish.current?.(); release.current(); };
  useEffect(() => () => { session.current++; hold.current?.free(); stopLine(); finish.current?.(); release.current(); }, []);

  const start = async () => {
    setError("");
    const id = ++session.current;
    const live = () => session.current === id;
    let stream: MediaStream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch { setError("Chưa mở được micro. Bấm vào biểu tượng ổ khoá cạnh địa chỉ trang để cho phép micro rồi bấm lại."); return; }
    const ctx = new AudioContext();
    const meter = ctx.createAnalyser();
    meter.fftSize = 2048;
    ctx.createMediaStreamSource(stream).connect(meter);
    ctx.resume().catch(() => {});
    release.current = () => { stream.getTracks().forEach((t) => t.stop()); ctx.close().catch(() => {}); release.current = () => {}; };
    if (!live()) { release.current(); return; }

    const s = script(), { voice } = s;
    setPlan(s); setText(null); setCard(null); lost.current = 0;
    turns.current = [];
    setSeconds(0);
    setStage("live");
    top.current?.scrollIntoView({ block: "start" });

    const say = async (line: string) => { 
      for (;;) { // bị tạm dừng giữa câu thì đọc lại cả câu
        await hold.current?.wait;
        if (!live()) return;
        setMine(false);
        await playLine(line, voice);
        if (!hold.current) return;
      }
    };
    const hear = async (max: Limit) => {
      setMine(true);
      const h = await listen(stream, meter, finish, (v) => { if (ring.current) ring.current.style.transform = `scale(${1 + v * 0.5})`; }, max);
      setMine(false);
      return h;
    };
    /** Hỏi rồi nghe; xin nhắc lại hoặc im lặng thì giám khảo đọc lại đúng 1 lần */
    const ask = async (line: string, max = SHORT, stop = LINES.cut): Promise<Heard | null> => {
      for (let k = 0; k < 2; k++) {
        await say(line);
        if (!live()) return null;
        repeat.current = false;
        setCanRepeat(k === 0);
        const h = await hear(max);
        setCanRepeat(false);
        if (hold.current) { await hold.current.wait; k--; if (live()) continue; }
        if (!live()) return null;
        if (h.spoke && !(repeat.current && k === 0)) { if (h.cut) await say(stop); return h; }
      }
      return null;
    };
    const send = (t: Turn, h: Heard) => {
      const part: Part = { audio: h.audio, seconds: h.seconds, text: "", clarity: null, error: "" };
      t.parts.push(part);
      return transcribe(h.audio, { clarity: "1" }).then((r) => { Object.assign(part, { text: r.text, clarity: r.clarity, error: r.error }); return r.text; });
    };

    // Chào hỏi: chỉ để làm quen, ghi âm bỏ luôn
    await ask(LINES.hello(name));
    await ask(LINES.call);
    const from = now();
    const spent = () => now() - from - lost.current - (hold.current ? now() - hold.current.since : 0);
    const clock = setInterval(() => setSeconds(Math.floor(spent() / 1000)), 500);
    const free = release.current;
    release.current = () => { clearInterval(clock); free(); };
    const sending: Promise<unknown>[] = [];
    let followed = 0;
    /** Hỏi 1 câu, ghi lại lượt trả lời; `more`: được hỏi thêm khi trả lời quá ngắn */
    const question = async (item: { q: string; vi: string }, part: 1 | 2 | 3, more: boolean, max = SHORT) => {
      setText(item);
      const h = await ask(item.q, max);
      if (!live()) return;
      const turn: Turn = { item: { topic: "", ...item }, part, follow: "", parts: [] };
      turns.current.push(turn);
      if (!h) return;
      const said = send(turn, h);
      sending.push(said);
      if (!more || h.cut || followed >= LIVE.maxFollowUps) return;
      // Máy nghe chậm quá thì hỏi câu mới luôn, không để học viên ngồi chờ
      const extra = followUp(item.q, (await Promise.race([said, wait(5000)])) ?? "");
      if (!extra || !live()) return;
      followed++;
      turn.follow = extra;
      const again = await ask(extra, max);
      if (again) sending.push(send(turn, again));
    };
    const groups = async (list: Group[], part: 1 | 3, max: Limit) => {
      const start = spent();
      for (const g of list) {
        if (!live() || spent() - start > LIVE.totalMs) return;
        followed = 0;
        setText(null);
        await say(g.line);
        for (const item of g.items) {
          if (!live() || spent() - start > LIVE.totalMs) return;
          await question(item, part, true, max);
        }
      }
    };
    if (s.part1) { await say(LINES.start); await groups(s.part1, 1, SHORT); }
    for (const [k, c] of (s.cards ?? []).entries()) {
      if (!live()) return;
      setText(null);
      await say(k ? LINES.next : LINES.card);
      if (!live()) return;
      // Chuẩn bị 1 phút; bấm "Tôi sẵn sàng" thì nói luôn
      setCard({ card: c, until: now() + LIVE.prepMs });
      await new Promise<void>((done) => {
        let left = LIVE.prepMs, last = now();
        const tick = setInterval(() => { if (!hold.current) left -= now() - last; last = now(); if (left <= 0 || !live()) end(); }, 200);
        const end = () => { clearInterval(tick); finish.current = null; done(); };
        finish.current = () => { if (!hold.current || !live()) end(); };
      });
      if (!live()) return;
      setCard({ card: c, until: null });
      const h = await ask(LINES.speak, TALK, LINES.stop);
      if (!live()) return;
      const turn: Turn = { item: { topic: "", q: `${c.q} You should say: ${c.points.join("; ")}.`, vi: c.vi }, part: 2, follow: "", parts: [] };
      turns.current.push(turn);
      if (h) sending.push(send(turn, h));
      setCard(null);
      await question(c.after, 2, false);
    }
    if (s.part3) await groups([s.part3], 3, DISCUSS);
    if (!live()) return;
    clearInterval(clock);
    setText(null);
    await say(s.end ?? LINES.finish);
    if (!live()) return;
    release.current();
    setStage("grading");
    await Promise.all(sending);
    if (live()) await grade(id);
  };

  const grade = async (id = session.current) => {
    setStage("grading"); setError("");
    const list = turns.current;
    let problem = "";
    for (const p of list.flatMap((t) => t.parts)) if (p.error) { // lúc thi mạng hoặc máy nghe lỗi: gửi lại từ bản ghi còn giữ
      const r = await transcribe(p.audio, { clarity: "1" });
      Object.assign(p, { text: r.text, clarity: r.clarity, error: r.error });
      problem = r.error || problem;
    }
    if (session.current !== id) return;
    if (problem) { setError(problem); setStage("failed"); return; }
    const spoken = list.filter((t) => t.parts.some((p) => p.text));
    if (spoken.length < need) { setError(`Máy chỉ nghe được ${spoken.length} câu, cần ít nhất ${need} câu mới ước tính được band. Kiểm tra micro rồi thi lại nhé.`); setStage("intro"); return; }
    try {
      for (let k = 0; k < 4; k++) {
        const answers = spoken.map((t) => ({ part: t.part, q: t.follow ? `${t.item.q} (follow-up: ${t.follow})` : t.item.q, a: t.parts.map((p) => p.text).join(" "), seconds: t.parts.reduce((s, p) => s + p.seconds, 0) }));
        const res = await fetch(`${SPEAKING_API}/ielts`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers }) });
        const d = await res.json().catch(() => ({}));
        if (session.current !== id) return;
        if (res.ok) {
          setGraded({ result: d, turns: spoken });
          setStage("result");
          onGraded(d.band);
          top.current?.scrollIntoView({ block: "start" });
          return;
        }
        if (!Number.isInteger(d.at)) { setError(d.error || "Chưa chấm được. Thử lại nhé!"); break; }
        spoken.splice(d.at, 1); // câu có từ bị chặn: bỏ câu đó, chấm phần còn lại
        if (spoken.length < need) { setError(d.error); break; }
      }
    } catch { setError("Mạng đang chập chờn. Bài nói vẫn còn, bấm chấm lại nhé!"); }
    setStage("failed");
  };

  if (stage === "result" && graded) {
    const parts = graded.turns.flatMap((t) => t.parts).filter((p) => p.clarity !== null);
    const time = parts.reduce((s, p) => s + Math.max(1, p.seconds), 0);
    return (
      <div ref={top} className="scroll-mt-20">
        <Result result={graded.result} after={after} onRestart={start}
          clarity={time ? parts.reduce((s, p) => s + p.clarity! * Math.max(1, p.seconds), 0) / time : null}
          items={graded.turns.map((t) => (t.follow ? { ...t.item, q: `${t.item.q} ${t.follow}` } : t.item))}
          answers={graded.turns.map((t) => ({ text: t.parts.map((p) => p.text).join(" "), seconds: 0, tries: 1 }))} />
      </div>
    );
  }
  return (
    <div ref={top} className="ui-card p-5 sm:p-7 scroll-mt-20">
      {stage === "intro" && (
        <div className="space-y-5">
          <h2 className="ui-section-title text-xl">Giám khảo {name} đang chờ bạn</h2>
          <ul className="list-disc pl-5 space-y-2 text-foreground">
            <li><b>Bấm bắt đầu rồi cứ nói.</b> Giám khảo hỏi liên tục, bạn ngừng vài giây là sang câu sau.</li>
            {plan.hinted ? <li><b>Tạm dừng được và xem được chữ.</b> Hãy thử nghe trước, bí mới mở chữ ra.</li>
              : <li><b>Câu hỏi không hiện chữ và chỉ nói một lần.</b> Nghe không kịp thì xin nhắc lại, mỗi câu một lần.</li>}
            {plan.cards && <li><b>Part 2:</b> thẻ đề hiện trên màn hình, bạn có 1 phút ghi ý rồi nói tối đa 2 phút.</li>}
            {(plan.part1 || plan.part3) && <li><b>Trả lời ngắn quá sẽ bị hỏi thêm,</b> nói quá {plan.part1 ? "35 giây ở Part 1" : ""}{plan.part1 && plan.part3 ? " hoặc " : ""}{plan.part3 ? "1 phút ở Part 3" : ""} sẽ bị ngắt.</li>}
            <li><b>Tìm chỗ yên tĩnh và đeo tai nghe,</b> để máy không nhầm tiếng ồn với tiếng bạn.</li>
          </ul>
          <p className="text-sm text-muted">Đầu giờ giám khảo hỏi tên để làm quen, phần đó không được gửi đi. Ghi âm chỉ dùng để nghe ra chữ, không lưu lại. Tải lại trang là phải thi lại từ đầu.</p>
          {error && <p role="alert" className="text-amber-800 font-bold">{error}</p>}
          <button type="button" onClick={start} className="btn-primary px-7 py-3 cursor-pointer">Bắt đầu thi</button>
        </div>
      )}
      {stage === "live" && (
        <div className="text-center">
          <p className="text-sm font-bold text-muted tabular-nums">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</p>
          {card && <CueCard card={card.card} until={paused ? null : card.until} />}
          <div hidden={!!card?.until} className="relative mx-auto my-8 w-32 h-32 [&:not([hidden])]:flex items-center justify-center">
            <span ref={ring} aria-hidden="true" className={`absolute inset-0 rounded-full transition-transform duration-100 motion-reduce:transform-none! ${mine ? "bg-highlight/40" : "bg-primary-soft"}`} />
            <span aria-hidden="true" className="relative w-28 h-28 rounded-full bg-primary text-white text-4xl font-extrabold flex items-center justify-center">{name[0]}</span>
          </div>
          <p aria-live="polite" className="text-xl font-bold text-foreground">{paused ? "Đang tạm dừng" : card?.until ? "1 phút chuẩn bị" : mine ? "Tới lượt bạn nói" : `${name} đang nói`}</p>
          <p className="mt-1 text-muted">{paused ? "Làm tiếp thì giám khảo hỏi lại câu này." : card?.until ? "Ghi từ khóa, đừng viết cả câu." : mine ? "Nói xong thì ngừng lại, giám khảo sẽ hỏi tiếp." : "Nghe kỹ câu hỏi."}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 min-h-11">
            {mine && canRepeat && !paused && <button type="button" onClick={() => { repeat.current = true; finish.current?.(); }} className="btn-outline bg-white px-5 py-2.5 cursor-pointer">Xin nhắc lại câu hỏi</button>}
            {mine && !paused && <button type="button" onClick={() => finish.current?.()} className="btn-primary px-5 py-2.5 cursor-pointer">Tôi nói xong</button>}
            {card?.until && !paused && <button type="button" onClick={() => finish.current?.()} className="btn-primary px-5 py-2.5 cursor-pointer">Tôi sẵn sàng, nói luôn</button>}
            {plan.hinted && <button type="button" onClick={paused ? resume : pause} className={`${paused ? "btn-primary" : "btn-outline bg-white"} px-5 py-2.5 cursor-pointer`}>{paused ? "Làm tiếp" : "Tạm dừng"}</button>}
          </div>
          {plan.hinted && text && !card && (showText
            ? <p className="mt-5 text-lg font-bold text-primary" lang="en">{text.q}<span className="block text-base font-normal text-muted" lang="vi">{text.vi}</span></p>
            : <button type="button" onClick={() => setShowText(true)} className="btn-ghost mt-3 px-5 py-2.5 cursor-pointer">Hiện chữ câu hỏi</button>)}
          <button type="button" onClick={() => { quit(); setStage("intro"); }} className="btn-ghost mt-6 px-5 py-2.5 cursor-pointer">Bỏ bài thi</button>
        </div>
      )}
      {stage === "grading" && <p role="status" className="py-10 text-center text-lg font-bold text-foreground">AI đang chấm bài, khoảng 20 đến 40 giây...</p>}
      {stage === "failed" && (
        <div className="space-y-4">
          <h2 className="ui-section-title text-xl">Chưa chấm được bài</h2>
          <p role="alert" className="text-amber-800 font-bold">{error}</p>
          <p className="text-foreground">Bài nói vẫn còn, đừng tải lại trang.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => grade()} className="btn-primary px-6 py-2.5 cursor-pointer">Chấm lại</button>
            <button type="button" onClick={start} className="btn-outline bg-white px-6 py-2.5 cursor-pointer">Thi lại từ đầu</button>
          </div>
        </div>
      )}
    </div>
  );
}
