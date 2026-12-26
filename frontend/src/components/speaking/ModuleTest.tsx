"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ProgressBar } from "@/components/games/GameKit";
import { COURSES, type CourseId } from "@/lib/speaking/courses";
import { FINAL_LEVEL } from "@/lib/speaking/workBase";
import { PASS, TESTS, pronunciationScore, readVoice, totalScore, type TestTask } from "@/lib/speaking/tests";
import { matchSpoken } from "@/lib/textGrading";
import { AccentTag, CourseContext, MicButton, PlayButton, PronunciationResult, SPEAKING_API, playLine, stopLine, useRecorder, useStored, useTestResults } from "./kit";

const MAX_TRIES = 2;
const READ_SECONDS = 20;
/** text/second: 2 máy nghe độc lập ra gì; tries: số lần đã ghi */
type Answer = { text: string; second: string; tries: number };
type Graded = { score: number; items: ({ task: number; note: string; better: string } | null)[]; clarity: number; vocabulary: number; grammar: number; strength: string; focus: string };

const KIND: Record<TestTask["type"], { name: string; how: string }> = {
  answer: { name: "Trả lời câu hỏi", how: "Trả lời thẳng → thêm lý do hoặc chi tiết → thêm một ví dụ của chính bạn." },
  act: { name: "Xử lý tình huống", how: "Phản ứng với lời người kia → nói điều bạn muốn → chốt việc tiếp theo." },
  talk: { name: "Tự nói một chủ đề", how: "Nghĩ 30 giây, ghi 3 từ khoá, đừng viết cả câu. Mở đầu 1 câu → từng ý kèm ví dụ → kết 1 câu." },
};
const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

/** Điểm 1 câu đọc: máy nào nghe khắt khe hơn thì lấy máy đó, so đúng từng chữ. */
function readResult(target: string, a?: Answer) {
  if (!a) return { ratio: 0, heard: "" };
  return [a.text, a.second].filter(Boolean).map((heard) => ({ heard, ratio: matchSpoken(target, heard, true).ratio })).sort((x, y) => x.ratio - y.ratio)[0];
}

export default function ModuleTest({ course: courseId, level }: { course: CourseId; level: number | typeof FINAL_LEVEL }) {
  const id = `${courseId}-${level}`;
  const course = COURSES[courseId];
  const { read, tasks } = TESTS[id];
  const total = read.length + tasks.length;
  const needPron = PASS.pronunciation[courseId];

  // Câu trả lời giữ trên máy: lỡ tải lại trang hay AI bận thì không phải nói lại từ đầu
  const [draft, setDraft] = useStored(`lucy_speaking_test_${id}`);
  let answers: (Answer | null)[] = [];
  try { const p = JSON.parse(draft || "[]"); if (Array.isArray(p)) answers = p; } catch { /* nháp hỏng → làm lại từ đầu */ }
  const [at, setAt] = useState(-1); // -1 = màn giới thiệu; total = xem lại trước khi nộp
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Graded | null>(null);
  const [, saveResult] = useTestResults();
  const top = useRef<HTMLDivElement>(null);

  const go = (i: number) => { stopLine(); setError(""); setAt(i); top.current?.scrollIntoView({ block: "start" }); };
  const save = (i: number, a: Answer) => setDraft(JSON.stringify(Array.from({ length: total }, (_, k) => (k === i ? a : answers[k] ?? null))));
  const restart = () => { setDraft(""); setResult(null); go(0); };

  const reads = read.map((r, i) => readResult(r, answers[i] ?? undefined));
  const free = tasks.map((_, i) => answers[read.length + i] ?? null);
  const pronunciation = pronunciationScore(reads.map((r) => r.ratio), free.map((a) => (a ? matchSpoken(a.text, a.second).ratio : 0)));

  const submit = async () => {
    setBusy(true); setError("");
    try {
      const res = await fetch(`${SPEAKING_API}/test`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, answers: free.map((a) => a?.text ?? "") }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) {
        // Câu có từ bị chặn: cho nói lại câu đó dù đã hết lượt
        const bad = Number.isInteger(d.at) ? free[d.at] : null;
        if (bad) save(read.length + d.at, { ...bad, tries: 1 });
        setError(d.error || "Chưa chấm được. Thử lại nhé!");
      } else {
        const score = totalScore(pronunciation, d.score);
        saveResult(id, score, score >= PASS.total && pronunciation >= needPron);
        setResult(d);
        top.current?.scrollIntoView({ block: "start" });
      }
    } catch { setError("Mạng đang chập chờn. Câu trả lời vẫn còn, bấm nộp lại nhé!"); }
    setBusy(false);
  };

  return (
    <CourseContext.Provider value={course}>
      <div ref={top} className="scroll-mt-20">
        {result ? (
          <Result {...{ id, course: courseId, result, reads, free, pronunciation, needPron }} onRestart={restart} />
        ) : at < 0 ? (
          <div className="ui-card p-5 sm:p-7 space-y-5">
            <h2 className="ui-section-title text-xl">Bài kiểm tra gồm {total} câu</h2>
            <ol className="list-decimal pl-5 space-y-2 text-foreground">
              <li><b>{read.length} câu đọc to.</b> Nhiều âm cuối và cặp âm dễ lẫn. Không được nghe mẫu trước.</li>
              <li><b>2 câu hỏi về chính bạn.</b> Nghe rồi trả lời tự do.</li>
              <li><b>2 tình huống.</b> Người nước ngoài nói một câu, bạn xử lý.</li>
              <li><b>1 chủ đề tự nói</b> trong tối đa {tasks[tasks.length - 1].seconds} giây.</li>
            </ol>
            <div className="rounded-2xl bg-primary-soft p-4">
              <p className="font-bold text-primary">Để đạt: tổng từ {PASS.total}/100 và phát âm từ {needPron}/100</p>
              <p className="text-sm text-foreground mt-1">Phát âm được chấm kỹ hơn bài luyện: hai máy nghe riêng, lấy điểm thấp hơn, thiếu âm cuối là mất điểm. Bạn không cần nói như người bản xứ, chỉ cần rõ. Mỗi câu ghi tối đa {MAX_TRIES} lần, lần sau thay lần trước.</p>
            </div>
            <p className="text-sm text-muted">{course.privacy} Ghi âm chỉ dùng để nghe ra chữ, không lưu lại.</p>
            <div className="flex flex-wrap gap-3">
              {answers.some(Boolean) && <button type="button" onClick={() => { const k = Array.from({ length: total }, (_, i) => answers[i]).findIndex((a) => !a); go(k < 0 ? total : k); }} className="btn-primary px-7 py-3 cursor-pointer">Làm tiếp</button>}
              <button type="button" onClick={restart} className={`${answers.some(Boolean) ? "btn-outline bg-white" : "btn-primary"} px-7 py-3 cursor-pointer`}>{answers.some(Boolean) ? "Làm lại từ đầu" : "Bắt đầu"}</button>
              <Link href={course.path} className="btn-ghost px-5 py-3">Về lộ trình</Link>
            </div>
          </div>
        ) : at < total ? (
          <Question key={at} n={at + 1} total={total} read={read[at]} task={tasks[at - read.length]} answer={answers[at] ?? null}
            onSave={(text, second) => save(at, { text, second, tries: (answers[at]?.tries ?? 0) + 1 })} onNext={() => go(at + 1)} onBack={at > 0 ? () => go(at - 1) : null} />
        ) : (
          <div className="ui-card p-5 sm:p-7">
            <h2 className="ui-section-title text-xl mb-5">Xem lại trước khi nộp</h2>
            <ul className="divide-y divide-line">
              {Array.from({ length: total }, (_, i) => (
                <li key={i} className="py-2 flex items-center justify-between gap-3">
                  <span className="min-w-0">Câu {i + 1}: {i < read.length ? "Đọc to" : KIND[tasks[i - read.length].type].name} {answers[i] ? <span className="text-emerald-700 font-bold">✓ {words(answers[i]!.text)} từ</span> : <span className="text-amber-800 font-bold">chưa nói, tính 0 điểm</span>}</span>
                  <button type="button" onClick={() => go(i)} className="btn-ghost shrink-0 px-4 py-2 min-h-10 text-sm cursor-pointer" aria-label={`Mở câu ${i + 1}`}>Mở</button>
                </li>
              ))}
            </ul>
            {error && <p role="alert" className="mt-4 text-amber-800 font-bold">{error}</p>}
            <button type="button" onClick={submit} disabled={busy || !free.some(Boolean)} className="btn-primary mt-5 px-7 py-3 cursor-pointer disabled:opacity-50">{busy ? "AI đang chấm..." : "Nộp bài"}</button>
            {!free.some(Boolean) && <p className="mt-2 text-sm text-muted">Cần ít nhất một câu ở phần tự nói mới chấm được.</p>}
          </div>
        )}
      </div>
    </CourseContext.Provider>
  );
}

function Question({ n, total, read, task, answer, onSave, onNext, onBack }: { n: number; total: number; read?: string; task?: TestTask; answer: Answer | null; onSave: (text: string, second: string) => void; onNext: () => void; onBack: (() => void) | null }) {
  const limit = task?.seconds ?? READ_SECONDS;
  const { state, error, toggle } = useRecorder(onSave, { seconds: limit, strict: true });
  const [showText, setShowText] = useState(false);
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (state !== "recording") return;
    const from = Date.now();
    const t = setInterval(() => setSec(Math.floor((Date.now() - from) / 1000)), 250);
    return () => { clearInterval(t); setSec(0); };
  }, [state]);
  useEffect(() => stopLine, []);
  const left = MAX_TRIES - (answer?.tries ?? 0);
  return (
    <div className="ui-card p-5 sm:p-7">
      <ProgressBar value={(n - 1) / total} />
      <h2 className="text-sm font-bold text-muted">Câu {n}/{total} · {task ? KIND[task.type].name : "Đọc to câu này thật rõ"}</h2>
      {read && <p className="mt-4 text-2xl font-extrabold text-primary leading-relaxed" lang="en">{read}</p>}
      {task && (
        <div className="mt-4 space-y-4">
          {task.where && <p className="text-lg text-foreground">{task.where}</p>}
          <div className="rounded-2xl bg-primary-soft p-4">
            <div className="flex flex-wrap items-center gap-2">
              <PlayButton text={task.say} voice={task.voice} label={task.type === "act" ? "Nghe người kia nói" : "Nghe câu hỏi"} />
              <AccentTag voice={task.voice} />
              {!showText && task.type !== "talk" && <button type="button" onClick={() => setShowText(true)} className="btn-ghost px-4 py-2 min-h-10 text-sm cursor-pointer">Nghe không kịp, hiện chữ</button>}
            </div>
            {(showText || task.type === "talk") && <p className="mt-3 text-xl font-extrabold text-primary" lang="en">{task.say}<span className="block text-base font-normal text-muted" lang="vi">{task.vi}</span></p>}
          </div>
          {task.points && <div><p className="text-sm font-bold text-muted">Cần nói được</p><ul className="list-disc pl-5 text-foreground">{task.points.map((p) => <li key={p}>{p}</li>)}</ul></div>}
          <p className="text-sm text-foreground"><b className="text-primary">Cách tự nói:</b> {KIND[task.type].how}</p>
        </div>
      )}
      <div className="mt-5" aria-live="polite">
        <div className="flex flex-wrap items-center gap-3">
          {(left > 0 || state !== "idle") && <MicButton state={state} onClick={toggle} label={answer ? `Nói lại (còn ${left} lần)` : "Bấm để nói"} />}
          <span className="text-sm text-muted tabular-nums" aria-live="off">{state === "recording" ? `${sec} / ${limit} giây` : `Tối đa ${limit} giây`}</span>
        </div>
        {error && <p className="mt-2 text-sm text-amber-800">{error}</p>}
        {answer && !error && state === "idle" && (read
          ? <p className="mt-3 text-emerald-700 font-bold">Đã ghi. Kết quả hiện sau khi nộp bài.</p>
          : <p className="mt-3 text-foreground">Máy nghe được {words(answer.text)} từ: <span lang="en">{answer.text}</span></p>)}
      </div>
      <div className="mt-6 flex justify-between gap-3">
        {onBack ? <button type="button" onClick={onBack} disabled={state !== "idle"} className="btn-outline bg-white px-5 py-2.5 cursor-pointer disabled:opacity-50">Câu trước</button> : <span />}
        <button type="button" onClick={onNext} disabled={state !== "idle"} className={`${answer ? "btn-primary" : "btn-outline bg-white"} px-6 py-2.5 cursor-pointer disabled:opacity-50`}>{answer ? "Câu tiếp" : "Bỏ qua câu này"}</button>
      </div>
    </div>
  );
}

function Result({ id, course, result, reads, free, pronunciation, needPron, onRestart }: { id: string; course: CourseId; result: Graded; reads: { ratio: number; heard: string }[]; free: (Answer | null)[]; pronunciation: number; needPron: number; onRestart: () => void }) {
  const { lessons, path } = COURSES[course];
  const { read, tasks } = TESTS[id];
  const score = totalScore(pronunciation, result.score);
  const pass = score >= PASS.total && pronunciation >= needPron;
  const weak = [...new Set(tasks.filter((_, i) => (result.items[i]?.task ?? 0) < 6).map((t) => t.lesson))].map((s) => lessons.find((l) => l.slug === s)!);
  return (
    <div className="space-y-6">
      <div className="ui-card p-5 sm:p-7">
        <p className={`text-5xl font-extrabold tabular-nums ${pass ? "text-emerald-700" : "text-amber-700"}`}>{score}<span className="text-xl">/100</span></p>
        <h2 className="mt-2 text-xl font-extrabold text-foreground">{pass ? id.endsWith(FINAL_LEVEL) ? "Đạt! Bạn đã qua phần nói của bài thi cuối khóa." : "Đạt! Bạn đã xong module này." : score >= PASS.total ? `Nói tốt, nhưng phát âm cần từ ${needPron} điểm.` : `Chưa đạt, cần từ ${PASS.total} điểm. Xem góp ý rồi thi lại nhé.`}</h2>
        <dl className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-3">
          {([[`Phát âm (cần ${needPron})`, pronunciation], ["Rõ ý, mạch lạc", result.clarity * 10], ["Vốn từ", result.vocabulary * 10], ["Ngữ pháp", result.grammar * 10]] as const).map(([name, v]) => (
            <div key={name}>
              <div className="flex justify-between text-sm font-bold"><dt>{name}</dt><dd className="tabular-nums">{Math.round(v)}/100</dd></div>
              <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-line overflow-hidden"><div className="h-full bg-primary" style={{ width: `${v}%` }} /></div>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-foreground">Bạn đã tự nói <b>{free.reduce((t, a) => t + (a ? words(a.text) : 0), 0)} từ</b> tiếng Anh không cần kịch bản.</p>
        <p className="mt-2 text-foreground"><b className="text-emerald-700">Làm tốt:</b> {result.strength}</p>
        <p className="mt-1 text-foreground"><b className="text-primary">Tập thêm:</b> {result.focus}</p>
        {weak.length > 0 && <p className="mt-3 text-foreground"><b>Nên ôn lại:</b> {weak.map((l, i) => <span key={l.slug}>{i > 0 && ", "}<Link href={`${path}/${l.slug}`} className="text-primary font-bold underline">{l.title}</Link></span>)}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={onRestart} className={`${pass ? "btn-outline bg-white" : "btn-primary"} px-6 py-2.5 cursor-pointer`}>Thi lại</button>
          <Link href={path} className={`${pass ? "btn-primary" : "btn-outline bg-white"} px-6 py-2.5`}>Về lộ trình</Link>
        </div>
      </div>

      <section aria-labelledby="kq-tu-noi" className="ui-card p-5 sm:p-7">
        <h2 id="kq-tu-noi" className="ui-section-title text-xl mb-5">Phần tự nói</h2>
        <ol className="space-y-5">
          {tasks.map((t, i) => {
            const g = result.items[i];
            return (
              <li key={t.say} className="rounded-2xl border border-line p-4">
                <p className="text-sm font-bold text-muted">{KIND[t.type].name} · {g ? `${Math.round(g.task * 10)}/100` : "bỏ qua, 0 điểm"}</p>
                <p className="font-extrabold text-primary" lang="en">{t.say}</p>
                {g && <>
                  <p className="mt-2 text-foreground"><b>Bạn nói:</b> <span lang="en">{free[i]?.text}</span></p>
                  {g.note && <p className="mt-2 text-amber-900">{g.note}</p>}
                  <div className="mt-3 rounded-xl bg-primary-soft p-4">
                    <p className="text-sm font-bold text-muted">Cũng ý của bạn, nói tốt hơn. Nghe rồi nói lại, đừng học thuộc.</p>
                    <p className="my-2 text-foreground" lang="en">{g.better}</p>
                    <button type="button" onClick={() => playLine(g.better, t.voice, { recorded: false })} className="btn-outline bg-white px-4 py-2 min-h-10 text-sm cursor-pointer">Nghe</button>
                  </div>
                </>}
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="kq-doc" className="ui-card p-5 sm:p-7">
        <h2 id="kq-doc" className="ui-section-title text-xl mb-5">Phần đọc to</h2>
        <p className="text-sm text-muted">Điểm dựa trên chữ hai máy nghe ra, không phải giám khảo nghe từng âm.</p>
        <ol className="mt-3 space-y-4">
          {read.map((r, i) => (
            <li key={r} className="rounded-2xl border border-line p-4">
              {reads[i].heard ? <PronunciationResult target={r} heard={reads[i].heard} strict /> : <p className="text-foreground"><b lang="en">{r}</b> <span className="text-amber-800">Bỏ qua, 0 điểm.</span></p>}
              <div className="mt-3 flex flex-wrap items-center gap-2"><PlayButton text={r} voice={readVoice(id, i)} label="Nghe mẫu" /><PlayButton text={r} voice={readVoice(id, i)} slow /></div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
