"use client";
import Link from "next/link";
import { STEPS } from "@/lib/courseLessons/build";
import { IELTS, IELTS_MORE, TOPIC_MINUTES } from "@/lib/speaking/ielts";
import { useSpeakingProgress, useStepProgress, useTestResults } from "./kit";
import { StepTick } from "./SpeakingPath";

const H = "ui-section-title text-2xl mb-6";
const ROW = "flex items-center gap-3 rounded-lg px-2 py-2 min-h-12 hover:bg-primary-soft";
type Test = { id: string; title: string; minutes: number; what: string };

/** Lộ trình cả khóa: Part 1 theo chủ đề, Part 2 và 3 theo module, mỗi phần 1 bài kiểm tra, cuối khóa 2 đề đủ. Bài nào cũng vào được. */
export default function IeltsPath({ exams }: { exams: Test[] }) {
  const [tests] = useTestResults();
  const row = (id: string) => {
    const t = exams.find((x) => x.id === id)!, band = tests[`ielts-test-${id}`]?.score;
    return (
      <Link key={id} href={`${IELTS.path}/kiem-tra-noi/${id}`} className="ui-card ui-card-hover mt-4 p-5 flex items-center gap-4">
        <StepTick on={!!band} />
        <span className="min-w-0 flex-1"><b className="block text-lg text-primary">{t.title}</b><span className="text-muted">Khoảng {t.minutes} phút. {t.what}</span></span>
        {band ? <span className="ui-badge shrink-0">Band {band.toFixed(1)}</span> : null}
      </Link>
    );
  };
  return (
    <div className="space-y-14">
      <section aria-labelledby="part-1"><h2 id="part-1" className={H}>Part 1: 6 module, {IELTS.lessons.length} chủ đề</h2><PartOne />{row("part-1")}</section>
      {([2, 3] as const).map((part) => (
        <section key={part} aria-labelledby={`part-${part}`}>
          <h2 id={`part-${part}`} className={H}>Part {part}: 4 module, 12 buổi, mỗi module một bài kiểm tra</h2>
          <More part={part} exams={exams} />{row(`part-${part}`)}
        </section>
      ))}
      <section aria-labelledby="de-du"><h2 id="de-du" className={H}>Đề đủ 3 part cuối khóa</h2>{row("thi-thu")}{row("thi-that")}</section>
    </div>
  );
}

function More({ part, exams }: { part: 2 | 3; exams: Test[] }) {
  const [tests] = useTestResults();
  const [stepDone] = useStepProgress();
  const done = (slug: string) => STEPS.every(([id]) => stepDone(slug, id));
  return (
    <ol className="grid md:grid-cols-2 gap-4">
      {IELTS_MORE.filter((m) => m.part === part).map((m, i) => (
        <li key={m.name} className="ui-card p-5">
          <p className="text-sm font-bold text-muted">Module {i + 1}, xong {m.lessons.filter((l) => done(l.slug)).length}/{m.lessons.length} buổi</p>
          <h3 className="text-xl font-extrabold text-primary mt-1">{m.name}</h3>
          <p className="text-muted mt-1">{m.desc}</p>
          <ul className="mt-3 border-t border-line pt-3">
            {m.lessons.map((l) => <li key={l.slug}><Link href={`${IELTS.path}/${l.slug}`} className={ROW}><StepTick on={done(l.slug)} /><b className="min-w-0 flex-1 text-foreground">{l.title}</b><span className="shrink-0 text-sm text-muted">40 phút</span></Link></li>)}
            {exams.filter((t) => t.id === `part-${part}-${i + 1}`).map((t) => { const band = tests[`ielts-test-${t.id}`]?.score; return <li key={t.id}><Link href={`${IELTS.path}/kiem-tra-noi/${t.id}`} className={ROW}><StepTick on={!!band} /><b className="min-w-0 flex-1 text-primary">{t.title}</b><span className="shrink-0 text-sm text-muted">{band ? `Band ${band.toFixed(1)}` : `${t.minutes} phút`}</span></Link></li>; })}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/** Part 1: 6 module, mỗi module 7 chủ đề + thi thử */
function PartOne() {
  const { lessons, levels, path, steps } = IELTS;
  const [done] = useSpeakingProgress();
  const [stepDone] = useStepProgress();
  const [tests] = useTestResults();
  const count = lessons.filter((l) => done[l.slug]).length;
  const started = lessons.some((l) => steps.some((s) => stepDone(l.slug, s.id)));
  const nextUp = lessons.find((l) => !done[l.slug]);
  return (
    <div>
      <section aria-labelledby="hoc-tiep" className="ui-card mb-4 p-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 id="hoc-tiep" className="text-xl font-bold text-foreground">{!nextUp ? "Bạn đã xong Part 1, sang Part 2 thôi" : started ? `Chủ đề tiếp theo: ${nextUp.title}` : "Bắt đầu từ Module 1"}</h3>
          <p className="text-muted">{started ? `Đã xong ${count}/${lessons.length} chủ đề.` : `Mỗi chủ đề khoảng ${TOPIC_MINUTES} phút. Mỗi ngày 2 chủ đề thì xong trong 3 tuần.`}</p>
        </div>
        {nextUp && <Link href={`${path}/${nextUp.slug}`} className="btn-primary px-5 py-2.5">{started ? "Học tiếp" : "Vào chủ đề 1"}</Link>}
      </section>
      <ol className="space-y-4">
        {levels.map((lv) => {
          const own = lessons.filter((l) => l.level === lv.id);
          const mock = tests[`ielts-${lv.id}`]?.score;
          return (
            <li key={lv.id}>
              <details className="group ui-card" open={lv.id === (nextUp?.level ?? 1)}>
                <summary className="p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-start justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-muted">Module {lv.id} · xong {own.filter((l) => done[l.slug]).length}/{own.length} chủ đề</span>
                    <h3 className="text-xl font-extrabold text-primary mt-1">{lv.name}</h3>
                    <span className="block text-muted mt-1">{lv.desc}</span>
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6 shrink-0 text-primary transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
                </summary>
                <ul className="border-t border-line p-3 sm:p-5 grid sm:grid-cols-2 gap-x-6">
                  {own.map((l) => {
                    const band = tests[`ielts-${l.slug}`]?.score;
                    return (
                      <li key={l.slug}>
                        <Link href={`${path}/${l.slug}`} className={ROW}>
                          <StepTick on={!!done[l.slug]} />
                          <span className="min-w-0 flex-1"><b className="block text-foreground">{l.title}</b><span className="text-sm text-muted" lang="en">{l.en}</span></span>
                          {band ? <span className="ui-badge shrink-0">Band {band.toFixed(1)}</span> : null}
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link href={`${path}/kiem-tra-noi/${lv.id}`} className={ROW}>
                      <StepTick on={!!mock} />
                      <span className="min-w-0 flex-1"><b className="block text-primary">Thi thử Part 1</b><span className="text-sm text-muted">Giám khảo hỏi liên tục 5 phút, có band</span></span>
                      {mock ? <span className="ui-badge shrink-0">Band {mock.toFixed(1)}</span> : null}
                    </Link>
                  </li>
                </ul>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
