"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { COURSES } from "@/lib/speaking/courses";
import { IELTS, TOPIC_MINUTES, examinerOf, type IeltsTopic as Topic } from "@/lib/speaking/ielts";
import type { IeltsTopicContent } from "@/lib/speaking/ieltsPart1";
import type { Voice } from "@/lib/speaking/voices";
import { AccentTag, CourseContext, PlayButton, PracticeLine, stopLine, useSpeakingProgress, useStepProgress, useStored, useTestResults } from "./kit";
import { CourseFrame } from "./SpeakingPath";
import IeltsExam from "./IeltsExam";
import LoginGate from "./LoginGate";

const onHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };
const STARS = (band: number) => (band >= 7 ? 3 : band >= 6 ? 2 : 1);

export default function IeltsTopic({ topic, content, next, children }: { topic: Topic; content: IeltsTopicContent; next: { href: string; title: string }; children: ReactNode }) {
  const { steps } = IELTS;
  const hash = useSyncExternalStore(onHash, () => window.location.hash.slice(1), () => "");
  const step = Math.max(0, steps.findIndex((s) => s.id === hash));
  const [, saveDone] = useSpeakingProgress();
  const [, markStep] = useStepProgress();
  const [tests, saveBand] = useTestResults();
  const root = useRef<HTMLDivElement>(null);
  const voice = examinerOf(topic.slug);
  const best = tests[`ielts-${topic.slug}`]?.score;
  useEffect(() => { if (steps.some((s) => `#${s.id}` === window.location.hash)) root.current?.scrollIntoView(); }, [steps]);

  const goTo = (i: number) => {
    if (!steps[i]) return;
    stopLine();
    window.location.replace(`#${steps[i].id}`);
    root.current?.scrollIntoView({ block: "start" });
  };

  return (
    // Phần nghe/chấm giọng nói dùng giới hạn và lời góp ý của khóa người lớn
    <CourseContext.Provider value={COURSES.work}>
      <CourseFrame course="ielts" level={topic.level} slug={topic.slug} step={step} onStep={goTo} current={topic.title}>
        <h1 className="learn-title">IELTS Speaking Part 1: <span lang="en">{topic.en}</span></h1>
        <p className="mt-2 mb-5 text-muted">{topic.title} · khoảng {TOPIC_MINUTES} phút{best ? <b className="text-emerald-700"> · band ước tính cao nhất {best.toFixed(1)}</b> : null}</p>
        <LoginGate course="ielts-speaking" what="bài học">
        <div ref={root} className="scroll-mt-20">
          <nav aria-label="Các bước" className="lg:hidden flex flex-wrap gap-2 mb-4">
            {steps.map((s, i) => <button key={s.id} type="button" onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined} className={`ui-chip shrink-0 cursor-pointer ${i === step ? "ui-chip-active" : ""}`}>{i + 1}. {s.name}</button>)}
          </nav>
          {step === 0 && <Vocab content={content} voice={voice} />}
          {step === 1 && <Samples content={content} voice={voice} />}
          {step === 2 && (
            <IeltsExam id={topic.slug} pool={{ [topic.slug]: [...content.questions, ...content.more].map(({ q, vi }) => ({ q, vi })) }}
              onGraded={(band) => { saveBand(`ielts-${topic.slug}`, band, true); saveDone(topic.slug, STARS(band)); }}
              after={<Link href={next.href} className="btn-primary px-6 py-2.5">Tiếp: {next.title}</Link>} />
          )}
          {step < 2 && (
            <div className="mt-6 flex justify-between gap-3">
              {step > 0 ? <button type="button" onClick={() => goTo(step - 1)} className="btn-outline bg-white px-5 py-2.5 cursor-pointer">Trước</button> : <span />}
              <button type="button" onClick={() => { markStep(topic.slug, steps[step].id); goTo(step + 1); }} className="btn-primary px-6 py-2.5 cursor-pointer">Tiếp: {steps[step + 1].name}</button>
            </div>
          )}
        </div>
        </LoginGate>
        {children}
      </CourseFrame>
    </CourseContext.Provider>
  );
}

function Vocab({ content, voice }: { content: IeltsTopicContent; voice: Voice }) {
  return (
    <div className="space-y-4">
      <div className="ui-card p-5">
        <h2 className="ui-section-title text-xl mb-4">6 cụm từ cho chủ đề này</h2>
        <ul className="grid md:grid-cols-2 gap-3">
          {content.vocab.map((v) => {
            const example = content.questions.map((q) => q.b7).join(" ").match(/[^.!?]+[.!?]+/g)?.find((s) => s.toLowerCase().includes(v.en.toLowerCase())) ?? "";
            return (
              <li key={v.en} className="rounded-2xl border border-line p-4">
                <div className="flex items-start justify-between gap-3">
                  <p><b className="text-lg text-primary" lang="en">{v.en}</b><span className="block text-foreground">{v.vi}</span></p>
                  <PlayButton text={v.en} voice={voice} recorded={false} />
                </div>
                <p className="mt-2 text-sm text-muted" lang="en">{example}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="ui-card p-5">
        <h2 className="font-bold text-lg text-foreground">Lỗi hay gặp</h2>
        <p className="mt-1 text-foreground">{content.tip}</p>
      </div>
    </div>
  );
}

/** Tô đậm các cụm từ vựng có trong câu mẫu */
function Marked({ text, vocab }: { text: string; vocab: { en: string }[] }) {
  const parts = text.split(new RegExp(`(${vocab.map((v) => v.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi"));
  return <>{parts.map((p, i) => (i % 2 ? <b key={i} className="text-primary">{p}</b> : p))}</>;
}

function Samples({ content, voice }: { content: IeltsTopicContent; voice: Voice }) {
  const [level, setLevel] = useStored("lucy_ielts_level");
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const high = level !== "6";
  return (
    <div className="space-y-4">
      <div className="ui-card p-5">
        <h2 className="font-bold text-lg text-foreground">Trả lời thẳng, thêm lý do, thêm ví dụ của bạn</h2>
        <p className="mt-1 text-foreground">Nghe câu hỏi, tự trả lời thành tiếng trước, rồi mới mở câu mẫu. Mượn cách nói, thay chi tiết bằng chuyện của bạn. Học thuộc nguyên câu rất dễ bị giám khảo nhận ra.</p>
        <div role="group" aria-label="Mức câu mẫu" className="mt-4 flex flex-wrap gap-2">
          {([["6", "Khoảng band 6"], ["7", "Khoảng band 7+"]] as const).map(([v, name]) => (
            <button key={v} type="button" aria-pressed={high === (v === "7")} onClick={() => setLevel(v)} className={`ui-chip cursor-pointer ${high === (v === "7") ? "ui-chip-active" : ""}`}>{name}</button>
          ))}
        </div>
      </div>
      <ol className="space-y-4">
        {content.questions.map((x, i) => {
          const sample = high ? x.b7 : x.b6;
          return (
            <li key={x.q} className="ui-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="min-w-0 text-lg font-extrabold text-primary"><span lang="en">{x.q}</span><span className="block text-base font-normal text-muted">{x.vi}</span></h3>
                <div className="flex items-center gap-2"><AccentTag voice={voice} /><PlayButton text={x.q} voice={voice} /></div>
              </div>
              {open[i] ? (
                <div className="mt-3 rounded-2xl bg-primary-soft p-4">
                  <p className="mb-3 text-foreground leading-relaxed" lang="en">{high ? <Marked text={sample} vocab={content.vocab} /> : sample}</p>
                  <PracticeLine key={sample} text={sample} voice={voice} recorded={false} />
                </div>
              ) : <button type="button" onClick={() => setOpen((o) => ({ ...o, [i]: true }))} aria-label={`Xem câu mẫu: ${x.q}`} className="btn-outline bg-white mt-3 px-5 py-2 min-h-10 text-sm cursor-pointer">Xem câu mẫu</button>}
            </li>
          );
        })}
      </ol>
      {content.more.length > 0 && (
        <div className="ui-card p-5">
          <h3 className="font-bold text-lg text-foreground">Câu hỏi khác có thể gặp</h3>
          <ul className="mt-2 divide-y divide-line">
            {content.more.map((x) => (
              <li key={x.q} className="py-2 flex items-center justify-between gap-3"><span className="min-w-0"><b lang="en">{x.q}</b><span className="block text-sm text-muted">{x.vi}</span></span><PlayButton text={x.q} voice={voice} /></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
