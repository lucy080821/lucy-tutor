"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { LESSON_MINUTES, SELF_MINUTES, SPEAKING_STEPS, castOf, type SpeakingLesson, type SpeakingStep } from "@/lib/speaking/lessons";
import { COURSES, type CourseId } from "@/lib/speaking/courses";
import { starsFromRatio } from "@/components/games/GameKit";
import { AccentTag, ActProvider, CourseContext, MicButton, onButton, useAct, useActs, PlayButton, PracticeLine, playLine, stopLine, useCourse, useRecorder, useSpeakingProgress, useStepProgress, useStudyMode, useTeacherMode, type StudyMode } from "./kit";
import Roleplay from "./Roleplay";
import AiChat from "./AiChat";
import SpeakingGame, { PASS_RATIO } from "./SpeakingGame";
import LessonPdf from "./LessonPdf";
import LearnFrame, { NextButton, STEP_PAGE, STEP_TITLE, StepBar } from "@/components/courses/LearnFrame";
import { needOf } from "@/lib/courseLessons/types";
import type { Outline } from "@/lib/courseProgress";
import LoginGate from "./LoginGate";

const onHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };

export default function LessonPlayer({ course: courseId, outline, lesson, next, children }: { course: CourseId; outline: Outline; lesson: SpeakingLesson; next: { slug: string; title: string } | null; children?: ReactNode }) {
  const course = COURSES[courseId];
  const steps = course.steps;
  const hash = useSyncExternalStore(onHash, () => window.location.hash.slice(1), () => "");
  const step = Math.max(0, steps.findIndex((s) => s.id === hash));
  const current = steps[step];
  const [mode, setMode] = useStudyMode();
  const [isTeacher, setTeacher] = useTeacherMode();
  const teacher = mode === "class" && isTeacher;
  const [done, saveDone] = useSpeakingProgress();
  const [isDone, markStep] = useStepProgress();
  const [count, act] = useActs();
  const prefix = `${lesson.slug}/${current.id}/`;
  // Mốc 60% chỉ áp dụng khi tự học: học với giáo viên thì giáo viên điều khiển nhịp
  const acts: Partial<Record<SpeakingStep["id"], number>> = {
    "tu-vung": lesson.vocab.length, "mau-cau": lesson.patterns.length + lesson.real.length, "dong-vai": lesson.dialogue.lines.filter((l) => l.s === "A").length,
    "nhiem-vu": lesson.missions.length, "noi-voi-ai": 3, "tro-choi": 1,
  };
  const need = mode === "class" || isDone(lesson.slug, current.id) ? 0 : needOf(acts[current.id] ?? 0);
  const todo = steps.findIndex((s) => !isDone(lesson.slug, s.id));
  const [present, setPresent] = useState(false);
  const [showVi, setShowVi] = useState(true);
  const [printing, setPrinting] = useState<"gv" | "hs" | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Mở bằng link có #bước (vd gửi phụ huynh #ve-nha) → cuộn tới đúng chỗ; không có phần tử nào mang id đó
  useEffect(() => { if (SPEAKING_STEPS.some((s) => `#${s.id}` === window.location.hash)) root.current?.scrollIntoView(); }, []);

  // Thanh bước cuộn ngang: luôn kéo bước đang học vào giữa
  useEffect(() => {
    const nav = navRef.current, chip = nav?.children[step] as HTMLElement | undefined;
    if (nav && chip) nav.scrollTo({ left: chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2 });
  }, [step, present]);

  const goTo = (i: number) => {
    const s = steps[i];
    if (!s) return;
    stopLine();
    window.location.replace(`#${s.id}`);
    root.current?.scrollIntoView({ block: "start" });
    if (present) root.current?.scrollTo({ top: 0 });
  };

  // Bấm "Tiếp" = xong bước này; riêng trò chơi phải đạt mới tính, giáo viên bấm qua để dạy thì không tính
  const goNext = () => {
    if (!teacher && current.id !== "tro-choi") markStep(lesson.slug, current.id);
    goTo(step + 1);
  };

  // ── Trình chiếu ──
  const startPresent = () => {
    setPresent(true);
    // iPhone không có Fullscreen API: lớp phủ CSS vẫn che kín trang
    document.documentElement.requestFullscreen?.().catch(() => {});
  };
  const endPresent = () => {
    setPresent(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  };
  useEffect(() => {
    if (!present) return;
    const onFs = () => { if (!document.fullscreenElement) setPresent(false); };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.("input, textarea")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); goTo(step + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); goTo(step - 1); }
      else if (e.key === "Escape") endPresent();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("fullscreenchange", onFs);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("fullscreenchange", onFs); window.removeEventListener("keydown", onKey); };
  });

  // ── PDF ──
  useEffect(() => {
    if (!printing || !printRef.current) return;
    let cancelled = false;
    const nodes = Array.from(printRef.current.querySelectorAll<HTMLElement>("[data-pdf-page]"));
    (async () => {
      try {
        const { exportPagesToPDF } = await import("@/lib/pdfExport");
        if (!cancelled) await exportPagesToPDF(nodes, `${printing === "gv" ? "giao-an" : "phieu-bai-tap"}-${lesson.slug}.pdf`);
      } catch {
        Swal.fire("Chưa tạo được PDF", "Bạn thử lại giúp mình nhé.", "error");
      } finally {
        if (!cancelled) setPrinting(null);
      }
    })();
    return () => { cancelled = true; };
  }, [printing, lesson.slug]);

  const body: Record<SpeakingStep["id"], ReactNode> = {
    "khoi-dong": <Warmup lesson={lesson} showVi={showVi} />,
    "tu-vung": <Vocab lesson={lesson} showVi={showVi} />,
    "mau-cau": <Patterns lesson={lesson} showVi={showVi} />,
    "dong-vai": <Roleplay lesson={lesson} showVi={showVi} />,
    "giai-lao": <Break lesson={lesson} mode={mode} />,
    "nhiem-vu": <Missions lesson={lesson} showVi={showVi} mode={mode} />,
    "noi-voi-ai": <AiChat slug={lesson.slug} chat={lesson.chat} voice={castOf(lesson)[lesson.chat.voice]} showVi={showVi} />,
    "tro-choi": <SpeakingGame lesson={lesson} timed={!present} onDone={(r) => { act(`${prefix}xong`); if (r >= PASS_RATIO) saveDone(lesson.slug, starsFromRatio(r)); }} />,
    "ve-nha": <Homework lesson={lesson} next={next} stars={done[lesson.slug]} teacher={teacher && !present} />,
  };

  const back = <button type="button" onClick={() => goTo(step - 1)} disabled={step === 0} className="btn-outline bg-white px-5 py-2.5 cursor-pointer disabled:opacity-40">Quay lại</button>;
  const forward = step < steps.length - 1 && <NextButton made={count(prefix)} need={need} onClick={goNext}>Tiếp: {steps[step + 1].name}</NextButton>;

  return (
    <CourseContext.Provider value={course}>
    <LearnFrame outline={outline} steps={{ list: steps.map((s) => ({ id: s.id, name: s.name, minutes: mode === "self" ? s.self.minutes : s.minutes })), at: step, go: goTo, open: mode === "class" || todo < 0 ? undefined : todo }}>
    <LoginGate course={courseId === "work" ? "giao-tiep-nguoi-di-lam" : "giao-tiep-hoc-sinh"} what="buổi học">
    <div ref={root} id="bai-hoc" className={present ? "fixed inset-0 z-[60] bg-surface overflow-y-auto" : `scroll-mt-20 ${STEP_PAGE}`}>
      {!present && (
        <div className="mb-6 max-w-[58rem]">
          <h2 id="step-title" className={STEP_TITLE}>{current.name}</h2>
          <p className="mt-2 text-lg text-muted max-w-[40em]">{mode === "self" ? current.self.tip : "Giáo viên dẫn bước này qua Zoom hoặc tại lớp và góp ý tại chỗ."}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Pick label="Cách học" value={mode} onChange={(v) => setMode(v as StudyMode)} options={[["self", `Tự học với AI, ${SELF_MINUTES} phút`], ["class", `Học với giáo viên, ${LESSON_MINUTES} phút`]]} />
            {mode === "class" && <Pick label="Bạn là" value={isTeacher ? "1" : ""} onChange={(v) => setTeacher(!!v)} options={[["", "Tôi là học viên"], ["1", "Tôi là giáo viên"]]} />}
            <Pick label="Nghĩa tiếng Việt" value={showVi ? "1" : ""} onChange={(v) => setShowVi(!!v)} options={[["1", "Hiện nghĩa tiếng Việt"], ["", "Ẩn nghĩa tiếng Việt"]]} />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            {mode === "class" && <Action icon="play" name="Trình chiếu" hint="Mở toàn màn hình" onClick={startPresent} />}
            <Action icon="doc" name="Phiếu bài tập" hint={printing === "hs" ? "Đang tạo..." : "Tải PDF"} onClick={() => setPrinting("hs")} disabled={!!printing} />
            {teacher && <Action icon="doc" name="Giáo án" hint={printing === "gv" ? "Đang tạo..." : "Tải PDF"} onClick={() => setPrinting("gv")} disabled={!!printing} />}
          </div>
        </div>
      )}

      <div className={present ? "max-w-6xl mx-auto px-4 py-4 min-h-full flex flex-col" : "flex-1 flex flex-col"}>
        {present && (
          <div className="flex flex-wrap items-center gap-2">
            <nav ref={navRef} aria-label="Các bước của buổi học" className="relative flex gap-2 overflow-x-auto pb-2 min-w-0 basis-full md:basis-0 md:flex-1">
              {steps.map((s, i) => (
                <button key={s.id} type="button" onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined}
                  className={`ui-chip shrink-0 min-h-10 cursor-pointer ${i === step ? "ui-chip-active" : ""}`}>{i + 1}. {s.name}</button>
              ))}
            </nav>
            <label className="flex items-center gap-2 text-sm min-h-10 pb-2 cursor-pointer shrink-0">
              <input type="checkbox" checked={showVi} onChange={(e) => setShowVi(e.target.checked)} className="w-4 h-4 accent-[#1E3A8A]" />
              Hiện nghĩa tiếng Việt
            </label>
            <button type="button" onClick={endPresent} className="btn-outline bg-white px-4 py-2 min-h-10 mb-2 text-sm cursor-pointer">Thoát trình chiếu</button>
          </div>
        )}

        {teacher && !present && <TeacherNotes lesson={lesson} step={step} />}
        <section aria-labelledby="step-title" className={present ? "flex-1 mt-2 lg:[zoom:1.3]" : "w-full max-w-[58rem] mb-12"}>
          {present && <h2 id="step-title" className="ui-serif text-2xl mb-4">{current.name}</h2>}
          {/* key: đổi bước là dừng hẳn ghi âm/hội thoại của bước cũ */}
          <ActProvider value={(x) => act(prefix + x)}><div key={current.id}>{body[current.id]}</div></ActProvider>
        </section>

        {present ? <div className="mt-4 flex justify-between gap-3">{back}{forward}</div> : <StepBar onBack={step > 0 ? () => goTo(step - 1) : undefined}>{forward}</StepBar>}
      </div>

      {printing && <div aria-hidden="true" style={{ position: "fixed", left: -10000, top: 0 }}><div ref={printRef}><LessonPdf lesson={lesson} kind={printing} /></div></div>}
    </div>
    </LoginGate>
    {children}
    </LearnFrame>
    </CourseContext.Provider>
  );
}

/** Ô chọn dạng chip */
function Pick({ label, value, options, onChange }: { label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="learn-pick">{options.map(([v, name]) => <option key={v} value={v}>{name}</option>)}</select>;
}

function Action({ icon, name, hint, ...rest }: { icon: "play" | "doc"; name: string; hint: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" {...rest} className="flex items-center gap-3 py-1 text-left cursor-pointer disabled:opacity-50 group">
      <svg aria-hidden="true" viewBox="0 0 44 44" className="w-11 h-11 shrink-0 text-line-strong" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        {icon === "play" ? <><rect x="4" y="8" width="36" height="28" rx="4" /><path d="M4 14h36" /><circle cx="22" cy="25" r="7" className="fill-[#3f66e0] stroke-none" /><path d="m20 22 5 3-5 3z" className="fill-white stroke-none" /></> : <><path d="M10 5h17l8 8v26H10z" /><path d="M27 5v8h8M15 20h15M15 26h15M15 32h9" /></>}
      </svg>
      <span><b className="block text-foreground leading-tight">{name}</b><span className="text-sm text-muted group-hover:text-primary">{hint} →</span></span>
    </button>
  );
}

function TeacherNotes({ lesson, step }: { lesson: SpeakingLesson; step: number }) {
  const { steps } = useCourse();
  const s = steps[step];
  const { plan } = lesson;
  const from = steps.slice(0, step).reduce((t, x) => t + x.minutes, 0);
  return (
    <aside aria-label="Giáo án cho giáo viên" className="my-3 rounded-2xl border border-amber-200 bg-amber-50 text-amber-950 p-4 sm:p-5 text-sm sm:text-base space-y-2">
      <p className="font-bold">Giáo viên · {s.name} · {s.minutes} phút (phút {from}–{from + s.minutes})</p>
      <p><b>Nói với lớp:</b> {s.say.map((x) => `“${x}”`).join(" ")}</p>
      <p>{s.tip}</p>
      {s.id === "khoi-dong" && <p><b>Câu mở đầu:</b> “{plan.warmup.ask}” {plan.warmup.vi}</p>}
      {(s.id === "mau-cau" || s.id === "dong-vai") && (
        <div>
          <b>Lỗi hay mắc:</b>
          <ul className="list-disc pl-5">
            {plan.mistakes.map((m) => <li key={m.wrong}><s>{m.wrong}</s> → <b>{m.right}</b> {m.why}</li>)}
          </ul>
        </div>
      )}
      {s.id === "nhiem-vu" && <><p><b>Dạy 1 kèm 1:</b> {plan.oneToOne}</p><p><b>Dạy nhóm:</b> {plan.group}</p></>}
    </aside>
  );
}

function Warmup({ lesson, showVi }: { lesson: SpeakingLesson; showVi: boolean }) {
  const { rescue } = useCourse();
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted">Mục tiêu của buổi này:</p>
        <p className="text-xl font-extrabold text-primary mt-1">{lesson.goal}</p>
      </div>
      <div className="rounded-2xl bg-primary-soft p-5">
        <p className="text-sm text-muted">Trả lời thử nhé, một từ cũng được:</p>
        <p className="text-2xl font-extrabold text-primary my-2">{lesson.plan.warmup.ask}</p>
        <PlayButton text={lesson.plan.warmup.ask} recorded={false} />
      </div>
      <div>
        <h3 className="font-bold text-foreground">6 câu cứu nguy khi nói chuyện với người nước ngoài</h3>
        <p className="text-sm text-muted">Nghe không kịp hay bí từ thì dùng ngay, đừng im lặng. Bấm vào câu để nghe.</p>
        <ul className="mt-3 grid sm:grid-cols-2 gap-2">
          {rescue.map((r) => (
            <li key={r.en}>
              <button type="button" onClick={() => playLine(r.en)} className="w-full h-full text-left rounded-xl border border-line bg-white hover:border-primary px-4 py-3 cursor-pointer">
                <span className="block font-bold text-primary">{r.en}</span>
                {showVi && <span className="block text-sm text-muted">{r.vi}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Vocab({ lesson, showVi }: { lesson: SpeakingLesson; showVi: boolean }) {
  const [at, setAt] = useState(0);
  const act = useAct();
  const v = lesson.vocab[at];
  return (
    <div className="grid lg:grid-cols-[1fr_1.4fr] gap-5 items-start">
      <div className="rounded-2xl bg-primary-soft p-5 text-center">
        {v.pic && <p className="text-7xl" aria-hidden="true">{v.pic}</p>}
        <p className="mt-3 text-3xl font-extrabold text-primary">{v.en}</p>
        <p className="text-muted">{v.ipa}</p>
        <p className="text-lg text-foreground min-h-7">{showVi ? v.vi : ""}</p>
        <div onClick={onButton(() => act(v.en))} className="mt-4 [&_.flex]:justify-center"><PracticeLine key={v.en} text={v.en} voice={castOf(lesson).model} /></div>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {lesson.vocab.map((x, i) => (
          <li key={x.en}>
            <button type="button" onClick={() => { setAt(i); act(x.en); playLine(x.en, castOf(lesson).model); }} aria-pressed={i === at}
              className={`w-full h-full rounded-2xl border-2 bg-white p-3 text-center cursor-pointer transition-colors ${i === at ? "border-primary" : "border-line hover:border-line-strong"}`}>
              {x.pic && <span className="block text-4xl" aria-hidden="true">{x.pic}</span>}
              <span className="block mt-1 font-bold text-foreground break-words">{x.en}</span>
              {showVi && <span className="block text-xs text-muted">{x.vi}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Patterns({ lesson, showVi }: { lesson: SpeakingLesson; showVi: boolean }) {
  const act = useAct();
  return (
    <div>
      <ul className="space-y-3">
        {lesson.patterns.map((p) => (
          <li key={p.en} onClick={onButton(() => act(p.en))} className="rounded-2xl border border-line p-4">
            <p className="text-xl font-extrabold text-primary">{p.en}</p>
            {showVi && <p className="text-muted">{p.vi}</p>}
            <div className="mt-3"><PracticeLine text={p.en} voice={castOf(lesson).model} /></div>
          </li>
        ))}
      </ul>
      <h3 className="mt-8 font-bold text-lg text-foreground">Người nước ngoài hay nói thế này</h3>
      <p className="text-sm text-muted">Câu thật ngoài đời, nói nhanh và tự nhiên. Nghe rồi thử đáp lại.</p>
      <ul className="mt-3 space-y-3">
        {lesson.real.map((r, i) => (
          <li key={r.en} onClick={onButton(() => act(r.en))} className="rounded-2xl bg-primary-soft p-4">
            <div className="flex flex-wrap items-center gap-3 justify-between">
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-primary">{r.en}</p>
                {showVi && <p className="text-muted">{r.vi}</p>}
              </div>
              <div className="flex items-center gap-2">{lesson.cast && <AccentTag voice={lesson.cast.real[i]} />}<PlayButton text={r.en} voice={castOf(lesson).real[i]} /></div>
            </div>
            <div className="mt-3 rounded-xl bg-white p-4">
              <p className="text-xs font-bold text-muted">Có thể đáp</p>
              <p className="text-lg font-bold text-foreground mb-3">{r.reply}</p>
              <PracticeLine text={r.reply} voice={castOf(lesson).model} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Break({ lesson, mode }: { lesson: SpeakingLesson; mode: StudyMode }) {
  const { breakGame } = useCourse();
  const [at, setAt] = useState<number | null>(null);
  const [left, setLeft] = useState(0); // giây còn lại
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  // Nhảy 3 ô trong 8 từ: đi hết cả 8 mới lặp lại
  const nextWord = () => setAt((i) => (i === null ? 0 : (i + 3) % lesson.vocab.length));
  return (
    <div className="text-center">
      <p className="text-muted">Uống nước, vươn vai một chút. {mode === "self" ? "Sau đó nhìn từ hiện ra và nói to một câu tiếng Anh có từ đó." : breakGame}</p>
      <div className="mt-5 rounded-2xl bg-primary-soft p-6 min-h-52 flex flex-col items-center justify-center">
        {at === null ? <p className="text-2xl font-extrabold text-primary">Stand up and stretch!</p> : (
          <>{lesson.vocab[at].pic && <p className="text-7xl" aria-hidden="true">{lesson.vocab[at].pic}</p>}<p className="mt-3 text-3xl font-extrabold text-primary">{lesson.vocab[at].en}</p></>
        )}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={nextWord} className="btn-primary px-6 py-2.5 cursor-pointer">{at === null ? "Bắt đầu" : "Từ khác"}</button>
        <button type="button" onClick={() => setLeft(left ? 0 : 180)} className="btn-outline bg-white px-6 py-2.5 tabular-nums cursor-pointer">
          {left ? `Còn ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} · Dừng` : "Nghỉ 3 phút"}
        </button>
      </div>
    </div>
  );
}

function Missions({ lesson, showVi, mode }: { lesson: SpeakingLesson; showVi: boolean; mode: StudyMode }) {
  const [open, setOpen] = useState<number[]>([]);
  const act = useAct();
  return (
    <div>
      <p className="text-muted">Không có kịch bản. {mode === "self" ? "Nghe người nước ngoài nói, bấm micro và đáp ngay theo cách của mình. Nói xong rồi so với câu gợi ý." : "Giáo viên đóng người nước ngoài và hỏi thêm ngoài kịch bản. Đáp theo cách của mình, bí lắm mới mở gợi ý."}</p>
      <ol className="mt-4 space-y-4">
        {lesson.missions.map((m, i) => (
          <li key={m.says} className="rounded-2xl border border-line p-4 sm:p-5">
            <p className="font-bold text-foreground">{i + 1}. {m.where}</p>
            <div className="mt-3 rounded-xl bg-primary-soft p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-primary">{m.says}</p>
                {showVi && <p className="text-muted">{m.saysVi}</p>}
              </div>
              <div className="flex items-center gap-2">{lesson.cast && <AccentTag voice={lesson.cast.missions[i]} />}<PlayButton text={m.says} voice={castOf(lesson).missions[i]} /></div>
            </div>
            <p className="mt-3 text-sm font-bold text-muted">Cần làm</p>
            <ul className="list-disc pl-5 text-foreground">{m.todo.map((t) => <li key={t}>{t}</li>)}</ul>
            {mode === "self" && <div onClick={onButton(() => act(i))}><FreeAnswer onDone={() => setOpen((o) => [...new Set([...o, i])])} /></div>}
            {open.includes(i) ? (
              <div className="mt-3 rounded-xl bg-background p-4">
                <p className="text-lg font-bold text-foreground mb-3">{m.help}</p>
                <PracticeLine text={m.help} recorded={false} />
              </div>
            ) : (
              <button type="button" onClick={() => setOpen([...open, i])} className="btn-ghost mt-3 px-4 py-2 min-h-10 text-sm cursor-pointer">Xem gợi ý</button>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Tự học: đáp tự do, máy ghi lại thành chữ để so với câu gợi ý (không chấm vì mỗi người đáp một kiểu). */
function FreeAnswer({ onDone }: { onDone: () => void }) {
  const [said, setSaid] = useState("");
  const { state, error, toggle } = useRecorder((t) => { setSaid(t); onDone(); });
  return (
    <div className="mt-3" aria-live="polite">
      <MicButton state={state} onClick={toggle} label={said ? "Đáp lại lần nữa" : "Bấm để đáp"} />
      {error && <p className="mt-2 text-sm text-amber-800">{error}</p>}
      {said && !error && <p className="mt-2 text-foreground">Máy nghe được: <b lang="en">{said}</b></p>}
    </div>
  );
}

function Homework({ lesson, next, stars, teacher }: { lesson: SpeakingLesson; next: { slug: string; title: string } | null; stars?: number; teacher: boolean }) {
  const { path, homeworkMessage } = useCourse();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const msg = homeworkMessage(lesson, `${window.location.origin}${path}/${lesson.slug}#ve-nha`);
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
    } catch {
      Swal.fire({ title: "Bôi đen và sao chép tin nhắn này", input: "textarea", inputValue: msg });
    }
  };
  return (
    <div className="space-y-4">
      {stars && <p className="rounded-2xl bg-emerald-50 text-emerald-800 p-4 font-bold">Đã hoàn thành buổi này và đạt {stars}/3 sao.</p>}
      <div className="rounded-2xl bg-primary-soft p-5">
        <p className="text-sm font-bold text-muted">Nhiệm vụ về nhà</p>
        <p className="text-xl font-extrabold text-primary mt-1">{lesson.homework.task}</p>
      </div>
      {lesson.homework.parent && <div className="rounded-2xl border border-line p-5">
        <p className="text-sm font-bold text-muted">Bố mẹ giúp con</p>
        <p className="mt-1 text-foreground">{lesson.homework.parent}</p>
      </div>}
      <div>
        <p className="font-bold text-foreground">Ôn lại câu chính</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {lesson.patterns.map((p) => <li key={p.en}><button type="button" onClick={() => playLine(p.en, castOf(lesson).model)} className="ui-chip min-h-10 text-left cursor-pointer" aria-label={`Nghe: ${p.en}`}>{p.en}</button></li>)}
        </ul>
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        {teacher && <button type="button" onClick={copy} className="btn-highlight px-5 py-2.5 cursor-pointer">{copied ? "Đã sao chép, dán vào Zalo nhé" : "Sao chép tin nhắn bài về nhà"}</button>}
        {next && <Link href={`${path}/${next.slug}`} className="btn-primary px-5 py-2.5">Tiếp theo: {next.title}</Link>}
        <Link href={path} className="btn-outline bg-white px-5 py-2.5">Về lộ trình</Link>
      </div>
    </div>
  );
}
