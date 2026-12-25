"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { RESCUE_PHRASES, SPEAKING_PATH, SPEAKING_STEPS, type SpeakingLesson } from "@/lib/speaking/lessons";
import { starsFromRatio } from "@/components/games/GameKit";
import { PlayButton, PracticeLine, playLine, stopLine, useSpeakingProgress, useTeacherMode } from "./kit";
import Roleplay from "./Roleplay";
import AiChat from "./AiChat";
import SpeakingGame, { PASS_RATIO } from "./SpeakingGame";
import LessonPdf from "./LessonPdf";

const onHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };

export default function LessonPlayer({ lesson, next }: { lesson: SpeakingLesson; next: { slug: string; title: string } | null }) {
  const hash = useSyncExternalStore(onHash, () => window.location.hash.slice(1), () => "");
  const step = Math.max(0, SPEAKING_STEPS.findIndex((s) => s.id === hash));
  const current = SPEAKING_STEPS[step];
  const [teacher, setTeacher] = useTeacherMode();
  const [done, saveDone] = useSpeakingProgress();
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
    const s = SPEAKING_STEPS[i];
    if (!s) return;
    stopLine();
    window.location.replace(`#${s.id}`);
    root.current?.scrollIntoView({ block: "start" });
    if (present) root.current?.scrollTo({ top: 0 });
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

  const body: Record<(typeof SPEAKING_STEPS)[number]["id"], ReactNode> = {
    "khoi-dong": <Warmup lesson={lesson} showVi={showVi} />,
    "tu-vung": <Vocab lesson={lesson} showVi={showVi} />,
    "mau-cau": <Patterns lesson={lesson} showVi={showVi} />,
    "dong-vai": <Roleplay dialogue={lesson.dialogue} showVi={showVi} />,
    "giai-lao": <Break lesson={lesson} />,
    "nhiem-vu": <Missions lesson={lesson} showVi={showVi} />,
    "noi-voi-ai": <AiChat lesson={lesson} showVi={showVi} />,
    "tro-choi": <SpeakingGame lesson={lesson} timed={!present} onDone={(r) => { if (r >= PASS_RATIO) saveDone(lesson.slug, starsFromRatio(r)); }} />,
    "ve-nha": <Homework lesson={lesson} next={next} stars={done[lesson.slug]} teacher={teacher && !present} />,
  };

  return (
    <div ref={root} id="bai-hoc" className={present ? "fixed inset-0 z-[60] bg-background overflow-y-auto" : "scroll-mt-20"}>
      {!present && (
        <div className="mb-4 flex flex-wrap items-center gap-2 justify-between">
          <label className="flex items-center gap-2 min-h-10 font-bold text-sm text-primary cursor-pointer">
            <input type="checkbox" checked={teacher} onChange={(e) => setTeacher(e.target.checked)} className="w-5 h-5 accent-[#1E3A8A]" />
            Tôi là giáo viên (hiện giáo án)
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={startPresent} className="btn-primary px-4 py-2 min-h-10 text-sm cursor-pointer">Trình chiếu</button>
            <button type="button" onClick={() => setPrinting("hs")} disabled={!!printing} className="btn-outline bg-white px-4 py-2 min-h-10 text-sm cursor-pointer disabled:opacity-50">{printing === "hs" ? "Đang tạo..." : "Phiếu bài tập PDF"}</button>
            {teacher && <button type="button" onClick={() => setPrinting("gv")} disabled={!!printing} className="btn-outline bg-white px-4 py-2 min-h-10 text-sm cursor-pointer disabled:opacity-50">{printing === "gv" ? "Đang tạo..." : "Giáo án PDF"}</button>}
          </div>
        </div>
      )}

      <div className={present ? "max-w-6xl mx-auto px-4 py-4 min-h-full flex flex-col" : ""}>
        <div className="flex flex-wrap items-center gap-2">
          <nav ref={navRef} aria-label="Các bước của bài học" className="relative flex gap-2 overflow-x-auto pb-2 min-w-0 basis-full md:basis-0 md:flex-1">
            {SPEAKING_STEPS.map((s, i) => (
              <button key={s.id} type="button" onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined}
                className={`ui-chip shrink-0 min-h-10 cursor-pointer ${i === step ? "ui-chip-active" : ""}`}>{i + 1}. {s.name}</button>
            ))}
          </nav>
          <label className="flex items-center gap-2 text-sm min-h-10 pb-2 cursor-pointer shrink-0">
            <input type="checkbox" checked={showVi} onChange={(e) => setShowVi(e.target.checked)} className="w-4 h-4 accent-[#1E3A8A]" />
            Hiện nghĩa tiếng Việt
          </label>
          {present && <button type="button" onClick={endPresent} className="btn-outline bg-white px-4 py-2 min-h-10 mb-2 text-sm cursor-pointer">Thoát trình chiếu</button>}
        </div>

        {teacher && !present && <TeacherNotes lesson={lesson} step={step} />}

        <section aria-labelledby="step-title" className={`ui-card p-4 sm:p-7 mt-2 ${present ? "flex-1 lg:[zoom:1.3]" : ""}`}>
          <h2 id="step-title" className="ui-section-title text-xl mb-5">{current.name}</h2>
          {/* key: đổi bước là dừng hẳn ghi âm/hội thoại của bước cũ */}
          <div key={current.id}>{body[current.id]}</div>
        </section>

        <div className="mt-4 flex justify-between gap-3">
          <button type="button" onClick={() => goTo(step - 1)} disabled={step === 0} className="btn-outline bg-white px-5 py-2.5 cursor-pointer disabled:opacity-40">Bước trước</button>
          {step < SPEAKING_STEPS.length - 1 && <button type="button" onClick={() => goTo(step + 1)} className="btn-primary px-6 py-2.5 cursor-pointer">Tiếp: {SPEAKING_STEPS[step + 1].name}</button>}
        </div>
      </div>

      {printing && <div aria-hidden="true" style={{ position: "fixed", left: -10000, top: 0 }}><div ref={printRef}><LessonPdf lesson={lesson} kind={printing} /></div></div>}
    </div>
  );
}

function TeacherNotes({ lesson, step }: { lesson: SpeakingLesson; step: number }) {
  const s = SPEAKING_STEPS[step];
  const { plan } = lesson;
  const from = SPEAKING_STEPS.slice(0, step).reduce((t, x) => t + x.minutes, 0);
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
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted">Học xong bài này em sẽ:</p>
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
          {RESCUE_PHRASES.map((r) => (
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
  const v = lesson.vocab[at];
  return (
    <div className="grid lg:grid-cols-[1fr_1.4fr] gap-5 items-start">
      <div className="rounded-2xl bg-primary-soft p-5 text-center">
        <p className="text-7xl" aria-hidden="true">{v.pic}</p>
        <p className="mt-3 text-3xl font-extrabold text-primary">{v.en}</p>
        <p className="text-muted">{v.ipa}</p>
        <p className="text-lg text-foreground min-h-7">{showVi ? v.vi : ""}</p>
        <div className="mt-4 [&_.flex]:justify-center"><PracticeLine key={v.en} text={v.en} /></div>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {lesson.vocab.map((x, i) => (
          <li key={x.en}>
            <button type="button" onClick={() => { setAt(i); playLine(x.en); }} aria-pressed={i === at}
              className={`w-full h-full rounded-2xl border-2 bg-white p-3 text-center cursor-pointer transition-colors ${i === at ? "border-primary" : "border-line hover:border-line-strong"}`}>
              <span className="block text-4xl" aria-hidden="true">{x.pic}</span>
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
  return (
    <div>
      <ul className="space-y-3">
        {lesson.patterns.map((p) => (
          <li key={p.en} className="rounded-2xl border border-line p-4">
            <p className="text-xl font-extrabold text-primary">{p.en}</p>
            {showVi && <p className="text-muted">{p.vi}</p>}
            <div className="mt-3"><PracticeLine text={p.en} /></div>
          </li>
        ))}
      </ul>
      <h3 className="mt-8 font-bold text-lg text-foreground">Người nước ngoài hay nói thế này</h3>
      <p className="text-sm text-muted">Câu thật ngoài đời, nói nhanh và tự nhiên. Nghe rồi thử đáp lại.</p>
      <ul className="mt-3 space-y-3">
        {lesson.real.map((r) => (
          <li key={r.en} className="rounded-2xl bg-primary-soft p-4">
            <div className="flex flex-wrap items-center gap-3 justify-between">
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-primary">{r.en}</p>
                {showVi && <p className="text-muted">{r.vi}</p>}
              </div>
              <PlayButton text={r.en} voice="b" />
            </div>
            <div className="mt-3 rounded-xl bg-white p-4">
              <p className="text-xs font-bold text-muted">Em có thể đáp</p>
              <p className="text-lg font-bold text-foreground mb-3">{r.reply}</p>
              <PracticeLine text={r.reply} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Break({ lesson }: { lesson: SpeakingLesson }) {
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
      <p className="text-muted">Uống nước, vươn vai một chút. Sau đó một bạn nhìn từ trên màn hình và diễn tả bằng động tác, các bạn khác đoán bằng tiếng Anh.</p>
      <div className="mt-5 rounded-2xl bg-primary-soft p-6 min-h-52 flex flex-col items-center justify-center">
        {at === null ? <p className="text-2xl font-extrabold text-primary">Stand up, everyone!</p> : (
          <><p className="text-7xl" aria-hidden="true">{lesson.vocab[at].pic}</p><p className="mt-3 text-3xl font-extrabold text-primary">{lesson.vocab[at].en}</p></>
        )}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={nextWord} className="btn-primary px-6 py-2.5 cursor-pointer">{at === null ? "Bắt đầu diễn từ" : "Từ khác"}</button>
        <button type="button" onClick={() => setLeft(left ? 0 : 180)} className="btn-outline bg-white px-6 py-2.5 tabular-nums cursor-pointer">
          {left ? `Còn ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} · Dừng` : "Nghỉ 3 phút"}
        </button>
      </div>
    </div>
  );
}

function Missions({ lesson, showVi }: { lesson: SpeakingLesson; showVi: boolean }) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <div>
      <p className="text-muted">Không có kịch bản. Nghe người nước ngoài nói, rồi tự đáp theo cách của em. Bí lắm mới mở gợi ý.</p>
      <ol className="mt-4 space-y-4">
        {lesson.missions.map((m, i) => (
          <li key={m.says} className="rounded-2xl border border-line p-4 sm:p-5">
            <p className="font-bold text-foreground">{i + 1}. {m.where}</p>
            <div className="mt-3 rounded-xl bg-primary-soft p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-primary">{m.says}</p>
                {showVi && <p className="text-muted">{m.saysVi}</p>}
              </div>
              <PlayButton text={m.says} voice="b" />
            </div>
            <p className="mt-3 text-sm font-bold text-muted">Em cần làm</p>
            <ul className="list-disc pl-5 text-foreground">{m.todo.map((t) => <li key={t}>{t}</li>)}</ul>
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

function Homework({ lesson, next, stars, teacher }: { lesson: SpeakingLesson; next: { slug: string; title: string } | null; stars?: number; teacher: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}${SPEAKING_PATH}/${lesson.slug}#ve-nha`;
    const msg = `Chào anh/chị, hôm nay con học bài "${lesson.title}" (${lesson.en}).\n\nBài về nhà: ${lesson.homework.task}\n\nAnh/chị giúp con: ${lesson.homework.parent}\n\nLink luyện tập: ${url}`;
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
    } catch {
      Swal.fire({ title: "Bôi đen và sao chép tin nhắn này", input: "textarea", inputValue: msg });
    }
  };
  return (
    <div className="space-y-4">
      {stars && <p className="rounded-2xl bg-emerald-50 text-emerald-800 p-4 font-bold">Em đã hoàn thành bài này và đạt {stars}/3 sao.</p>}
      <div className="rounded-2xl bg-primary-soft p-5">
        <p className="text-sm font-bold text-muted">Nhiệm vụ của em</p>
        <p className="text-xl font-extrabold text-primary mt-1">{lesson.homework.task}</p>
      </div>
      <div className="rounded-2xl border border-line p-5">
        <p className="text-sm font-bold text-muted">Bố mẹ giúp con</p>
        <p className="mt-1 text-foreground">{lesson.homework.parent}</p>
      </div>
      <div>
        <p className="font-bold text-foreground">Ôn lại câu chính</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {lesson.patterns.map((p) => <li key={p.en}><button type="button" onClick={() => playLine(p.en)} className="ui-chip min-h-10 text-left cursor-pointer" aria-label={`Nghe: ${p.en}`}>{p.en}</button></li>)}
        </ul>
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        {teacher && <button type="button" onClick={copy} className="btn-highlight px-5 py-2.5 cursor-pointer">{copied ? "Đã sao chép, dán vào Zalo nhé" : "Sao chép tin nhắn gửi phụ huynh"}</button>}
        {next && <Link href={`${SPEAKING_PATH}/${next.slug}`} className="btn-primary px-5 py-2.5">Bài tiếp theo: {next.title}</Link>}
        <Link href={SPEAKING_PATH} className="btn-outline bg-white px-5 py-2.5">Về lộ trình</Link>
      </div>
    </div>
  );
}
