// Đề cương của cả 7 khóa về cùng 1 dạng, để trang khóa và trang học dùng chung 1 giao diện.
// Có kéo theo nội dung 2 khóa giao tiếp nên chỉ gọi ở server component rồi truyền xuống (dashboard là ngoại lệ).
import { STEPS } from "./courseLessons/build";
import type { NavExam, NavModule, NavStep, Outline } from "./courseProgress";
import { total } from "./courseProgress";
import { ALL_COURSES, type Course } from "./courses";
import { COURSES, moduleNo } from "./speaking/courses";
import { IELTS, IELTS_MORE } from "./speaking/ielts";
import { FINAL_LEVEL, WORK_FINAL, baseHref, baseKey } from "./speaking/workBase";

const SIX: NavStep[] = STEPS.map(([id, name, minutes]) => ({ id, name, minutes }));
const FREE_MODULE = 0;

/** Đề của 3 khóa IELTS ở /de-thi. Số phút chép từ courseExams (file nặng), checkCourses.mjs so lại. */
export const EXAM_MINUTES: Record<string, Record<string, number>> = {
  "ielts-listening": { "thi-thu": 30, "thi-that": 30 },
  "ielts-reading": { "thi-thu": 60, "thi-that": 60 },
  "ielts-writing": { "task-1": 20, "task-2": 40, "thi-thu": 60, "thi-that": 60 },
};
/** Chép từ ieltsTests.ts, checkCourses.mjs so lại */
export const SPEAKING_MINUTES: Record<string, number> = { "part-1": 5, "part-2": 8, "part-3": 6, "thi-thu": 14, "thi-that": 14 };
const FINAL_NOTE: Record<string, [string, string]> = { "thi-thu": ["Đề thi thử", "tạm dừng được, có gợi ý"], "thi-that": ["Đề thi thật", "không tạm dừng, không gợi ý"] };

function outlined(c: Course): Outline {
  const mins = EXAM_MINUTES[c.slug] ?? {};
  const exam = (mode: string, title: string, note: string): NavExam => ({ testId: `${c.slug}-${mode}`, title, note: `${mins[mode]} phút, ${note}`, href: `${c.href}/de-thi/${mode}` });
  let n = 0;
  return {
    slug: c.slug, name: c.name, href: c.href, unit: c.unit ?? "buổi",
    modules: c.modules.map((m, level) => {
      const mode = m.part?.toLowerCase().replace(" ", "-");
      return {
        level, name: m.name, note: m.note, part: m.part, free: level === FREE_MODULE, steps: SIX, minutes: m.minutes ?? total(SIX),
        lessons: m.lessons.map((title) => {
          const slug = c.slugs![n++];
          return { key: `${c.slug}/${slug}`, title, href: `${c.href}/${slug}`, ...(slug.startsWith("kiem-tra-module") && { testId: `${c.slug}-${level + 1}` }) };
        }),
        ...(mode && mins[mode] && c.modules[level + 1]?.part !== m.part && { after: exam(mode, `Kiểm tra ${m.part}`, "AI chấm") }),
      };
    }),
    finals: Object.keys(FINAL_NOTE).filter((k) => mins[k]).map((k) => exam(k, ...FINAL_NOTE[k])),
  };
}

function talking(c: Course, id: "kids" | "work"): Outline {
  const s = COURSES[id];
  const pick = (cls: boolean): NavStep[] => s.steps.map((x) => ({ id: x.id, name: x.name, minutes: cls ? x.minutes : x.self.minutes, tip: cls ? x.tip : x.self.tip }));
  const self = pick(false), classSteps = pick(true);
  return {
    slug: c.slug, name: c.name, href: c.href, unit: "buổi",
    modules: [
      ...s.base.map((m, i): NavModule => ({
        level: i - s.base.length, name: m.name, note: m.desc, steps: m.steps, minutes: total(m.steps),
        lessons: m.lessons.map((l) => ({ key: baseKey(l.slug), title: l.title, href: baseHref(l.slug) })),
        exam: { testId: m.exam.testId, title: m.exam.title, note: m.exam.goal, href: baseHref(m.exam.slug) },
      })),
      ...s.levels.map((lv): NavModule => ({
        level: lv.id, name: lv.name, note: `${lv.grades}. ${lv.desc}`, steps: self, classSteps, minutes: total(self),
        lessons: s.lessons.filter((l) => l.level === lv.id).map((l) => ({ key: l.slug, title: l.title, en: l.en, href: `${s.path}/${l.slug}` })),
        exam: { testId: `${id}-${lv.id}`, title: `Kiểm tra nói Module ${moduleNo(id, lv.id)}`, note: "Khoảng 10 phút, tự nói bằng câu của mình", href: `${s.path}/kiem-tra-noi/${lv.id}` },
      })),
    ],
    finals: s.base.length ? [
      { testId: WORK_FINAL.testId, title: "Phần 1: kiến thức", note: WORK_FINAL.goal, href: baseHref(WORK_FINAL.slug) },
      { testId: `${id}-${FINAL_LEVEL}`, title: "Phần 2: nói", note: "Đọc to, trả lời, xử lý tình huống và tự giới thiệu công ty", href: `${s.path}/kiem-tra-noi/${FINAL_LEVEL}` },
    ] : [],
  };
}

function ielts(c: Course): Outline {
  const exam = (id: string, title: string, note: string): NavExam => ({ testId: `ielts-test-${id}`, title, note: `${SPEAKING_MINUTES[id]} phút, ${note}`, href: `${IELTS.path}/kiem-tra-noi/${id}` });
  const after = (part: number, last: boolean) => (last ? { after: exam(`part-${part}`, `Kiểm tra Part ${part}`, "có band") } : {});
  return {
    slug: c.slug, name: c.name, href: c.href, unit: "bài",
    modules: [
      ...IELTS.levels.map((lv): NavModule => ({
        level: lv.id, name: lv.name, note: lv.desc, part: "Part 1", steps: IELTS.steps, minutes: total(IELTS.steps),
        lessons: IELTS.lessons.filter((l) => l.level === lv.id).map((l) => ({ key: l.slug, title: l.title, en: l.en, href: `${IELTS.path}/${l.slug}`, testId: `ielts-${l.slug}` })),
        exam: { testId: `ielts-${lv.id}`, title: "Thi thử Part 1", note: "5 phút, giám khảo hỏi liên tục, có band", href: `${IELTS.path}/kiem-tra-noi/${lv.id}` },
        ...after(1, lv.id === IELTS.levels.length),
      })),
      ...IELTS_MORE.map((m, i): NavModule => ({
        level: IELTS.levels.length + 1 + i, name: m.name, note: m.desc, part: `Part ${m.part}`, steps: SIX, minutes: total(SIX),
        lessons: m.lessons.map((l) => ({ key: l.slug, title: l.title, href: `${IELTS.path}/${l.slug}` })),
        ...after(m.part, IELTS_MORE[i + 1]?.part !== m.part),
      })),
    ],
    finals: [exam("thi-thu", "Thi thử đủ 3 part", "tạm dừng được"), exam("thi-that", "Thi thật đủ 3 part", "không tạm dừng")],
  };
}

const build = (c: Course) => c.href === COURSES.kids.path ? talking(c, "kids") : c.href === COURSES.work.path ? talking(c, "work") : c.href === IELTS.path ? ielts(c) : outlined(c);
export const OUTLINES = ALL_COURSES.map((info) => ({ info, outline: build(info) }));
export const outlineOf = (slug: string) => OUTLINES.find((x) => x.info.slug === slug)!.outline;
