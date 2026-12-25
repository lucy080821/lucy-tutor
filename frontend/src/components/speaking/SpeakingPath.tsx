"use client";
import Link from "next/link";
import { LESSON_MINUTES, SELF_MINUTES } from "@/lib/speaking/lessons";
import { COURSES, type CourseId } from "@/lib/speaking/courses";
import { useSpeakingProgress, useStepProgress, useStudyMode, useTestResults } from "./kit";

/** Lộ trình theo module: mở module → thấy các buổi, mở buổi → thấy 9 bước. Buổi nào cũng vào được, nút "Học tiếp" gợi ý thứ tự. */
export default function SpeakingPath({ course }: { course: CourseId }) {
  const { lessons, levels, path, steps } = COURSES[course];
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const [mode] = useStudyMode();
  const [tests] = useTestResults();
  const nextUp = lessons.find((l) => !done[l.slug]);
  const count = lessons.filter((l) => done[l.slug]).length;
  const started = lessons.some((l) => steps.some((s) => stepDone(l.slug, s.id)));

  return (
    <div>
      {started && nextUp && (
        <div className="ui-card p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-bold text-foreground">Đã xong {count}/{lessons.length} buổi.</p>
          <Link href={`${path}/${nextUp.slug}`} className="btn-primary px-5 py-2.5">Học tiếp: {nextUp.title}</Link>
        </div>
      )}
      <ol className="space-y-4">
        {levels.map((lv) => {
          const own = lessons.filter((l) => l.level === lv.id);
          const ticks = own.reduce((t, l) => t + steps.filter((s) => stepDone(l.slug, s.id)).length, 0);
          const percent = Math.floor(((ticks + (tests[`${course}-${lv.id}`]?.pass ? 1 : 0)) / (own.length * steps.length + 1)) * 100);
          return (
            <li key={lv.id}>
              <details className="group ui-card" open={lv.id === (nextUp?.level ?? 1)}>
                <summary className="p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-start justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-muted">Module {lv.id} · {own.length} buổi × {mode === "self" ? SELF_MINUTES : LESSON_MINUTES} phút + kiểm tra nói</span>
                    <h3 className="text-xl font-extrabold text-primary mt-1">{lv.name} <span className="ui-badge align-middle ml-1">{lv.grades}</span></h3>
                    <span className="block text-muted mt-1">{lv.desc}</span>
                    {percent > 0 && (
                      <span className="mt-3 flex items-center gap-3 text-sm font-bold text-foreground">
                        <span aria-hidden="true" className="block h-2 w-40 rounded-full bg-primary-soft overflow-hidden"><span className="block h-full bg-primary" style={{ width: `${percent}%` }} /></span>
                        Đã học {percent}%
                      </span>
                    )}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-primary transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
                </summary>
                <ul className="border-t border-line divide-y divide-line px-5">
                  {own.map((l) => {
                    const n = steps.filter((s) => stepDone(l.slug, s.id)).length;
                    return (
                      <li key={l.slug} className="py-4">
                        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-muted">Buổi {lessons.indexOf(l) + 1}{done[l.slug] ? <span className="text-emerald-700"> · ✓ Đã xong, {done[l.slug]}/3 sao</span> : n > 0 && ` · ${n}/${steps.length} bước`}</p>
                            <Link href={`${path}/${l.slug}`} className="text-lg font-extrabold text-primary hover:underline">{l.title}</Link>
                            <p className="text-sm font-bold text-foreground" lang="en">{l.en}</p>
                            <p className="text-sm text-muted mt-1">{l.goal}</p>
                          </div>
                          <Link href={`${path}/${l.slug}`} aria-label={`Vào buổi ${l.title}`} className={`${l === nextUp ? "btn-primary" : "btn-outline bg-white"} shrink-0 px-5 py-2 min-h-10 text-sm`}>{done[l.slug] ? "Học lại" : n > 0 ? "Học tiếp" : "Bắt đầu"}</Link>
                        </div>
                        <details className="mt-1">
                          <summary className="py-2 text-sm font-bold text-primary cursor-pointer">Xem {steps.length} bước</summary>
                          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
                            {steps.map((s) => (
                              <li key={s.id}>
                                <Link href={`${path}/${l.slug}#${s.id}`} className="flex items-center gap-2 min-h-10 text-sm hover:text-primary">
                                  <StepTick on={stepDone(l.slug, s.id)} />{s.name}
                                  <span className="ml-auto text-muted">{mode === "self" ? s.self.minutes : s.minutes} phút</span>
                                </Link>
                              </li>
                            ))}
                          </ol>
                        </details>
                      </li>
                    );
                  })}
                  <li className="py-4 flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-muted">Cuối module<TestScore result={tests[`${course}-${lv.id}`]} /></p>
                      <Link href={`${path}/kiem-tra-noi/${lv.id}`} className="text-lg font-extrabold text-primary hover:underline">Kiểm tra nói Module {lv.id}</Link>
                      <p className="text-sm text-muted mt-1">Đọc 4 câu khó, trả lời, xử lý tình huống và tự nói một chủ đề. Khoảng 10 phút.</p>
                    </div>
                    <Link href={`${path}/kiem-tra-noi/${lv.id}`} aria-label={`Vào kiểm tra nói Module ${lv.id}`} className="btn-outline bg-white shrink-0 px-5 py-2 min-h-10 text-sm">{tests[`${course}-${lv.id}`] ? "Thi lại" : "Làm bài"}</Link>
                  </li>
                </ul>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function TestScore({ result }: { result?: { score: number; pass: boolean } }) {
  if (!result) return null;
  return <span className={result.pass ? "text-emerald-700" : "text-amber-700"}> · {result.pass ? "✓ Đạt" : "Chưa đạt"}, cao nhất {result.score}/100</span>;
}

export function StepTick({ on }: { on: boolean }) {
  return (
    <span className={`w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center text-xs font-bold ${on ? "bg-emerald-600 border-emerald-600 text-white" : "border-line-strong"}`}>
      {on && <><span aria-hidden="true">✓</span><span className="sr-only">Đã xong</span></>}
    </span>
  );
}

/** Mục lục khóa cạnh buổi học (chỉ máy tính; điện thoại dùng hàng bước cuộn ngang). */
export function CourseOutline({ course, slug, step, onStep }: { course: CourseId; slug: string; step: number; onStep: (i: number) => void }) {
  const { lessons, levels, path, steps } = COURSES[course];
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const [mode] = useStudyMode();
  const [tests] = useTestResults();
  const level = lessons.find((l) => l.slug === slug)?.level;
  return (
    <nav aria-label="Nội dung khóa học" className="hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto ui-card p-3 text-sm">
      {levels.map((lv) => (
        <details key={lv.id} open={lv.id === level}>
          <summary className="px-2 py-2.5 cursor-pointer font-extrabold text-primary">Module {lv.id}: {lv.name}</summary>
          <ul className="pb-2">
            {lessons.map((l, i) => l.level === lv.id && (
              <li key={l.slug}>
                <Link href={`${path}/${l.slug}`} aria-current={l.slug === slug ? "page" : undefined}
                  className={`flex items-start gap-2 rounded-lg px-2 py-2 hover:bg-primary-soft ${l.slug === slug ? "font-bold text-primary" : "text-foreground"}`}>
                  <StepTick on={!!done[l.slug]} /><span>{i + 1}. {l.title}</span>
                </Link>
                {l.slug === slug && (
                  <ol className="ml-4 border-l border-line pl-2">
                    {steps.map((s, k) => (
                      <li key={s.id}>
                        <button type="button" onClick={() => onStep(k)} aria-current={k === step ? "step" : undefined}
                          className={`w-full flex items-center gap-2 rounded-lg px-2 py-2 text-left cursor-pointer ${k === step ? "bg-primary-soft font-bold text-primary" : "hover:bg-primary-soft"}`}>
                          <StepTick on={stepDone(slug, s.id)} />{s.name}
                          <span className="ml-auto shrink-0 text-xs text-muted">{mode === "self" ? s.self.minutes : s.minutes} phút</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
            <li>
              <Link href={`${path}/kiem-tra-noi/${lv.id}`} className="flex items-start gap-2 rounded-lg px-2 py-2 hover:bg-primary-soft text-foreground">
                <StepTick on={!!tests[`${course}-${lv.id}`]?.pass} /><span>Kiểm tra nói</span>
              </Link>
            </li>
          </ul>
        </details>
      ))}
    </nav>
  );
}
