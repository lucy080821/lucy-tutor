"use client";
import { ALL_COURSES, type Course } from "@/lib/courses";
import { STEPS, moduleTestId } from "@/lib/courseLessons/build";
import { COURSES, nextLesson } from "@/lib/speaking/courses";
import { FINAL_LEVEL, WORK_FINAL, baseHref, baseKey, talkSlug, type BaseModule } from "@/lib/speaking/workBase";
import { IELTS, IELTS_MORE } from "@/lib/speaking/ielts";
import { useChosenCourses, useSpeakingProgress, useStepProgress } from "@/components/speaking/kit";

type Lesson = { key: string; title: string; href: string; level: number; steps: { id: string; name: string }[] };
/** `tests`: khóa điểm của mọi bài kiểm tra (cuối module, cuối khóa), riêng khóa Phát âm chưa có */
type Entry = { info: Course; lessons: Lesson[]; tests?: string[] };

const NO_BASE: BaseModule[] = [];
const SPEAKING = [...Object.values(COURSES), { ...IELTS, id: "ielts", base: NO_BASE }];
// Chỉ dùng tên và slug trong đề cương, không import courseLessons: nội dung bài nặng hàng trăm KB
const SIX = STEPS.map(([id, name]) => ({ id, name }));
const MORE: Lesson[] = IELTS_MORE.flatMap((m, i) => m.lessons.map((l) => ({ key: l.slug, title: l.title, level: 7 + i, href: `${IELTS.path}/${l.slug}`, steps: SIX })));
const ENTRIES: Entry[] = ALL_COURSES.map((info) => {
  const s = SPEAKING.find((c) => c.path === info.href);
  if (s) return {
    info,
    tests: [...s.base.map((m) => m.exam.testId), ...s.levels.map((lv) => `${s.id}-${lv.id}`), ...(s.base.length ? [...s.levels.map((lv) => `${s.id}-${talkSlug(lv.id)}`), WORK_FINAL.testId] : []), ...(s.id === "ielts" ? [] : [`${s.id}-${FINAL_LEVEL}`])],
    lessons: [
      ...s.base.flatMap((m, i) => m.lessons.map((l) => ({ key: baseKey(l.slug), title: l.title, level: i - s.base.length, href: baseHref(l.slug), steps: m.steps }))),
      ...s.lessons.map((l) => ({ key: l.slug, title: l.title, level: l.level, href: `${s.path}/${l.slug}`, steps: s.steps })),
      ...(s.id === "ielts" ? MORE : []),
    ],
  };
  const outline = info.modules.flatMap((m, level) => m.lessons.map((title) => ({ title, level })));
  return { info, tests: info.slug.startsWith("ielts-") ? info.modules.map((_, i) => moduleTestId(info.slug, i + 1)) : undefined, lessons: (info.slugs ?? []).map((slug, i) => ({ key: `${info.slug}/${slug}`, ...outline[i], href: `/khoa-hoc/${info.slug}/${slug}`, steps: SIX })) };
});

/** Buổi đầu của 1 module, hoặc đề thi thử (bài kiểm tra đầu vào dùng để gợi ý chỗ bắt đầu) */
export function startAt(slug: string, level: number | "exam") {
  const e = ENTRIES.find((x) => x.info.slug === slug)!;
  if (level === "exam") return { info: e.info, title: "Thi thử đủ đề", href: slug === "ielts-speaking" ? `${e.info.href}/kiem-tra-noi/thi-thu` : `${e.info.href}/de-thi/thi-thu` };
  const l = e.lessons.find((x) => x.level === level)!;
  return { info: e.info, title: l.title, href: l.href };
}

/** Các khóa của học viên (đã chọn, hoặc đã học dở từ trước) kèm tiến độ, và các khóa chưa chọn. */
export function useCourseRows() {
  const [chosen] = useChosenCourses();
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const rows = ENTRIES.map((e) => {
    const isDone = (l: Lesson) => !!done[l.key] || l.steps.every((s) => stepDone(l.key, s.id));
    const isStarted = (l: Lesson) => l.steps.some((s) => stepDone(l.key, s.id));
    const next = nextLesson(e.lessons, isDone, isStarted);
    const step = next?.steps.find((s) => !stepDone(next.key, s.id));
    return {
      ...e, next, step, isDone, count: e.lessons.filter(isDone).length,
      started: e.lessons.some(isStarted),
      nextHref: next ? `${next.href}${step ? `#${step.id}` : ""}` : e.info.href,
    };
  });
  const isMine = (r: (typeof rows)[number]) => !!chosen[r.info.slug] || r.started;
  return { mine: rows.filter(isMine), others: rows.filter((r) => !isMine(r)).map((r) => r.info) };
}
export type CourseRow = ReturnType<typeof useCourseRows>["mine"][number];
