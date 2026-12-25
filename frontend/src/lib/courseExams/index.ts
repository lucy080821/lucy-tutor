import { READING_EXAMS } from "./reading";
import type { CourseExam } from "./types";

export const COURSE_EXAMS: CourseExam[] = [...READING_EXAMS];
export const examHref = (e: { course: string; mode: string }) => `/khoa-hoc/${e.course}/de-thi/${e.mode}`;
