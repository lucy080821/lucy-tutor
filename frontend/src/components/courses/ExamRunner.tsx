"use client";
import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import HighlightableHtml from "@/components/highlight/HighlightableHtml";
import { ExamFrame, ExamIntro, ExamTopBar, QuestionNavigator, SplitPane, focusQuestion, type MobilePane } from "@/components/ielts/exam/ExamChrome";
import { ExamQuestionGroups, type AnswerValue, type ExamQuestion } from "@/components/ielts/exam/ExamQuestions";
import { ExamReview } from "@/components/ielts/exam/ExamReview";
import SectionAudio from "@/components/ielts/exam/SectionAudio";
import { confirmSubmit, isAnswered, useCountdown, useExamDraft, useFontScale } from "@/components/ielts/exam/examHooks";
import { useStored, useTestResults } from "@/components/speaking/kit";
import { MODE_NAME, examItems, itemAnswer, itemRight, type CourseExam, type ExamPart, type Item } from "@/lib/courseExams/types";
import { clipSrc } from "@/lib/courseLessons/types";
import { LISTENING_BAND_TABLE, READING_BAND_TABLE_ACADEMIC, fmtBand, rawScoreToBand } from "@/lib/tools/ieltsBand";

type Answers = Record<number, AnswerValue>;
type Saved = { a: Answers; seen: number };
const NONE: Answers = {};
const NO_MARKS: never[] = [];

const html = (p: ExamPart) => (p.paras ?? []).map((t, i) => `<p style="margin:0 0 1em">${p.labels ? `<b>${String.fromCharCode(65 + i)}</b>&nbsp; ` : ""}${t}</p>`).join("");
const toQuestion = (i: Item): ExamQuestion => ({
  id: `${i.part}-${i.n}`, questionNumber: i.n, promptText: i.q, groupInstruction: i.group.instruction, options: i.group.options ?? null,
  answerMode: i.group.options ? "CHOICE" : "TEXT",
  type: i.group.options?.[2] === "NOT GIVEN" ? "TRUE_FALSE" : "",
});

/** Đề đủ của khóa Reading, Listening. Thi thử: tạm dừng, gợi ý, chữa từng câu. Thi thật: đồng hồ chạy liền, nghe 1 lần, nộp xong mới có band. */
export default function ExamRunner({ exam: e, course, links }: { exam: CourseExam; course: { name: string; href: string }; links: Record<string, string> }) {
  const real = e.mode === "thi-that";
  const listening = !!e.parts[0].clip;
  const key = `${e.course}-${e.mode}`;
  const items = useMemo(() => examItems(e), [e]);
  const parts = useMemo(() => e.parts.map((p, i) => ({ ...p, key: String(i), label: `${listening ? "Section" : "Passage"} ${i + 1}`, html: html(p), qs: items.filter((x) => x.part === i).map(toQuestion) })), [e, items, listening]);
  const title = `${course.name}, ${MODE_NAME[e.mode].toLowerCase()}`;

  const draft = useExamDraft<Answers>(`lucy_course_exam_${key}`, NONE, e.minutes * 60);
  const [stored, store] = useStored(`lucy_course_exam_result_${key}`);
  const [, saveTest] = useTestResults();
  const font = useFontScale();
  const [active, setActive] = useState("0");
  const [current, setCurrent] = useState<number | null>(null);
  const [pane, setPane] = useState<MobilePane>("left");
  const [autoPlay, setAutoPlay] = useState<string | null>(null);
  const [openedAt] = useState(() => Date.now());
  const [help, setHelp] = useState<{ n: number; full: boolean } | null>(null);

  let result: Saved | null = null;
  try { result = stored ? JSON.parse(stored) : null; } catch { /* dữ liệu hỏng → coi như chưa thi */ }
  const { answers, extra, setExtra, setAnswers } = draft;
  const seen: number[] = extra.seen ?? [];
  const played: string[] = extra.played ?? [];
  const pausedAt: number | undefined = extra.pausedAt;
  const back = { href: course.href, label: `khóa ${course.name}` };
  const bandOf = (a: Answers) => {
    const right = items.filter((i) => itemRight(i, a[i.n])).length;
    return { right, band: rawScoreToBand(right, listening ? LISTENING_BAND_TABLE : READING_BAND_TABLE_ACADEMIC) };
  };

  const submit = async (auto: boolean) => {
    if (!auto && !(await confirmSubmit({ unanswered: items.filter((i) => !isAnswered(answers[i.n])).map((i) => i.n), flagged: draft.flags, total: items.length }))) return;
    document.querySelectorAll<HTMLAudioElement>("audio[data-exam-audio]").forEach((x) => x.pause());
    const { band } = bandOf(answers);
    store(JSON.stringify({ a: answers, seen: seen.length } satisfies Saved));
    saveTest(key, band, true);
    draft.clear();
    window.scrollTo(0, 0);
  };
  const running = draft.running && !result;
  const timeLeft = useCountdown(draft.endAt, running && !pausedAt, () => submit(true));

  const onAnswer = useCallback((n: number, v: AnswerValue | undefined) => setAnswers((prev) => {
    const next = { ...prev };
    if (v === undefined || v === "") delete next[n]; else next[n] = v;
    return next;
  }), [setAnswers]);
  const jumpTo = (n: number) => { setActive(String(items[n - 1].part)); setPane("right"); setCurrent(n); setHelp(null); focusQuestion(n); };
  const pause = () => { document.querySelectorAll<HTMLAudioElement>("audio[data-exam-audio]").forEach((x) => x.pause()); setExtra((x) => ({ ...x, pausedAt: Date.now() })); };
  const unpause = (from: number) => { draft.addTime(Date.now() - from); setExtra((x) => ({ ...x, pausedAt: undefined })); };

  if (result) {
    const { right, band } = bandOf(result.a);
    const kinds = [...new Set(items.map((i) => i.group.kind))].map((k) => {
      const own = items.filter((i) => i.group.kind === k);
      return { k, total: own.length, right: own.filter((i) => itemRight(i, result.a[i.n])).length, href: links[own[0].group.module] };
    }).sort((a, b) => a.right / a.total - b.right / b.total);
    return (
      <div className="bg-background min-h-[calc(100dvh-4rem)]">
        <div className="max-w-[900px] mx-auto px-5 py-8 space-y-9">
          <header>
            <Link href={back.href} className="font-bold text-primary hover:underline underline-offset-4">Về {back.label}</Link>
            <h1 className="ui-serif mt-3 text-3xl md:text-4xl">Kết quả {title}</h1>
            <div className="mt-5 flex flex-wrap gap-x-12 gap-y-3">
              <p><span className="ui-serif block text-6xl text-primary">{fmtBand(band)}</span>band ước tính</p>
              <p><span className="ui-serif block text-6xl text-primary">{right}/{items.length}</span>câu đúng</p>
            </div>
            <p className="mt-4 text-muted max-w-[42em]">Band quy đổi theo bảng phổ biến, đề thật có thể lệch 1 đến 2 câu ở mỗi ngưỡng.{result.seen > 0 && ` Bạn đã xem chữa ${result.seen} câu trước khi nộp nên band có thể cao hơn thực lực.`}</p>
          </header>
          <section aria-labelledby="theo-dang">
            <h2 id="theo-dang" className="ui-serif text-2xl">Theo từng dạng câu</h2>
            <ul className="mt-3 border-t border-line-strong">
              {kinds.map((x) => (
                <li key={x.k} className="flex flex-wrap items-center justify-between gap-x-6 border-b border-line-strong py-2 min-h-12">
                  <span><b lang="en">{x.k}</b> <span className="text-muted">đúng {x.right}/{x.total}</span></span>
                  {x.right < x.total && x.href && <Link href={x.href} className="min-h-10 inline-flex items-center font-bold text-primary underline underline-offset-4">Ôn module này</Link>}
                </li>
              ))}
            </ul>
          </section>
          <ExamReview
            review={items.map((i) => ({ questionNumber: i.n, userAnswer: result.a[i.n], correct: itemRight(i, result.a[i.n]), correctIndex: typeof i.answer === "number" ? i.answer : null, correctAnswer: itemAnswer(i), options: i.group.options ?? null, why: i.why, evidence: i.evidence }))}
            parts={parts.map((p) => ({ key: p.key, label: `${p.label}: ${p.title}`, questions: p.qs, sourceHtml: p.clip ? p.clip.turns.map((t) => `<p>${t.who ? `<b>${t.who}:</b> ` : ""}${t.text}</p>`).join("") : p.html, sourceLabel: p.clip ? "Xem lời thoại" : "Xem lại bài đọc" }))}
          />
          <button type="button" onClick={() => store("")} className="btn-outline min-h-11 cursor-pointer">Làm lại từ đầu</button>
        </div>
      </div>
    );
  }

  if (!running) {
    const d = draft.savedDraft;
    return (
      <ExamIntro
        title={title} durationMin={e.minutes} source="Đề của Lucy Tutor" back={back}
        facts={[`${parts.length} ${listening ? "section" : "bài đọc"}`, `${items.length} câu`]}
        tips={real ? [
          `Đồng hồ ${e.minutes} phút chạy liền, không tạm dừng. Hết giờ bài tự nộp.`,
          listening ? "Mỗi section chỉ phát 1 lần, hết section này tự sang section sau." : "Chia khoảng 20 phút cho mỗi bài đọc. Không có thời gian chép đáp án riêng.",
          "Không có gợi ý. Band và phần chữa chỉ hiện sau khi nộp.",
          "Nên làm khi có đủ thời gian và ngồi ở nơi yên tĩnh.",
        ] : [
          "Tạm dừng được bất cứ lúc nào, đồng hồ cũng dừng theo.",
          "Chạm vào một câu rồi bấm Gợi ý hoặc Chữa câu này ở cuối màn hình.",
          ...(listening ? ["Nghe lại và tua được."] : ["Bôi đen chữ trong bài đọc rồi bấm chuột phải (điện thoại: ấn giữ) để tô màu."]),
          "Bài làm tự lưu trên máy này, tải lại trang vẫn làm tiếp được.",
        ]}
        draft={d ? { timeLeft: Math.max(0, Math.ceil((d.endAt - (d.extra?.pausedAt ?? openedAt)) / 1000)), answered: Object.values(d.answers).filter(isAnswered).length, total: items.length } : null}
        onStart={() => draft.startFresh()}
        onResume={() => { draft.resume(); const from = draft.savedDraft?.extra?.pausedAt; if (from) unpause(from); }}
      />
    );
  }

  const cur = current ? items[current - 1] : null;
  const showHelp = (full: boolean) => { if (!cur) return; setHelp({ n: cur.n, full }); if (full && !seen.includes(cur.n)) setExtra((x) => ({ ...x, seen: [...(x.seen ?? []), cur.n] })); };
  const questions = (p: (typeof parts)[number]) => <ExamQuestionGroups questions={p.qs} answers={answers} onAnswer={onAnswer} flags={draft.flags} onToggleFlag={draft.toggleFlag} current={current} onCurrent={setCurrent} />;

  return (
    <ExamFrame fontSize={font.size}>
      <ExamTopBar
        title={title} activePart={active} onPart={setActive} timeLeft={timeLeft} font={font} onSubmit={() => submit(false)}
        parts={parts.map((p) => ({ key: p.key, label: p.label, sub: `${p.qs.filter((q) => isAnswered(answers[q.questionNumber])).length}/${p.qs.length}` }))}
        extra={!real && <button type="button" onClick={pause} className="btn-outline px-4 h-9 text-sm cursor-pointer whitespace-nowrap">Tạm dừng</button>}
      />
      {listening ? (
        <>
          <div className="shrink-0 bg-primary-soft border-b border-line px-3 sm:px-5 py-2.5 text-[15px]">
            <div className="max-w-3xl mx-auto">
              {parts.map((p, i) => (
                <div key={p.key} className={p.key === active ? "block" : "hidden"}>
                  <SectionAudio
                    src={clipSrc(p.clip!)} label={p.label} mode={real ? "EXAM" : "PRACTICE"} played={played.includes(p.key)} autoPlay={autoPlay === p.key}
                    onEnded={() => { if (!real) return; setExtra((x) => ({ ...x, played: [...(x.played ?? []), p.key] })); const next = parts[i + 1]; if (next) { setActive(next.key); setAutoPlay(next.key); } }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto">
            {parts.map((p) => <div key={p.key} className={p.key === active ? "max-w-3xl mx-auto px-4 sm:px-6 py-5" : "hidden"}><h2 className="ui-serif text-[1.5em] mb-4">{p.title}</h2>{questions(p)}</div>)}
          </div>
        </>
      ) : (
        <SplitPane
          leftLabel="Bài đọc" rightLabel="Câu hỏi" mobileTab={pane} onMobileTab={setPane}
          left={parts.map((p) => (
            <div key={p.key} className={p.key === active ? "flex-1 min-h-0 overflow-y-auto" : "hidden"}>
              <div className="px-4 sm:px-6 py-5 max-w-[46rem] mx-auto" lang="en">
                <h2 className="ui-serif text-[1.6em] mb-4">{p.title}</h2>
                {/* shortcut: phần tô màu chỉ giữ tới khi rời trang, lưu thêm khi học viên cần */}
                <HighlightableHtml html={p.html} initialHighlights={NO_MARKS} onChange={() => {}} className="text-[1em] leading-[1.75] text-foreground" />
              </div>
            </div>
          ))}
          right={parts.map((p) => <div key={p.key} className={p.key === active ? "flex-1 min-h-0 overflow-y-auto bg-surface lg:border-l border-line" : "hidden"}><div className="px-4 sm:px-6 py-5 max-w-[46rem] mx-auto">{questions(p)}</div></div>)}
        />
      )}
      {!real && (
        <div className="shrink-0 border-t border-line bg-surface px-3 sm:px-5 py-2 text-[15px]">
          {help && cur && help.n === cur.n && (
            <div role="status" className="mb-2 max-h-[30dvh] overflow-y-auto rounded-xl bg-primary-soft p-3 leading-relaxed">
              {help.full
                ? <><p>Câu {cur.n}. Đáp án: <b lang="en">{itemAnswer(cur)}</b></p><blockquote lang="en" className="my-1.5 border-l-4 border-highlight pl-3">{cur.evidence}</blockquote><p>{cur.why}</p></>
                : <p>Câu {cur.n}. {listening ? "Nghe kỹ chỗ có câu bắt đầu bằng" : "Tìm câu có đoạn"} <b lang="en">“{cur.evidence.split(" ").slice(0, 5).join(" ")} …”</b></p>}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-auto text-muted">{cur ? `Đang ở câu ${cur.n}` : "Chạm vào một câu để xem gợi ý"}</span>
            <button type="button" disabled={!cur} onClick={() => showHelp(false)} className="btn-outline px-4 min-h-10 text-sm cursor-pointer disabled:opacity-50">Gợi ý</button>
            <button type="button" disabled={!cur} onClick={() => showHelp(true)} className="btn-outline px-4 min-h-10 text-sm cursor-pointer disabled:opacity-50">Chữa câu này</button>
          </div>
        </div>
      )}
      <QuestionNavigator parts={parts.map((p) => ({ key: p.key, label: p.label, numbers: p.qs.map((q) => q.questionNumber) }))} activePart={active} answered={(n) => isAnswered(answers[n])} flags={draft.flags} current={current} onJump={jumpTo} />
      {pausedAt && (
        <div role="dialog" aria-modal="true" aria-label="Đang tạm dừng" className="absolute inset-0 z-10 bg-background flex flex-col items-center justify-center gap-5 px-5 text-center">
          <p className="ui-serif text-4xl">Đang tạm dừng</p>
          <p className="text-muted">Đồng hồ đã dừng, bài làm được giữ nguyên.</p>
          <button type="button" autoFocus onClick={() => unpause(pausedAt)} className="btn-primary min-h-[46px] px-7 cursor-pointer">Làm tiếp</button>
        </div>
      )}
    </ExamFrame>
  );
}
