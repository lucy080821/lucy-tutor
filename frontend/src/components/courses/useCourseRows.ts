"use client";
import { OUTLINES } from "@/lib/courseNav";
import { progressOf } from "@/lib/courseProgress";
import { useChosenCourses, useSpeakingProgress, useStepProgress } from "@/components/speaking/kit";

const SPOKEN = ["ielts-speaking", "giao-tiep-nguoi-di-lam", "giao-tiep-hoc-sinh"];

/** Buổi đầu của 1 module, hoặc đề thi thử (bài kiểm tra đầu vào dùng để gợi ý chỗ bắt đầu) */
export function startAt(slug: string, level: number | "exam") {
  const { info, outline } = OUTLINES.find((x) => x.info.slug === slug)!;
  if (level === "exam") return { info, title: "Thi thử đủ đề", href: outline.finals[0].href };
  const l = outline.modules.find((m) => m.level === level)!.lessons[0];
  return { info, title: l.title, href: l.href };
}

/** Các khóa của học viên (đã chọn, hoặc đã học dở từ trước) kèm tiến độ, và các khóa chưa chọn. */
export function useCourseRows() {
  const [chosen] = useChosenCourses();
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const rows = OUTLINES.map(({ info, outline }) => {
    const p = progressOf(outline.modules, done, stepDone);
    const step = p.next?.steps.find((s) => !stepDone(p.next!.key, s.id));
    return {
      info, ...p, step,
      /** Khóa điểm của bài kiểm tra cuối module, cuối khóa; chỉ dùng cho 3 khóa nói */
      tests: SPOKEN.includes(info.slug) ? [...outline.modules.flatMap((m) => m.exam?.testId ?? []), ...(info.slug === "ielts-speaking" ? [] : outline.finals.map((e) => e.testId))] : undefined,
      nextHref: p.next ? `${p.next.href}${step ? `#${step.id}` : ""}` : info.href,
    };
  });
  const isMine = (r: (typeof rows)[number]) => !!chosen[r.info.slug] || r.started;
  return { mine: rows.filter(isMine), others: rows.filter((r) => !isMine(r)).map((r) => r.info) };
}
export type CourseRow = ReturnType<typeof useCourseRows>["mine"][number];
