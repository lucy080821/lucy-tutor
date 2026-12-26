"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ClipPlayer } from "@/components/courses/LessonBlocks";
import { startAt } from "@/components/courses/useCourseRows";
import { MicButton, PlayButton, SPEAKING_API, stopLine, useChosenCourses, useRecorder, useStored } from "@/components/speaking/kit";
import { LEVELS, LISTEN, PASS, READ, SKILL_NAME, SPEAK, WRITE, ladder, overall, rightIn, suggest, type Answers, type Goal, type Levels, type Rung, type Skill } from "@/lib/placement";

type Note = { level: number; good: string; next: string; fixes: { original: string; corrected: string; why: string }[] } | null;
type Saved = { goal: Goal; at: Skill | "xong"; /** bậc hoặc câu đang làm trong kỹ năng */ r: number; a: Answers; skip: Skill[]; essay: string; said: string[]; ai: { writing: Note; speaking: Note } | null };
const ORDER: Skill[] = ["nghe", "doc", "viet", "noi"];
const RUNGS = { nghe: LISTEN, doc: READ };
const GOALS: [Goal, string, string][] = [
  ["giao-tiep", "Giao tiếp, đi làm", "Nói chuyện được với đồng nghiệp, khách hàng, người nước ngoài."],
  ["ielts", "Thi IELTS", "Luyện từng kỹ năng, có đề thi thử và thi thật."],
  ["tre-em", "Cho con, khoảng 8 đến 14 tuổi", "Nói tiếng Anh trong tình huống đời thường."],
];
const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;

/** Bài kiểm tra đầu vào 4 kỹ năng. `intro` và `children` chỉ hiện khi chưa làm bài. */
export default function EntryTest({ intro, children }: { intro: string; children: ReactNode }) {
  const [raw, setRaw] = useStored("lucy_entry_test");
  const [goal, setGoal] = useState<Goal>("giao-tiep");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  let s: Saved | null = null;
  try { s = raw ? JSON.parse(raw) : null; } catch { /* dữ liệu hỏng → coi như chưa làm */ }
  const screen = s ? `${s.at}-${s.r}` : "";
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    window.scrollTo({ top: 0 });
    top.current?.focus({ preventScroll: true });
  }, [screen]);

  const save = (next: Saved) => setRaw(JSON.stringify(next));
  const go = (next: Saved) => { stopLine(); moved.current = true; save(next); };

  if (!s) return (
    <>
      <p className="-mt-3 mb-8 text-lg text-muted max-w-[40em]">{intro}</p>
      <form id="bat-dau" className="ui-card p-5 sm:p-8 scroll-mt-20" onSubmit={(e) => { e.preventDefault(); go({ goal, at: "nghe", r: 0, a: {}, skip: [], essay: "", said: [], ai: null }); }}>
        <fieldset>
          <legend className="ui-serif text-2xl">Bạn học tiếng Anh để làm gì?</legend>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {GOALS.map(([id, name, desc]) => (
              <label key={id} className={`flex gap-3 rounded-2xl border p-4 cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-primary ${goal === id ? "border-primary bg-primary-soft" : "border-line-strong hover:border-primary"}`}>
                <input type="radio" name="goal" checked={goal === id} onChange={() => setGoal(id)} className="mt-1 w-4 h-4 shrink-0 accent-[var(--primary)]" />
                <span><b className="block text-lg leading-snug">{name}</b><span className="text-muted">{desc}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-5 max-w-[44em]">Chuẩn bị tai nghe hoặc loa, và micro cho phần nói. Phần nào chưa tiện thì bỏ qua được. Bài tự lưu trên máy này.</p>
        <button type="submit" className="btn-primary mt-5 min-h-[48px] px-7 cursor-pointer">Bắt đầu kiểm tra</button>
      </form>
      {children}
    </>
  );

  const cur = s;
  const grade = async (from: Saved) => {
    if (!from.essay.trim() && !from.said.some(Boolean)) return;
    setBusy(true); setError("");
    try {
      const res = await fetch(`${SPEAKING_API}/placement`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ task: WRITE.en, writing: from.essay, speaking: SPEAK.map((x, i) => ({ q: x.q, a: from.said[i] ?? "" })) }) });
      const d = await res.json().catch(() => ({}));
      if (res.ok) save({ ...from, ai: d }); else setError(d.error || "Chưa chấm được phần viết và nói. Thử lại nhé!");
    } catch { setError("Mạng đang chập chờn. Bài vẫn còn trên máy, bấm chấm lại nhé!"); }
    setBusy(false);
  };
  const nextSkill = (from: Saved) => {
    const at = (ORDER[ORDER.indexOf(from.at as Skill) + 1] ?? "xong") as Saved["at"];
    const next: Saved = { ...from, at, r: 0 };
    go(next);
    if (at === "xong") grade(next);
  };
  const skip = () => nextSkill({ ...cur, skip: [...cur.skip, cur.at as Skill] });
  const restart = () => { moved.current = true; setError(""); setRaw(""); };

  if (s.at === "xong") return <div ref={top} tabIndex={-1} className="outline-none"><Result s={s} busy={busy} error={error} onGoal={(g) => save({ ...cur, goal: g })} onGrade={() => grade(cur)} onRestart={restart} /></div>;

  const at = s.at;
  const rungs = at === "nghe" || at === "doc" ? RUNGS[at] : null;
  const submitRung = () => {
    if (!rungs) return;
    if (rightIn(rungs[cur.r], cur.a) >= PASS && cur.r + 1 < rungs.length) go({ ...cur, r: cur.r + 1 }); else nextSkill(cur);
  };
  return (
    <div ref={top} tabIndex={-1} className="outline-none">
      <ol aria-label="Các phần của bài" className="grid grid-cols-4 gap-2">
        {ORDER.map((k, i) => {
          const now = ORDER.indexOf(at);
          return <li key={k} aria-current={k === at ? "step" : undefined} className={`border-t-4 pt-2 ${i <= now ? "border-primary" : "border-line-strong"} ${k === at ? "font-bold text-primary" : "text-muted"}`}>{SKILL_NAME[k]}</li>;
        })}
      </ol>
      <div className="mt-6">
        {rungs && <RungView key={`${at}${s.r}`} rung={rungs[s.r]} n={s.r + 1} a={s.a} onPick={(id, v) => save({ ...cur, a: { ...cur.a, [id]: v } })} onNext={submitRung} />}
        {at === "viet" && (
          <section aria-labelledby="viet" className="max-w-[50em]">
            <h2 id="viet" className="ui-serif text-3xl">Viết một đoạn ngắn</h2>
            <p lang="en" className="mt-4 text-xl font-bold text-primary">{WRITE.en}</p>
            <p className="mt-1 text-muted">{WRITE.vi}</p>
            <p className="mt-4">Viết khoảng 50 đến 120 từ, trong 5 phút. Mới học thì viết vài câu cũng được. Đừng dùng công cụ dịch, vì kết quả sẽ gợi ý sai khóa.</p>
            <textarea lang="en" aria-label="Bài viết của bạn" value={s.essay} maxLength={2000} spellCheck={false} autoCorrect="off" autoCapitalize="off" onChange={(e) => save({ ...cur, essay: e.target.value })} rows={9} className="ui-input mt-4 w-full text-lg leading-relaxed" />
            <p className="mt-1 text-muted">{words(s.essay)} từ</p>
            <button type="button" onClick={() => nextSkill(cur)} disabled={!s.essay.trim()} className="btn-primary mt-4 min-h-[46px] cursor-pointer disabled:opacity-50">Sang phần Nói</button>
          </section>
        )}
        {at === "noi" && <Speak key={s.r} n={s.r} said={s.said[s.r] ?? ""} onSaid={(t) => { const said = SPEAK.map((_, i) => cur.said[i] ?? ""); said[cur.r] = t; save({ ...cur, said }); }} onNext={() => (cur.r + 1 < SPEAK.length ? go({ ...cur, r: cur.r + 1 }) : nextSkill(cur))} />}
      </div>
      <button type="button" onClick={skip} className="mt-6 min-h-11 font-bold text-muted underline underline-offset-4 cursor-pointer hover:text-primary">{at === "noi" && s.said.some(Boolean) ? "Dừng phần Nói, xem kết quả" : `Bỏ qua phần ${SKILL_NAME[at]}`}</button>
    </div>
  );
}

function Options({ rung, a, onPick }: { rung: Rung; a: Answers; onPick: (id: string, v: number) => void }) {
  return rung.qs.map((q, n) => (
    <fieldset key={q.id} className="rounded-2xl bg-white p-4 md:p-6">
      <legend className="sr-only">Câu {n + 1}</legend>
      <p className="text-lg"><b>{n + 1}.</b> <span lang="en">{q.q}</span></p>
      <div className="mt-3 flex flex-col gap-2.5">
        {q.options.map((o, i) => (
          <label key={o} className={`min-h-11 px-4 py-2 rounded-xl border flex items-center gap-3 cursor-pointer ${a[q.id] === i ? "border-primary bg-primary-soft font-bold" : "border-line-strong"}`}>
            <input type="radio" name={q.id} checked={a[q.id] === i} onChange={() => onPick(q.id, i)} className="accent-[var(--primary)] w-4 h-4 shrink-0" /><span lang="en">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  ));
}

function RungView({ rung, n, a, onPick, onNext }: { rung: Rung; n: number; a: Answers; onPick: (id: string, v: number) => void; onNext: () => void }) {
  const left = rung.qs.filter((q) => a[q.id] === undefined).length;
  return (
    <section aria-labelledby="bai">
      <h2 id="bai" className="ui-serif text-3xl">Bài {rung.clip ? "nghe" : "đọc"} {n}</h2>
      <p className="mt-2 max-w-[44em]">{rung.clip ? "Đọc câu hỏi trước, rồi nghe tối đa 2 lần." : "Đọc bài rồi trả lời 4 câu."} {n === 1 ? "Làm tốt thì bài sau khó hơn, không thì sang phần tiếp. " : ""}Câu nào không biết thì bỏ trống, đừng đoán.</p>
      <div className={`mt-5 grid gap-5 items-start ${rung.text ? "lg:grid-cols-2" : "max-w-[50em]"}`}>
        {rung.clip && <ClipPlayer clip={rung.clip} />}
        {rung.text && <article lang="en" className="rounded-2xl bg-white p-5 md:p-7 lg:sticky lg:top-20"><h3 className="ui-serif text-2xl">{rung.title}</h3>{rung.text.map((t) => <p key={t} className="mt-3 text-lg leading-[1.75]">{t}</p>)}</article>}
        <div className="space-y-4">
          <Options rung={rung} a={a} onPick={onPick} />
          <button type="button" onClick={onNext} className="btn-primary min-h-[46px] cursor-pointer">Nộp 4 câu này{left ? ` (${left} câu trống)` : ""}</button>
          <p className="text-muted">Nộp rồi không quay lại được.</p>
        </div>
      </div>
    </section>
  );
}

function Speak({ n, said, onSaid, onNext }: { n: number; said: string; onSaid: (t: string) => void; onNext: () => void }) {
  const item = SPEAK[n];
  const [tries, setTries] = useState(said ? 1 : 0);
  const { state, error, toggle } = useRecorder((t) => { onSaid(t); setTries((x) => x + 1); }, { seconds: item.seconds });
  return (
    <section aria-labelledby="noi" className="max-w-[50em]">
      <h2 id="noi" className="ui-serif text-3xl">Câu nói {n + 1}/{SPEAK.length}</h2>
      <p lang="en" className="mt-4 text-xl font-bold text-primary">{item.q}</p>
      <p className="mt-1 text-muted">{item.vi}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <PlayButton text={item.q} label="Nghe câu hỏi" />
        {(tries < 2 || state !== "idle") && <MicButton state={state} onClick={toggle} label={said ? "Nói lại (còn 1 lần)" : "Bấm để nói"} />}
        <span className="text-muted">Tối đa {item.seconds} giây</span>
      </div>
      {n === 0 && <p className="mt-3 text-muted">Bản ghi âm chỉ dùng để chuyển thành chữ, không được lưu. Đừng nói họ tên đầy đủ, địa chỉ hay số điện thoại.</p>}
      <div aria-live="polite">
        {error && <p className="mt-3 text-amber-800">{error}</p>}
        {said && state === "idle" && !error && <p className="mt-4 rounded-2xl bg-white p-4">Máy nghe được: <span lang="en">{said}</span></p>}
      </div>
      <button type="button" onClick={onNext} disabled={state !== "idle"} className={`${said ? "btn-primary" : "btn-outline"} mt-5 min-h-[46px] cursor-pointer disabled:opacity-50`}>{n + 1 < SPEAK.length ? (said ? "Câu tiếp" : "Bỏ câu này") : "Xem kết quả"}</button>
    </section>
  );
}

function Result({ s, busy, error, onGoal, onGrade, onRestart }: { s: Saved; busy: boolean; error: string; onGoal: (g: Goal) => void; onGrade: () => void; onRestart: () => void }) {
  const [chosen, choose] = useChosenCourses();
  const toGrade = !s.ai && (!!s.essay.trim() || s.said.some(Boolean));
  const levels: Levels = {
    nghe: s.skip.includes("nghe") ? null : ladder(LISTEN, s.a),
    doc: s.skip.includes("doc") ? null : ladder(READ, s.a),
    viet: s.ai?.writing?.level ?? null,
    noi: s.ai?.speaking?.level ?? null,
  };
  const all = overall(levels);
  const picks = suggest(s.goal, levels).map((p) => ({ ...p, ...startAt(p.slug, p.level) }));
  const notes = ([["viet", s.ai?.writing], ["noi", s.ai?.speaking]] as [Skill, Note | undefined][]).filter((x): x is [Skill, NonNullable<Note>] => !!x[1]);
  return (
    <div className="space-y-10">
      <section aria-labelledby="ket-qua">
        <h2 id="ket-qua" className="ui-serif text-4xl">{all === null ? "Chưa đo được kỹ năng nào" : `Trình độ chung khoảng ${LEVELS[all]}`}</h2>
        <p className="mt-2 text-muted max-w-[44em]">Đây là ước lượng để chọn khóa, không phải chứng chỉ. Phần Viết và Nói do AI đọc bài rồi ước tính, không chấm phát âm.</p>
        <ul className="mt-5 border-t border-line-strong max-w-[50em]">
          {ORDER.map((k) => {
            const lv = levels[k];
            return (
              <li key={k} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 border-b border-line-strong py-3">
                <b className="text-lg">{SKILL_NAME[k]}</b>
                <span aria-hidden="true" className="grid grid-cols-5 gap-1">{LEVELS.slice(1).map((l, i) => <span key={l} className={`h-2.5 rounded-full ${lv !== null && i < lv ? "bg-primary" : "bg-line-strong"}`} />)}</span>
                <span className="inline-block min-w-[5.5rem] text-right font-bold text-primary first-letter:uppercase">{lv !== null ? LEVELS[lv] : <span className="font-normal text-muted">{(k === "viet" ? s.essay.trim() : k === "noi" && s.said.some(Boolean)) && toGrade ? (busy ? "Đang chấm" : "Chưa chấm") : "Bỏ qua"}</span>}</span>
              </li>
            );
          })}
        </ul>
        <div aria-live="polite" className="mt-4">
          {busy && <p>AI đang chấm phần viết và nói, khoảng 20 giây. Gợi ý bên dưới sẽ cập nhật sau khi chấm xong.</p>}
          {!busy && toGrade && <><p className="mb-3 text-amber-800">{error || "Phần viết và nói chưa được chấm."}</p><button type="button" onClick={onGrade} className="btn-outline min-h-11 cursor-pointer">Chấm phần viết và nói</button></>}
        </div>
      </section>

      <section aria-labelledby="goi-y">
        <h2 id="goi-y" className="ui-serif text-3xl">Khóa nên học, theo thứ tự</h2>
        <div role="group" aria-label="Mục tiêu học" className="mt-4 flex flex-wrap gap-2">
          {GOALS.map(([id, name]) => <button key={id} type="button" aria-pressed={s.goal === id} onClick={() => onGoal(id)} className={`ui-chip min-h-10 cursor-pointer ${s.goal === id ? "ui-chip-active" : ""}`}>{name}</button>)}
        </div>
        <ol className="mt-5 space-y-3 max-w-[60em]">
          {picks.map((p, i) => (
            <li key={p.slug} className="ui-card p-4 sm:p-5 grid sm:grid-cols-[9rem_1fr] gap-4 items-center">
              <img src={p.info.thumb} alt="" width={960} height={540} loading="lazy" className="hidden sm:block w-36 h-24 object-cover rounded-xl" />
              <div>
                <h3 className="text-xl font-bold">{i + 1}. {p.info.name}</h3>
                <p className="mt-1">{p.why}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <button type="button" onClick={() => choose(p.slug)} disabled={!!chosen[p.slug]} className={`${chosen[p.slug] ? "btn-ghost" : "btn-primary"} min-h-11 cursor-pointer disabled:cursor-default`}>{chosen[p.slug] ? "✓ Đã chọn" : "Chọn khóa này"}</button>
                  <Link href={p.href} className="min-h-11 inline-flex items-center font-bold text-primary underline underline-offset-4">Bắt đầu từ: {p.title}</Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 max-w-[44em]">Đây là gợi ý, bạn chọn khóa nào cũng được. Khóa đã chọn nằm ở <Link href="/dashboard" className="font-bold text-primary underline underline-offset-4">Khóa của tôi</Link>, cần tài khoản miễn phí. <Link href="/khoa-hoc" className="font-bold text-primary underline underline-offset-4">Xem tất cả khóa học</Link></p>
      </section>

      {notes.length > 0 && (
        <section aria-labelledby="nhan-xet">
          <h2 id="nhan-xet" className="ui-serif text-3xl">Nhận xét phần viết và nói</h2>
          <div className="mt-4 grid gap-5 lg:grid-cols-2 items-start">
            {notes.map(([k, x]) => (
              <article key={k} className="rounded-2xl bg-white p-5">
                <h3 className="text-xl font-bold">{SKILL_NAME[k]}</h3>
                <p className="mt-2">{x.good}</p>
                <p className="mt-2"><b>Nên tập:</b> {x.next}</p>
                {x.fixes.length > 0 && <ul className="mt-3 space-y-3 border-t border-line pt-3">{x.fixes.map((f) => <li key={f.original}><span lang="en" className="block line-through text-muted">{f.original}</span><b lang="en" className="block text-primary">{f.corrected}</b>{f.why}</li>)}</ul>}
              </article>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="xem-lai">
        <h2 id="xem-lai" className="ui-serif text-3xl">Xem lại phần nghe và đọc</h2>
        <div className="mt-4 space-y-3 max-w-[60em]">
          {(["nghe", "doc"] as const).filter((k) => !s.skip.includes(k)).flatMap((k) => RUNGS[k].slice(0, ladder(RUNGS[k], s.a) + 1).map((r, i) => (
            <details key={`${k}${i}`} className="rounded-2xl bg-white p-4 sm:p-5">
              <summary className="cursor-pointer min-h-10 flex items-center font-bold text-primary">Bài {k === "nghe" ? "nghe" : "đọc"} {i + 1}, đúng {rightIn(r, s.a)}/{r.qs.length}</summary>
              {r.clip ? <ClipPlayer clip={r.clip} transcript /> : r.text?.map((t) => <p key={t} lang="en" className="mt-2 leading-relaxed">{t}</p>)}
              <ol className="mt-4 space-y-4">
                {r.qs.map((q) => {
                  const mine = s.a[q.id], ok = mine === q.answer;
                  return <li key={q.id}><b lang="en">{q.q}</b><span className={`block ${ok ? "text-emerald-700" : "text-red-700"}`}>{ok ? "✓ " : "✗ "}<span className="sr-only">{ok ? "Đúng: " : "Sai: "}</span>{mine === undefined ? "Bỏ trống" : <span lang="en">{q.options[mine]}</span>}</span>{!ok && <span className="block">Đáp án: <b lang="en">{q.options[q.answer]}</b></span>}<span className="text-muted">{q.why}</span></li>;
                })}
              </ol>
            </details>
          )))}
        </div>
      </section>
      <button type="button" onClick={onRestart} disabled={busy} className="btn-outline min-h-11 cursor-pointer disabled:opacity-50">Làm lại từ đầu</button>
    </div>
  );
}
