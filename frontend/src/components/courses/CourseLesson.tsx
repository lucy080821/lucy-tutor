"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import LoginGate from "@/components/speaking/LoginGate";
import { ActProvider, stopLine, useActs, useStepProgress, useTestResults } from "@/components/speaking/kit";
import { actsOf, lessonKey, needOf, type CourseLesson as Lesson } from "@/lib/courseLessons/types";
import type { Outline } from "@/lib/courseProgress";
import LearnFrame, { Dot, NextButton, STEP_PAGE, STEP_TITLE, StepBar } from "./LearnFrame";
import BlockView, { EXAM_PASS } from "./LessonBlocks";

const onHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };

/** 1 buổi học của khóa soạn bằng khối (`lib/courseLessons`). Bước nằm trên #hash nên gửi link thẳng được. `free`: học không cần đăng nhập. */
export default function CourseLesson({ lesson, outline, free, next, gate }: { lesson: Lesson; outline: Outline; free?: boolean; /** Bài kiểm tra cuối module: chưa đạt điểm này thì chưa mở module sau */ gate?: { testId: string; no: number }; next?: { title: string; href: string } }) {
  const key = lessonKey(lesson);
  const hash = useSyncExternalStore(onHash, () => window.location.hash.slice(1), () => "");
  const at = Math.max(0, lesson.steps.findIndex((s) => s.id === hash));
  const step = lesson.steps[at];
  const [isDone, markStep] = useStepProgress();
  const top = useRef<HTMLHeadingElement>(null);
  const last = at === lesson.steps.length - 1;
  const todo = lesson.steps.findIndex((s) => !isDone(key, s.id)); // bước chưa xong đầu tiên
  const allDone = todo < 0;
  const [tests] = useTestResults();
  const shut = !!gate && !tests[gate.testId]?.pass;
  const [count, act] = useActs();
  const prefix = `${key}/${step.id}/`;
  // Bước đã xong từ trước thì qua lại tự do
  const need = isDone(key, step.id) ? 0 : needOf(step.blocks.reduce((n, b) => n + actsOf(b), 0));

  const go = (i: number) => {
    stopLine();
    window.location.assign(`#${lesson.steps[i].id}`);
    requestAnimationFrame(() => { window.scrollTo({ top: 0 }); top.current?.focus({ preventScroll: true }); });
  };
  useEffect(() => stopLine, []);

  const body = (
    <section aria-labelledby="buoc" className={STEP_PAGE}>
      <h2 id="buoc" ref={top} tabIndex={-1} className={STEP_TITLE}>{step.name}</h2>
      {at === 0 && <p className="mt-3 text-lg text-muted">{lesson.goal}</p>}
      {/* key theo bước: đổi bước là làm lại phần luyện từ đầu, riêng bài có chấm được lưu */}
      <div key={step.id} className="learn-body w-full mt-6 mb-12 space-y-9">
        {step.blocks.map((b, i) => <ActProvider key={i} value={(x) => act(`${prefix}${i}/${x}`)}><BlockView block={b} lesson={lesson} storeKey={`lucy_course_test:${key}`} /></ActProvider>)}
      </div>
      <StepBar onBack={at > 0 ? () => go(at - 1) : undefined}>
        {shut && step.blocks.some((b) => b.t === "test")
          ? (
            <div className="min-w-0 flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
              <p className="text-muted text-right">Đúng từ {EXAM_PASS}% để mở Module {gate.no + 1}</p>
              <button type="button" disabled className="btn-primary min-h-[46px] disabled:cursor-not-allowed disabled:opacity-50">Tiếp tục Module {gate.no + 1}</button>
            </div>
          )
          : last
          ? allDone
            ? (
              <div className="min-w-0 flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
                <p role="status" className="flex items-center gap-2 font-bold text-emerald-700"><Dot value={1} />Bạn đã xong phần này</p>
                <Link href={next?.href ?? outline.href} className="btn-primary group min-h-[46px] max-w-full gap-3 pr-2">
                  <span className="min-w-0 truncate">{next ? `Học tiếp: ${next.title}` : "Về đề cương khóa"}</span>
                  <span aria-hidden="true" className="w-8 h-8 shrink-0 grid place-items-center rounded-full bg-white/20">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 motion-safe:transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </Link>
              </div>
            )
            : todo < at
              ? <button type="button" onClick={() => go(todo)} className="btn-primary min-h-[46px] cursor-pointer">Học nốt: {lesson.steps[todo].name}</button>
              : <NextButton made={count(prefix)} need={need} onClick={() => markStep(key, step.id)}>{lesson.steps.length === 2 ? "Xong bài thi" : "Xong buổi học"}</NextButton>
          : <NextButton made={count(prefix)} need={need} onClick={() => { markStep(key, step.id); go(at + 1); }}>Tiếp: {lesson.steps[at + 1].name}</NextButton>}
      </StepBar>
    </section>
  );
  return (
    <LearnFrame outline={outline} steps={{ list: lesson.steps, at, go, open: allDone ? undefined : todo }}>
      {free ? body : <LoginGate course={lesson.course} what={`${lesson.steps.length === 2 ? "bài" : "buổi"} “${lesson.title}”`}>{body}</LoginGate>}
    </LearnFrame>
  );
}
