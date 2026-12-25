"use client";
import Link from "next/link";
import { COURSES } from "@/lib/speaking/courses";
import { IELTS, buildExam } from "@/lib/speaking/ielts";
import { LINES, LIVE_EXAMINERS, topicLine } from "@/lib/speaking/ieltsLive";
import { IELTS_TESTS, type Group, type LiveScript } from "@/lib/speaking/ieltsTests";
import { CourseContext, useTestResults } from "./kit";
import IeltsLive from "./IeltsLive";
import LoginGate from "./LoginGate";

type Pool = Record<string, { q: string; vi: string }[]>;
/** Đề của 1 module Part 1: 3 chủ đề bốc ngẫu nhiên */
const moduleScript = (level: number, pool: Pool): LiveScript => {
  const part1: Group[] = [];
  let topic = "";
  for (const { topic: slug, q, vi } of buildExam(pool)) {
    if (slug !== topic) part1.push({ line: topicLine(slug, !topic), items: [] });
    topic = slug;
    part1.at(-1)!.items.push({ q, vi });
  }
  return { ...LIVE_EXAMINERS[level], part1, end: LINES.end };
};

/** `test`: bài kiểm tra cuối phần hoặc đề đủ; không có thì là thi thử của module Part 1 */
export default function IeltsMock({ level = 1, pool = {}, test }: { level?: number; pool?: Pool; test?: string }) {
  const [, saveBand] = useTestResults();
  const fixed = IELTS_TESTS.find((t) => t.id === test);
  return (
    <CourseContext.Provider value={COURSES.work}>
      <LoginGate course="ielts-speaking" what="bài thi nói">
      <IeltsLive script={() => fixed ?? moduleScript(level, pool)} name={fixed?.name ?? LIVE_EXAMINERS[level].name} onGraded={(band) => saveBand(fixed ? `ielts-test-${fixed.id}` : `ielts-${level}`, band, true)}
        after={<Link href={IELTS.path} className="btn-primary px-6 py-2.5">Về lộ trình</Link>} />
      </LoginGate>
    </CourseContext.Provider>
  );
}
