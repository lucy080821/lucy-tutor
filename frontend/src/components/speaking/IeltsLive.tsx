"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { buildExam, type ExamItem } from "@/lib/speaking/ielts";
import { LINES, LIVE, LIVE_EXAMINERS, followUp, topicLine } from "@/lib/speaking/ieltsLive";
import { SPEAKING_API, playLine, stopLine, transcribe } from "./kit";
import { Result, type Graded } from "./IeltsExam";

/** 1 câu hỏi đã hỏi, gồm cả phần hỏi thêm. `parts`: từng đoạn trả lời theo thứ tự */
type Part = { audio: Blob; seconds: number; text: string; clarity: number | null; error: string };
type Turn = { item: ExamItem; follow: string; parts: Part[] };
type Heard = { audio: Blob; seconds: number; spoke: boolean; cut: boolean };
type Stage = "intro" | "live" | "grading" | "failed" | "result";

const NEED = 3; // số câu tối thiểu để ước tính band
const now = () => Date.now();
const wait = (ms: number) => new Promise<null>((r) => setTimeout(() => r(null), ms));

/** Ghi 1 lượt nói: tự kết thúc khi im lặng, quá giờ, hoặc học viên bấm "Tôi nói xong". */
function listen(stream: MediaStream, meter: AnalyserNode, finish: { current: (() => void) | null }, onLevel: (v: number) => void): Promise<Heard> {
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
      if (at - from > LIVE.answerMs) { cut = true; stop(); }
      else if (voiced >= 3 ? at - lastVoice > LIVE.pauseMs : at - from > LIVE.silentMs) stop();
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

/** Thi thử Part 1: giám khảo chào hỏi, hỏi liên tục, hỏi thêm; mỗi câu nói 1 lần, dừng ở mốc 5 phút. */
export default function IeltsLive({ level, pool, onGraded, after }: { level: number; pool: Record<string, { q: string; vi: string }[]>; onGraded: (band: number) => void; after?: ReactNode }) {
  const { name, voice } = LIVE_EXAMINERS[level];
  const [stage, setStage] = useState<Stage>("intro");
  const [mine, setMine] = useState(false); // đang tới lượt học viên nói
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [graded, setGraded] = useState<{ result: Graded; turns: Turn[] } | null>(null);
  const [canRepeat, setCanRepeat] = useState(false);
  const turns = useRef<Turn[]>([]);
  const session = useRef(0); // tăng lên = bỏ phiên đang chạy
  const finish = useRef<(() => void) | null>(null);
  const repeat = useRef(false);
  const release = useRef<() => void>(() => {});
  const ring = useRef<HTMLSpanElement>(null);
  const top = useRef<HTMLDivElement>(null);

  const quit = () => { session.current++; stopLine(); finish.current?.(); release.current(); };
  useEffect(() => () => { session.current++; stopLine(); finish.current?.(); release.current(); }, []);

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

    turns.current = [];
    setSeconds(0);
    setStage("live");
    top.current?.scrollIntoView({ block: "start" });

    const say = async (line: string) => { if (live()) { setMine(false); await playLine(line, voice); } };
    const hear = async () => {
      setMine(true);
      const h = await listen(stream, meter, finish, (v) => { if (ring.current) ring.current.style.transform = `scale(${1 + v * 0.5})`; });
      setMine(false);
      return h;
    };
    /** Hỏi rồi nghe; xin nhắc lại hoặc im lặng thì giám khảo đọc lại đúng 1 lần */
    const ask = async (line: string): Promise<Heard | null> => {
      for (let k = 0; k < 2; k++) {
        await say(line);
        if (!live()) return null;
        repeat.current = false;
        setCanRepeat(k === 0);
        const h = await hear();
        setCanRepeat(false);
        if (!live()) return null;
        if (h.spoke && !(repeat.current && k === 0)) { if (h.cut) await say(LINES.cut); return h; }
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
    await say(LINES.start);
    const from = now();
    const clock = setInterval(() => setSeconds(Math.floor((now() - from) / 1000)), 500);
    const free = release.current;
    release.current = () => { clearInterval(clock); free(); };
    const sending: Promise<unknown>[] = [];
    let followed = 0, topic = "";
    for (const item of buildExam(pool)) {
      if (!live() || now() - from > LIVE.totalMs) break;
      if (item.topic !== topic) { followed = 0; await say(topicLine(item.topic, !topic)); }
      topic = item.topic;
      const h = await ask(item.q);
      if (!live()) return;
      const turn: Turn = { item, follow: "", parts: [] };
      turns.current.push(turn);
      if (!h) continue;
      const text = send(turn, h);
      sending.push(text);
      if (h.cut || followed >= LIVE.maxFollowUps) continue;
      // Máy nghe chậm quá thì hỏi câu mới luôn, không để học viên ngồi chờ
      const extra = followUp(item.q, (await Promise.race([text, wait(5000)])) ?? "");
      if (!extra || !live()) continue;
      followed++;
      turn.follow = extra;
      const more = await ask(extra);
      if (more) sending.push(send(turn, more));
    }
    if (!live()) return;
    clearInterval(clock);
    await say(LINES.end);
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
    if (spoken.length < NEED) { setError(`Máy chỉ nghe được ${spoken.length} câu, cần ít nhất ${NEED} câu mới ước tính được band. Kiểm tra micro rồi thi lại nhé.`); setStage("intro"); return; }
    try {
      for (let k = 0; k < 4; k++) {
        const answers = spoken.map((t) => ({ q: t.follow ? `${t.item.q} (follow-up: ${t.follow})` : t.item.q, a: t.parts.map((p) => p.text).join(" "), seconds: t.parts.reduce((s, p) => s + p.seconds, 0) }));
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
        if (spoken.length < NEED) { setError(d.error); break; }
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
            <li><b>Bấm bắt đầu rồi cứ nói.</b> Giám khảo hỏi liên tục, bạn ngừng khoảng 2 giây rưỡi là sang câu sau.</li>
            <li><b>Không có chữ và mỗi câu chỉ nói một lần.</b> Nghe không kịp thì xin nhắc lại, mỗi câu một lần.</li>
            <li><b>Trả lời ngắn quá sẽ bị hỏi thêm,</b> nói quá 35 giây sẽ bị ngắt. Bài dừng ở mốc 5 phút.</li>
            <li><b>Tìm chỗ yên tĩnh và đeo tai nghe,</b> để máy không nhầm tiếng ồn với tiếng bạn.</li>
          </ul>
          <p className="text-sm text-muted">Đầu giờ giám khảo hỏi tên để làm quen, phần đó không được gửi đi. Ghi âm chỉ dùng để nghe ra chữ, không lưu lại. Tải lại trang là phải thi lại từ đầu.</p>
          {error && <p role="alert" className="text-amber-800 font-bold">{error}</p>}
          <button type="button" onClick={start} className="btn-primary px-7 py-3 cursor-pointer">Bắt đầu thi</button>
        </div>
      )}
      {stage === "live" && (
        <div className="text-center">
          <p className="text-sm font-bold text-muted tabular-nums">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} / 5:00</p>
          <div className="relative mx-auto my-8 w-32 h-32 flex items-center justify-center">
            <span ref={ring} aria-hidden="true" className={`absolute inset-0 rounded-full transition-transform duration-100 motion-reduce:transform-none! ${mine ? "bg-highlight/40" : "bg-primary-soft"}`} />
            <span aria-hidden="true" className="relative w-28 h-28 rounded-full bg-primary text-white text-4xl font-extrabold flex items-center justify-center">{name[0]}</span>
          </div>
          <p aria-live="polite" className="text-xl font-bold text-foreground">{mine ? "Tới lượt bạn nói" : `${name} đang hỏi`}</p>
          <p className="mt-1 text-muted">{mine ? "Nói xong thì ngừng lại, giám khảo sẽ hỏi tiếp." : "Nghe kỹ câu hỏi."}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 min-h-11">
            {mine && canRepeat && <button type="button" onClick={() => { repeat.current = true; finish.current?.(); }} className="btn-outline bg-white px-5 py-2.5 cursor-pointer">Xin nhắc lại câu hỏi</button>}
            {mine && <button type="button" onClick={() => finish.current?.()} className="btn-primary px-5 py-2.5 cursor-pointer">Tôi nói xong</button>}
          </div>
          <button type="button" onClick={() => { quit(); setStage("intro"); }} className="btn-ghost mt-6 px-5 py-2.5 cursor-pointer">Dừng thi</button>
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
