import { lessonKey, type CourseLesson } from "./types";
import { LISTENING_2 } from "./listening-2";
import { LISTENING_3 } from "./listening-3";
import { LISTENING } from "./listening";
import { PRONUNCIATION } from "./pronunciation";
import { PRONUNCIATION_00 } from "./pronunciation-00";
import { PRONUNCIATION_01 } from "./pronunciation-01";
import { PRONUNCIATION_2 } from "./pronunciation-2";
import { PRONUNCIATION_3 } from "./pronunciation-3";
import { PRONUNCIATION_STRESS } from "./pronunciation-stress";
import { READING } from "./reading";
import { READING_01 } from "./reading-01";
import { READING_2 } from "./reading-2";
import { READING_3 } from "./reading-3";
import { READING_4 } from "./reading-4";
import { LISTENING_TESTS } from "./listening-tests";
import { READING_TESTS } from "./reading-tests";
import { WRITING_TESTS } from "./writing-tests";
import { moduleTestSlug } from "./build";
import { SPEAKING_2 } from "./speaking-2";
import { SPEAKING_3 } from "./speaking-3";
import { WRITING } from "./writing";
import { WRITING_2 } from "./writing-2";
import { WRITING_3 } from "./writing-3";
import { WORK_FINAL_PAPER } from "./work/final";
import { WORK_GRAMMAR } from "./work/grammar";
import { WORK_IDEAS } from "./work/ideas";
import { WORK_INTRO } from "./work/intro";
import { WORK_PRONUNCIATION } from "./work/pronunciation";
import { WORK_VOCABULARY } from "./work/vocabulary";

/** Các buổi đã soạn, xếp theo khóa. Buổi nào có ở đây thì trang đề cương tự gắn link. */
export const COURSE_LESSONS: CourseLesson[] = [...LISTENING, ...LISTENING_2, ...LISTENING_3, READING_01, ...READING, ...READING_2, ...READING_3, ...READING_4, ...WRITING, ...WRITING_2, ...WRITING_3, ...SPEAKING_2, ...SPEAKING_3, PRONUNCIATION_00, PRONUNCIATION_01, ...PRONUNCIATION, ...PRONUNCIATION_2, ...PRONUNCIATION_STRESS, ...PRONUNCIATION_3, ...WORK_PRONUNCIATION, ...WORK_GRAMMAR, ...WORK_VOCABULARY, ...WORK_INTRO, ...WORK_IDEAS, WORK_FINAL_PAPER];
/** Bài kiểm tra cuối module của 3 khóa IELTS nghe, đọc, viết: bài thứ n ↔ module n */
export const MODULE_TESTS: CourseLesson[] = [...LISTENING_TESTS, ...READING_TESTS, ...WRITING_TESTS];
export const findModuleTest = (course: string, n: number) => MODULE_TESTS.find((l) => l.course === course && l.slug === moduleTestSlug(n));
export const lessonHref = (l: CourseLesson) => `/${l.course === "ielts-speaking" ? "ielts-speaking" : "khoa-hoc"}/${lessonKey(l)}`;
export const findLesson = (course: string, title: string) => COURSE_LESSONS.find((l) => l.course === course && l.title === title);
