import type { CourseLesson } from "./types";
import { LISTENING } from "./listening";
import { PRONUNCIATION } from "./pronunciation";
import { PRONUNCIATION_01 } from "./pronunciation-01";
import { READING } from "./reading";
import { READING_01 } from "./reading-01";
import { SPEAKING } from "./speaking";
import { WRITING } from "./writing";

/** Các buổi đã soạn, xếp theo khóa. Buổi nào có ở đây thì trang đề cương tự gắn link. */
export const COURSE_LESSONS: CourseLesson[] = [...LISTENING, READING_01, ...READING, ...WRITING, ...SPEAKING, PRONUNCIATION_01, ...PRONUNCIATION];
export const lessonHref = (l: CourseLesson) => `/khoa-hoc/${l.course}/${l.slug}`;
export const findLesson = (course: string, title: string) => COURSE_LESSONS.find((l) => l.course === course && l.title === title);
