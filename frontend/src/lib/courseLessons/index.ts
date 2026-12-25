import type { CourseLesson } from "./types";
import { READING_01 } from "./reading-01";
import { PRONUNCIATION_01 } from "./pronunciation-01";

/** Các buổi đã soạn. Buổi nào có ở đây thì trang đề cương tự gắn link "Học thử". */
export const COURSE_LESSONS: CourseLesson[] = [READING_01, PRONUNCIATION_01];
export const lessonHref = (l: CourseLesson) => `/khoa-hoc/${l.course}/${l.slug}`;
export const findLesson = (course: string, title: string) => COURSE_LESSONS.find((l) => l.course === course && l.title === title);
