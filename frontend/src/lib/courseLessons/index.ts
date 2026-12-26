import type { CourseLesson } from "./types";
import { LISTENING } from "./listening";
import { PRONUNCIATION } from "./pronunciation";
import { PRONUNCIATION_01 } from "./pronunciation-01";
import { READING } from "./reading";
import { READING_01 } from "./reading-01";
import { WRITING } from "./writing";
import { WORK_FINAL_PAPER } from "./work/final";
import { WORK_GRAMMAR } from "./work/grammar";
import { WORK_PRONUNCIATION } from "./work/pronunciation";
import { WORK_VOCABULARY } from "./work/vocabulary";

/** Các buổi đã soạn, xếp theo khóa. Buổi nào có ở đây thì trang đề cương tự gắn link. */
export const COURSE_LESSONS: CourseLesson[] = [...LISTENING, READING_01, ...READING, ...WRITING, PRONUNCIATION_01, ...PRONUNCIATION, ...WORK_PRONUNCIATION, ...WORK_GRAMMAR, ...WORK_VOCABULARY, WORK_FINAL_PAPER];
export const lessonHref = (l: CourseLesson) => `/khoa-hoc/${l.course}/${l.slug}`;
export const findLesson = (course: string, title: string) => COURSE_LESSONS.find((l) => l.course === course && l.title === title);
