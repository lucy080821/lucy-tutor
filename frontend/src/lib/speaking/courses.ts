// Hai khóa giao tiếp dùng chung 1 khung buổi học 9 bước (components/speaking). Khác nhau giữa các khóa thì khai báo ở đây.
import { RESCUE_PHRASES, SPEAKING_LESSONS, SPEAKING_LEVELS, SPEAKING_PATH, SPEAKING_STEPS, type SpeakingLesson, type SpeakingStep } from "./lessons";
import { WORK_LESSONS, WORK_LEVELS, WORK_PATH, WORK_RESCUE, WORK_STEPS } from "./work";
import { WORK_BASE, type BaseModule } from "./workBase";

export type CourseId = "kids" | "work";
export type SpeakingCourse = {
  id: CourseId;
  path: string;
  /** Tên trên breadcrumb */
  name: string;
  /** Các module nền tảng học trước (chỉ khóa người đi làm). Buổi và module của `lessons`/`levels` đánh số nối tiếp. */
  base: BaseModule[];
  lessons: SpeakingLesson[];
  levels: readonly { id: number; name: string; grades: string; desc: string }[];
  steps: SpeakingStep[];
  rescue: { en: string; vi: string }[];
  /** Giới hạn 1 lượt nói; maxChars phải khớp backend (speakingKids.routes.js) */
  maxSeconds: number;
  maxChars: number;
  privacy: string;
  /** Trò giữa giờ khi học với giáo viên */
  breakGame: string;
  homeworkMessage: (l: SpeakingLesson, url: string) => string;
};

export const COURSES: Record<CourseId, SpeakingCourse> = {
  kids: {
    id: "kids", path: SPEAKING_PATH, name: "Tiếng Anh giao tiếp cho học sinh",
    base: [], lessons: SPEAKING_LESSONS, levels: SPEAKING_LEVELS, steps: SPEAKING_STEPS, rescue: RESCUE_PHRASES,
    maxSeconds: 15, maxChars: 300,
    privacy: "Đừng nói họ tên đầy đủ, trường học, địa chỉ hay số điện thoại với AI.",
    breakGame: "Sau đó một bạn nhìn từ trên màn hình và diễn tả bằng động tác, các bạn khác đoán bằng tiếng Anh.",
    homeworkMessage: (l, url) => `Chào anh/chị, hôm nay con học bài "${l.title}" (${l.en}).\n\nBài về nhà: ${l.homework.task}\n\nAnh/chị giúp con: ${l.homework.parent}\n\nLink luyện tập: ${url}`,
  },
  work: {
    id: "work", path: WORK_PATH, name: "Tiếng Anh giao tiếp cho người đi làm",
    base: WORK_BASE, lessons: WORK_LESSONS, levels: WORK_LEVELS, steps: WORK_STEPS, rescue: WORK_RESCUE,
    maxSeconds: 40, maxChars: 600,
    privacy: "Đừng nói tên khách hàng, số liệu nội bộ hay mật khẩu thật với AI.",
    breakGame: "Sau đó một người nhìn từ trên màn hình và giải thích bằng tiếng Anh mà không nói ra từ đó, người khác đoán.",
    homeworkMessage: (l, url) => `Chào bạn, hôm nay mình đã học buổi "${l.title}" (${l.en}).\n\nBài về nhà: ${l.homework.task}\n\nLink tự luyện với AI: ${url}`,
  },
};

/** Số hiện trên màn hình. `level` và slug trong link, điểm thi giữ nguyên để không mất tiến độ cũ. */
export const moduleNo = (id: CourseId, level: number) => COURSES[id].base.length + level;
export const lessonNo = (id: CourseId, slug: string) => COURSES[id].base.reduce((n, m) => n + m.lessons.length, 0) + COURSES[id].lessons.findIndex((l) => l.slug === slug) + 1;
/** Buổi nên học tiếp: buổi chưa xong đầu tiên tính từ buổi đã bắt đầu sớm nhất, nên người học dở phần sau không bị kéo về đầu khóa. */
export function nextLesson<T>(lessons: T[], isDone: (l: T) => boolean, isStarted: (l: T) => boolean): T | undefined {
  const from = Math.max(0, lessons.findIndex(isStarted));
  return lessons.slice(from).find((l) => !isDone(l)) ?? lessons.find((l) => !isDone(l));
}
