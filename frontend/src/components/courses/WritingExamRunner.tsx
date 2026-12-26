"use client";
import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { ExamFrame, ExamIntro, ExamTopBar, SplitPane } from "@/components/ielts/exam/ExamChrome";
import { useCountdown, useExamDraft, useFontScale } from "@/components/ielts/exam/examHooks";
import { useStored, useTestResults } from "@/components/speaking/kit";
import { WritingResult, type Result } from "@/components/tools/FreeWritingChecker";
import { modeText } from "@/lib/courseExams/types";
import { writingPrompt, type WritingExam } from "@/lib/courseExams/writing";
import { fmtBand, roundIeltsBand } from "@/lib/tools/ieltsBand";
import { FigureView } from "./Figures";
import { countWords } from "./WritingSpeakingBlocks";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
type Saved = { essays: string[]; marks: (Result | null)[] };
const EMPTY = ["", ""];

/** Task 2 tính gấp đôi Task 1. Chưa chấm đủ thì chưa có band. */
const bandOf = (marks: (Result | null)[]) => marks.some((m) => !m) ? null : marks.length === 1 ? marks[0]!.overallBand : roundIeltsBand((marks[0]!.overallBand + 2 * marks[1]!.overallBand) / 3);

/** Đề Writing: kiểm tra cuối phần (1 task), thi thử và thi thật (2 task). Chỉ thi thật không có tạm dừng, gợi ý. */
export default function WritingExamRunner({ exam: e, course }: { exam: WritingExam; course: { name: string; href: string } }) {
  const hinted = e.mode === "thi-thu";
  const key = `${e.course}-${e.mode}`;
  const title = `${course.name}, ${modeText(e.mode)}`;
  const names = e.tasks.map((t) => (t.task === "IELTS_TASK1" ? "Task 1" : "Task 2"));
  const draft = useExamDraft<string[]>(`lucy_course_exam_${key}`, EMPTY, e.minutes * 60);
  const [stored, store] = useStored(`lucy_course_exam_result_${key}`);
  const [, saveTest] = useTestResults();
  const font = useFontScale();
  const [openedAt] = useState(() => Date.now());
  const [active, setActive] = useState("0");
  const [showHint, setShowHint] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  let result: Saved | null = null;
  try { result = stored ? JSON.parse(stored) : null; } catch { /* dữ liệu hỏng → coi như chưa thi */ }
  const { answers, extra, setExtra } = draft;
  const pausedAt: number | undefined = extra.pausedAt;
  const back = { href: course.href, label: `khóa ${course.name}` };

  /** Chấm những bài chưa có điểm; bài nào chấm xong thì giữ, bài lỗi bấm chấm lại được */
  const grade = async (saved: Saved) => {
    setBusy(true); setError("");
    const marks = await Promise.all(e.tasks.map(async (t, i) => {
      if (saved.marks[i] || countWords(saved.essays[i]) < 50) return saved.marks[i];
      try {
        const res = await fetch(`${API}/api/free-tools/writing-check`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ taskType: t.task, prompt: t.facts ? `${writingPrompt(t)}\n${t.facts}` : writingPrompt(t), essay: saved.essays[i] }) });
        const data = await res.json().catch(() => ({}));
        if (res.ok) return data as Result;
        setError(data.error || "Chưa chấm được lúc này.");
      } catch { setError("Mạng đang chập chờn."); }
      return null;
    }));
    store(JSON.stringify({ ...saved, marks } satisfies Saved));
    const band = bandOf(marks);
    if (band !== null) saveTest(key, band, true);
    setBusy(false);
  };
  const submit = async (auto: boolean) => {
    const low = e.tasks.flatMap((t, i) => (countWords(answers[i]) < t.min ? [`${names[i]} mới có ${countWords(answers[i])}/${t.min} từ`] : []));
    if (!auto) {
      const ok = await Swal.fire({ title: "Nộp bài?", text: low.length ? `${low.join(". ")}. Bài ngắn sẽ bị trừ điểm.` : "Nộp xong AI chấm trong khoảng 30 giây.", showCancelButton: true, confirmButtonText: "Nộp bài", cancelButtonText: "Viết tiếp" });
      if (!ok.isConfirmed) return;
    }
    const saved: Saved = { essays: e.tasks.map((_, i) => answers[i]), marks: e.tasks.map(() => null) };
    store(JSON.stringify(saved)); // giữ bài trước khi gọi AI, mất mạng vẫn còn
    draft.clear();
    window.scrollTo(0, 0);
    await grade(saved);
  };
  const running = draft.running && !result;
  const timeLeft = useCountdown(draft.endAt, running && !pausedAt, () => submit(true));
  const unpause = (from: number) => { draft.addTime(Date.now() - from); setExtra((x) => ({ ...x, pausedAt: undefined })); };

  if (result) {
    const saved = result, band = bandOf(saved.marks);
    const missing = saved.marks.some((m, i) => !m && countWords(saved.essays[i]) >= 50);
    return (
      <div className="bg-background min-h-[calc(100dvh-4rem)]">
        <div className="max-w-[900px] mx-auto px-5 py-8 space-y-10">
          <header>
            <Link href={back.href} className="font-bold text-primary hover:underline underline-offset-4">Về {back.label}</Link>
            <h1 className="ui-serif mt-3 text-3xl md:text-4xl">Kết quả {title}</h1>
            <div aria-live="polite" className="mt-5">
              {busy ? <p className="text-lg">AI đang chấm, khoảng 30 giây. Bài viết đã được lưu trên máy này.</p>
                : band !== null ? <p><span className="ui-serif block text-6xl text-primary">{fmtBand(band)}</span>band ước tính{e.tasks.length > 1 && ", Task 2 tính gấp đôi Task 1"}</p>
                : <p className="text-lg">{missing ? "Có bài chưa được chấm nên chưa có band." : "Bài dưới 50 từ không chấm được nên chưa có band."}</p>}
            </div>
            {error && !busy && <p role="alert" className="mt-3 text-amber-800">{error} Bài viết vẫn được giữ, bạn chấm lại lúc khác cũng được.</p>}
            {missing && !busy && <button type="button" onClick={() => grade(saved)} className="btn-primary mt-4 min-h-[46px] cursor-pointer">Chấm lại</button>}
            <p className="mt-4 text-muted max-w-[42em]">AI chấm theo 4 tiêu chí công khai của IELTS, có thể lệch so với giám khảo thật. Hãy chú ý phần lỗi nhiều hơn con số.</p>
          </header>
          {e.tasks.map((t, i) => (
            <section key={t.task} aria-labelledby={`bai-${i}`} className="space-y-5 border-t border-line-strong pt-7">
              <h2 id={`bai-${i}`} className="ui-serif text-3xl">{names[i]}</h2>
              <p lang="en" className="text-lg whitespace-pre-line">{t.topic}</p>
              {t.figure && <FigureView b={t.figure} />}
              {saved.marks[i] && <WritingResult result={saved.marks[i]} />}
              <details><summary className="cursor-pointer min-h-11 flex items-center font-bold text-primary">Xem lại bài của bạn ({countWords(saved.essays[i])} từ)</summary><p lang="en" className="rounded-2xl bg-white p-5 text-lg leading-[1.75] whitespace-pre-line">{saved.essays[i] || "Bạn chưa viết bài này."}</p></details>
              <details><summary className="cursor-pointer min-h-11 flex items-center font-bold text-primary">Xem bài mẫu</summary><p lang="en" className="rounded-2xl bg-white p-5 text-lg leading-[1.75] whitespace-pre-line">{t.sample}</p></details>
            </section>
          ))}
          <button type="button" disabled={busy} onClick={() => { store(""); setError(""); }} className="btn-outline min-h-11 cursor-pointer disabled:opacity-50">Làm lại từ đầu</button>
        </div>
      </div>
    );
  }

  if (!running) {
    const d = draft.savedDraft;
    return (
      <ExamIntro
        title={title} durationMin={e.minutes} source="Đề của Lucy Tutor" back={back} facts={names}
        tips={[
          ...(e.tasks.length > 1 ? ["Dành khoảng 20 phút cho Task 1 và 40 phút cho Task 2. Task 2 tính gấp đôi điểm."] : [`Viết ít nhất ${e.tasks[0].min} từ, tính cả thời gian lập dàn ý và soát lại.`]),
          hinted ? "Tạm dừng được bất cứ lúc nào, và có dàn ý gợi ý cho từng task." : "Đồng hồ chạy liền, không tạm dừng, không gợi ý. Hết giờ bài tự nộp.",
          "Mỗi bài nên dưới 350 từ, AI không nhận bài dài hơn.",
          "Bài viết tự lưu trên máy này, tải lại trang vẫn viết tiếp được.",
        ]}
        draft={d ? { timeLeft: Math.max(0, Math.ceil((d.endAt - (d.extra?.pausedAt ?? openedAt)) / 1000)), answered: 0, summary: e.tasks.map((_, i) => `${names[i]} ${countWords(d.answers[i])} từ`).join(", ") } : null}
        onStart={() => draft.startFresh()}
        onResume={() => { draft.resume(); const from = d?.extra?.pausedAt; if (from) unpause(from); }}
      />
    );
  }

  const n = Number(active), t = e.tasks[n], words = countWords(answers[n]);
  return (
    <ExamFrame fontSize={font.size}>
      <ExamTopBar
        title={title} activePart={active} onPart={(k) => { setActive(k); setShowHint(false); }} timeLeft={timeLeft} font={font} onSubmit={() => submit(false)}
        parts={names.map((label, i) => ({ key: String(i), label, sub: `${countWords(answers[i])} từ` }))}
        extra={hinted && <button type="button" onClick={() => setExtra((x) => ({ ...x, pausedAt: Date.now() }))} className="btn-outline px-4 h-9 text-sm cursor-pointer whitespace-nowrap">Tạm dừng</button>}
      />
      <SplitPane
        leftLabel="Đề bài" rightLabel="Bài viết"
        left={
          <div className="flex-1 min-h-0 overflow-y-auto"><div className="px-4 sm:px-6 py-5 max-w-[46rem] mx-auto space-y-5">
            <h2 className="ui-serif text-[1.6em]">{names[n]}</h2>
            <p lang="en" className="leading-relaxed whitespace-pre-line"><b>{writingPrompt(t)}</b>{`\nWrite at least ${t.min} words.`}</p>
            {t.figure && <FigureView b={t.figure} />}
            {hinted && <div><button type="button" aria-expanded={showHint} onClick={() => setShowHint(!showHint)} className="btn-outline min-h-11 cursor-pointer">{showHint ? "Ẩn gợi ý" : "Xem dàn ý gợi ý"}</button>
              {showHint && <ul className="mt-3 rounded-xl bg-primary-soft py-3 pr-4 pl-8 list-disc space-y-1.5">{t.hints.map((h) => <li key={h}>{h}</li>)}</ul>}</div>}
          </div></div>
        }
        right={
          <div className="flex-1 min-h-0 flex flex-col bg-surface lg:border-l border-line p-3 sm:p-5">
            <textarea key={n} lang="en" aria-label={`Bài viết ${names[n]}`} value={answers[n]} onChange={(ev) => draft.setAnswers((all) => all.map((x, i) => (i === n ? ev.target.value : x)))} maxLength={2500} spellCheck={false} autoCorrect="off" autoCapitalize="off" className="ui-input flex-1 min-h-0 w-full resize-none text-[1em] leading-[1.75]" />
            <p className={`mt-2 ${words > 350 ? "text-red-700" : words >= t.min ? "text-emerald-700" : "text-muted"}`}>{words} từ, cần ít nhất {t.min}{words > 350 && ". Bài trên 350 từ AI không chấm được, hãy cắt bớt"}</p>
          </div>
        }
      />
      {pausedAt && (
        <div role="dialog" aria-modal="true" aria-label="Đang tạm dừng" className="absolute inset-0 z-10 bg-background flex flex-col items-center justify-center gap-5 px-5 text-center">
          <p className="ui-serif text-4xl">Đang tạm dừng</p>
          <p className="text-muted">Đồng hồ đã dừng, bài viết được giữ nguyên.</p>
          <button type="button" autoFocus onClick={() => unpause(pausedAt)} className="btn-primary min-h-[46px] px-7 cursor-pointer">Làm tiếp</button>
        </div>
      )}
    </ExamFrame>
  );
}
