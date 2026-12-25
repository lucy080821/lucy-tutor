import { LISTENING_EXAMS } from "./listening";
import { READING_EXAMS } from "./reading";
import type { CourseExam } from "./types";
import { WRITING_EXAMS } from "./writing";

export const COURSE_EXAMS: CourseExam[] = [...LISTENING_EXAMS, ...READING_EXAMS];
export const ALL_EXAMS = [...COURSE_EXAMS, ...WRITING_EXAMS];
export const examHref = (e: { course: string; mode: string }) => `/khoa-hoc/${e.course}/de-thi/${e.mode}`;
