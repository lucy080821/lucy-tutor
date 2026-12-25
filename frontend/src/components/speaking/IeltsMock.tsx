"use client";
import Link from "next/link";
import { COURSES } from "@/lib/speaking/courses";
import { IELTS } from "@/lib/speaking/ielts";
import { CourseContext, useTestResults } from "./kit";
import IeltsExam from "./IeltsExam";
import LoginGate from "./LoginGate";

export default function IeltsMock({ level, pool }: { level: number; pool: Record<string, { q: string; vi: string }[]> }) {
  const [, saveBand] = useTestResults();
  return (
    <CourseContext.Provider value={COURSES.work}>
      <LoginGate what="bài thi thử">
      <IeltsExam id={`thi-thu-${level}`} pool={pool} onGraded={(band) => saveBand(`ielts-${level}`, band, true)}
        after={<Link href={IELTS.path} className="btn-primary px-6 py-2.5">Về lộ trình</Link>} />
      </LoginGate>
    </CourseContext.Provider>
  );
}
