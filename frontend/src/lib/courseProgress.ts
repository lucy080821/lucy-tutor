// Kiểu dữ liệu của đề cương + cách tính tiến độ. File nhẹ để component dùng được mà không kéo theo nội dung bài học;
// dữ liệu dựng ở courseNav.ts.
export type NavStep = { id: string; name: string; minutes: number; tip?: string };
export type NavLesson = {
  /** Khóa lưu tiến độ */
  key: string; title: string; en?: string; href: string;
  /** Khóa điểm trong lucy_speaking_tests, nếu buổi có điểm */
  testId?: string;
};
export type NavExam = { testId: string; title: string; note: string; href: string };
export type NavModule = {
  /** Số module dùng trong useCourseRows và placement.ts, khác số hiện trên màn hình (thứ tự trong khóa) */
  level: number;
  name: string; note: string; part?: string;
  lessons: NavLesson[]; steps: NavStep[]; minutes: number;
  /** Các bước khi học với giáo viên (12 buổi tình huống của 2 khóa giao tiếp) */
  classSteps?: NavStep[];
  /** Vào học không cần tài khoản */
  free?: boolean;
  /** Bài thi cuối module; `after`: bài kiểm tra cuối phần (Part 1, Task 1), đứng sau module cuối của phần */
  exam?: NavExam; after?: NavExam;
};
export type Outline = { slug: string; name: string; href: string; unit: string; modules: NavModule[]; finals: NavExam[] };
export type Score = { score: number; pass: boolean };

export const total = (steps: NavStep[]) => steps.reduce((t, s) => t + s.minutes, 0);
export const duration = (minutes: number) => [Math.floor(minutes / 60) && `${Math.floor(minutes / 60)} giờ`, minutes % 60 && `${minutes % 60} phút`].filter(Boolean).join(" ");
/** Điểm IELTS lưu dạng band 0–9, các bài khác /100 */
export const scoreText = (testId: string | undefined, r?: Score) => !r ? "" : testId?.startsWith("ielts-") ? `Band ${r.score.toFixed(1)}` : `${r.pass ? "Đạt" : "Chưa đạt"}, cao nhất ${r.score}/100`;

/** Buổi nên học tiếp: buổi chưa xong đầu tiên tính từ buổi đã bắt đầu sớm nhất, nên người học dở phần sau không bị kéo về đầu khóa. */
export function nextLesson<T>(lessons: T[], isDone: (l: T) => boolean, isStarted: (l: T) => boolean): T | undefined {
  const from = Math.max(0, lessons.findIndex(isStarted));
  return lessons.slice(from).find((l) => !isDone(l)) ?? lessons.find((l) => !isDone(l));
}

export function progressOf(modules: NavModule[], done: Record<string, number>, stepDone: (key: string, step: string) => boolean) {
  const lessons = modules.flatMap((m) => m.lessons.map((l) => ({ ...l, level: m.level, steps: m.steps })));
  type L = (typeof lessons)[number];
  const isDone = (l: L) => !!done[l.key] || l.steps.every((s) => stepDone(l.key, s.id));
  const isStarted = (l: L) => l.steps.some((s) => stepDone(l.key, s.id));
  return { lessons, isDone, isStarted, count: lessons.filter(isDone).length, started: lessons.some(isStarted), next: nextLesson(lessons, isDone, isStarted) };
}
