// Hai khóa giao tiếp dùng chung 1 khung buổi học 9 bước (components/speaking). Khác nhau giữa các khóa thì khai báo ở đây.
import { RESCUE_PHRASES, SPEAKING_LESSONS, SPEAKING_LEVELS, SPEAKING_PATH, SPEAKING_STEPS, type SpeakingLesson, type SpeakingStep } from "./lessons";
import { WORK_LESSONS, WORK_LEVELS, WORK_PATH, WORK_RESCUE, WORK_STEPS } from "./work";

export type CourseId = "kids" | "work";
export type SpeakingCourse = {
  id: CourseId;
  path: string;
  /** Tên trên breadcrumb */
  name: string;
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
    lessons: SPEAKING_LESSONS, levels: SPEAKING_LEVELS, steps: SPEAKING_STEPS, rescue: RESCUE_PHRASES,
    maxSeconds: 15, maxChars: 300,
    privacy: "Đừng nói họ tên đầy đủ, trường học, địa chỉ hay số điện thoại với AI.",
    breakGame: "Sau đó một bạn nhìn từ trên màn hình và diễn tả bằng động tác, các bạn khác đoán bằng tiếng Anh.",
    homeworkMessage: (l, url) => `Chào anh/chị, hôm nay con học bài "${l.title}" (${l.en}).\n\nBài về nhà: ${l.homework.task}\n\nAnh/chị giúp con: ${l.homework.parent}\n\nLink luyện tập: ${url}`,
  },
  work: {
    id: "work", path: WORK_PATH, name: "Tiếng Anh giao tiếp cho người đi làm",
    lessons: WORK_LESSONS, levels: WORK_LEVELS, steps: WORK_STEPS, rescue: WORK_RESCUE,
    maxSeconds: 40, maxChars: 600,
    privacy: "Đừng nói tên khách hàng, số liệu nội bộ hay mật khẩu thật với AI.",
    breakGame: "Sau đó một người nhìn từ trên màn hình và giải thích bằng tiếng Anh mà không nói ra từ đó, người khác đoán.",
    homeworkMessage: (l, url) => `Chào bạn, hôm nay mình đã học buổi "${l.title}" (${l.en}).\n\nBài về nhà: ${l.homework.task}\n\nLink tự luyện với AI: ${url}`,
  },
};
