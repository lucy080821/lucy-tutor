"use client";
import Link from "next/link";
import { IELTS, TOPIC_MINUTES } from "@/lib/speaking/ielts";
import { useSpeakingProgress, useStepProgress, useTestResults } from "./kit";
import { StepTick } from "./SpeakingPath";

/** Lộ trình Part 1: 6 module, mỗi module 7 chủ đề + thi thử. Chủ đề nào cũng vào được. */
export default function IeltsPath() {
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
          <h3 id="hoc-tiep" className="text-xl font-bold text-foreground">{!nextUp ? "Bạn đã xong Part 1" : started ? `Chủ đề tiếp theo: ${nextUp.title}` : "Bắt đầu từ Module 1"}</h3>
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
                        <Link href={`${path}/${l.slug}`} className="flex items-center gap-3 rounded-lg px-2 py-2 min-h-12 hover:bg-primary-soft">
                          <StepTick on={!!done[l.slug]} />
                          <span className="min-w-0 flex-1"><b className="block text-foreground">{l.title}</b><span className="text-sm text-muted" lang="en">{l.en}</span></span>
                          {band ? <span className="ui-badge shrink-0">Band {band.toFixed(1)}</span> : null}
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link href={`${path}/kiem-tra-noi/${lv.id}`} className="flex items-center gap-3 rounded-lg px-2 py-2 min-h-12 hover:bg-primary-soft">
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
