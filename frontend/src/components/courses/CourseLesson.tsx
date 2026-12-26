"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { stopLine, useStepProgress } from "@/components/speaking/kit";
import type { CourseLesson as Lesson } from "@/lib/courseLessons/types";
import BlockView from "./LessonBlocks";

const onHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };

/** Khung 1 buổi học: mục lục bước, nội dung bước đang mở, Quay lại / Tiếp. Bước nằm trên #hash nên gửi link thẳng được. */
export default function CourseLesson({ lesson, course, place, next }: { lesson: Lesson; course: { name: string; href: string }; place: string; next?: { title: string; href: string } }) {
  const key = `${lesson.course}/${lesson.slug}`;
  const hash = useSyncExternalStore(onHash, () => window.location.hash.slice(1), () => "");
  const at = Math.max(0, lesson.steps.findIndex((s) => s.id === hash));
  const step = lesson.steps[at];
  const [isDone, markStep] = useStepProgress();
  const top = useRef<HTMLHeadingElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  const last = at === lesson.steps.length - 1;
  const allDone = lesson.steps.every((s) => isDone(key, s.id));

  const go = (i: number) => {
    stopLine();
    window.location.assign(`#${lesson.steps[i].id}`);
    requestAnimationFrame(() => { window.scrollTo({ top: 0 }); top.current?.focus({ preventScroll: true }); });
  };
  useEffect(() => stopLine, []);
  // Điện thoại: kéo hàng bước tới bước đang mở (chỉ cuộn ngang trong hàng, không kéo cả trang)
  useEffect(() => {
    const el = rail.current?.children[at] as HTMLElement | undefined;
    if (el) rail.current?.scrollTo({ left: el.offsetLeft - 20 });
  }, [at]);

  return (
    <div className="bg-background min-h-[calc(100dvh-4rem)]">
      <div className="max-w-[1240px] mx-auto px-5 pt-5 pb-16 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <nav aria-label="Breadcrumb"><Link href={course.href} className="min-h-11 inline-flex items-center font-bold text-primary hover:underline underline-offset-4">{course.name}</Link></nav>
          <p className="text-muted">{place}</p>
          <h1 className="ui-serif mt-1 text-2xl lg:text-[1.75rem]">{lesson.title}</h1>
          <div aria-hidden="true" className="mt-4 flex gap-1">{lesson.steps.map((s, i) => <span key={s.id} className={`h-1.5 flex-1 rounded-full ${isDone(key, s.id) ? "bg-primary" : i === at ? "bg-highlight" : "bg-line-strong"}`} />)}</div>
          <p className="mt-2 text-muted">Đã xong {lesson.steps.filter((s) => isDone(key, s.id)).length}/{lesson.steps.length} bước</p>
          <ol ref={rail} aria-label="Các bước của buổi học" className="relative mt-3 flex lg:flex-col max-lg:gap-1 overflow-x-auto max-lg:-mx-5 max-lg:px-5 max-lg:pb-2 [scrollbar-width:none]">
            {lesson.steps.map((s, i) => (
              <li key={s.id} className="relative shrink-0">
                {i > 0 && <span aria-hidden="true" className={`max-lg:hidden absolute left-[25px] -top-2.5 h-5 w-0.5 ${isDone(key, lesson.steps[i - 1].id) ? "bg-primary" : "bg-line-strong"}`} />}
                <button type="button" onClick={() => go(i)} aria-current={i === at ? "step" : undefined}
                  className={`w-full min-h-[52px] px-3 rounded-2xl flex items-center gap-3 text-left whitespace-nowrap cursor-pointer ${i === at ? "bg-surface shadow-card font-bold" : "hover:bg-primary-soft"}`}>
                  <span aria-hidden="true" className={`relative w-7 h-7 shrink-0 rounded-full grid place-items-center text-sm font-bold ${isDone(key, s.id) ? "bg-primary text-white" : i === at ? "bg-surface ring-2 ring-primary text-primary" : "bg-surface ring-1 ring-line-strong text-muted"}`}>{isDone(key, s.id) ? "✓" : i + 1}</span>
                  <span className="lg:flex-1">{s.name}</span>
                  <span className="font-normal text-muted">{s.minutes}′{isDone(key, s.id) && <span className="sr-only">, đã xong</span>}</span>
                </button>
              </li>
            ))}
          </ol>
        </aside>
        <section aria-labelledby="buoc" className="min-w-0 mt-5 lg:mt-1">
          <h2 id="buoc" ref={top} tabIndex={-1} className="ui-serif text-3xl md:text-[2.6rem] outline-none">{step.name}</h2>
          {at === 0 && <p className="mt-3 text-lg text-muted max-w-[38em]">{lesson.goal}</p>}
          {/* key theo bước: đổi bước là làm lại phần luyện từ đầu, riêng bài có chấm được lưu */}
          <div key={step.id} className="mt-7 space-y-10">
            {step.blocks.map((b, i) => <BlockView key={i} block={b} lesson={lesson} storeKey={`lucy_course_test:${key}`} />)}
          </div>
          <div className="mt-12 pt-5 border-t border-line-strong flex flex-wrap items-center justify-between gap-3">
            {at > 0 ? <button type="button" onClick={() => go(at - 1)} className="btn-ghost min-h-[46px] cursor-pointer">Quay lại</button> : <span />}
            {last
              ? allDone
                ? <p role="status" className="font-bold text-primary">Bạn đã xong phần này. {next ? <Link href={next.href} className="underline underline-offset-4">Học tiếp: {next.title}</Link> : <Link href={course.href} className="underline underline-offset-4">Về đề cương khóa</Link>}</p>
                : <button type="button" onClick={() => markStep(key, step.id)} className="btn-primary min-h-[46px] cursor-pointer">{lesson.steps.length === 2 ? "Xong bài thi" : "Xong buổi học"}</button>
              : <button type="button" onClick={() => { markStep(key, step.id); go(at + 1); }} className="btn-primary min-h-[46px] cursor-pointer">Tiếp: {lesson.steps[at + 1].name}</button>}
          </div>
        </section>
      </div>
    </div>
  );
}
