import { lessonKey, type CourseLesson } from "./types";
import { LISTENING_2 } from "./listening-2";
import { LISTENING_3 } from "./listening-3";
import { LISTENING } from "./listening";
import { PRONUNCIATION_00 } from "./pronunciation-00";
import { PRONUNCIATION_2 } from "./pronunciation-2";
import { PRONUNCIATION_3 } from "./pronunciation-3";
import { CONSONANT_LESSONS } from "./pronunciation-consonants";
import { VOWEL_LESSONS } from "./pronunciation-vowels";
import { READING } from "./reading";
import { READING_01 } from "./reading-01";
import { READING_2 } from "./reading-2";
import { READING_3 } from "./reading-3";
import { READING_4 } from "./reading-4";
import { SPEAKING_2 } from "./speaking-2";
import { SPEAKING_3 } from "./speaking-3";
import { WRITING } from "./writing";
import { WRITING_2 } from "./writing-2";
import { WRITING_3 } from "./writing-3";
import { WORK_FINAL_PAPER } from "./work/final";
import { WORK_GRAMMAR } from "./work/grammar";
import { WORK_PRONUNCIATION } from "./work/pronunciation";
import { WORK_VOCABULARY } from "./work/vocabulary";

/** Các buổi đã soạn, xếp theo khóa. Buổi nào có ở đây thì trang đề cương tự gắn link. */
export const COURSE_LESSONS: CourseLesson[] = [...LISTENING, ...LISTENING_2, ...LISTENING_3, READING_01, ...READING, ...READING_2, ...READING_3, ...READING_4, ...WRITING, ...WRITING_2, ...WRITING_3, ...SPEAKING_2, ...SPEAKING_3, ...PRONUNCIATION_00, ...VOWEL_LESSONS, ...CONSONANT_LESSONS, ...PRONUNCIATION_2, ...PRONUNCIATION_3, ...WORK_PRONUNCIATION, ...WORK_GRAMMAR, ...WORK_VOCABULARY, WORK_FINAL_PAPER];
export const lessonHref = (l: CourseLesson) => `/${l.course === "ielts-speaking" ? "ielts-speaking" : "khoa-hoc"}/${lessonKey(l)}`;
export const findLesson = (course: string, title: string) => COURSE_LESSONS.find((l) => l.course === course && l.title === title);
