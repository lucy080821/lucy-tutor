"use client";
import { ALL_COURSES, type Course } from "@/lib/courses";
import { COURSE_LESSONS } from "@/lib/courseLessons";
import { COURSES } from "@/lib/speaking/courses";
import { IELTS } from "@/lib/speaking/ielts";
import { useChosenCourses, useSpeakingProgress, useStepProgress } from "@/components/speaking/kit";

type Lesson = { key: string; title: string; href: string; level: number; steps: { id: string; name: string }[] };
/** `testId`: tiền tố bài kiểm tra cuối module, chỉ có ở 3 khóa nói */
type Entry = { info: Course; lessons: Lesson[]; testId?: string };

const SPEAKING = [...Object.values(COURSES), { ...IELTS, id: "ielts" }];
const ENTRIES: Entry[] = ALL_COURSES.map((info) => {
  const s = SPEAKING.find((c) => c.path === info.href);
  if (s) return { info, testId: s.id, lessons: s.lessons.map((l) => ({ key: l.slug, title: l.title, level: l.level, href: `${s.path}/${l.slug}`, steps: s.steps })) };
  return { info, lessons: COURSE_LESSONS.filter((l) => l.course === info.slug).map((l) => ({ key: `${l.course}/${l.slug}`, title: l.title, level: 1, href: `/khoa-hoc/${l.course}/${l.slug}`, steps: l.steps })) };
});

/** Các khóa của học viên (đã chọn, hoặc đã học dở từ trước) kèm tiến độ, và các khóa chưa chọn. */
export function useCourseRows() {
  const [chosen] = useChosenCourses();
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const rows = ENTRIES.map((e) => {
    const isDone = (l: Lesson) => !!done[l.key] || l.steps.every((s) => stepDone(l.key, s.id));
    const next = e.lessons.find((l) => !isDone(l));
    const step = next?.steps.find((s) => !stepDone(next.key, s.id));
    return {
      ...e, next, step, isDone, count: e.lessons.filter(isDone).length,
      started: e.lessons.some((l) => l.steps.some((s) => stepDone(l.key, s.id))),
      nextHref: next ? `${next.href}${step ? `#${step.id}` : ""}` : e.info.href,
    };
  });
  const isMine = (r: (typeof rows)[number]) => !!chosen[r.info.slug] || r.started;
  return { mine: rows.filter(isMine), others: rows.filter((r) => !isMine(r)).map((r) => r.info) };
}
export type CourseRow = ReturnType<typeof useCourseRows>["mine"][number];
