"use client";
import { useEffect, useRef, useState } from "react";
import CueCard from "@/components/speaking/CueCard";
import { Result, type Graded } from "@/components/speaking/IeltsExam";
import { AccentTag, MicButton, PlayButton, SPEAKING_API, useAct, useRecorder, useStored } from "@/components/speaking/kit";
import { needOf, type Block, type SpeakItem } from "@/lib/courseLessons/types";

type B = Extract<Block, { t: "speak" }>;
type Said = { text: string; seconds: number; tries: number };
type Saved = { said: (Said | null)[]; result: Graded | null };
const count = (t: string) => t.split(/\s+/).filter(Boolean).length;
const parse = (raw: string, n: number): Saved => {
  try { const p = JSON.parse(raw); if (Array.isArray(p.said) && p.said.length === n) return p; } catch { /* chưa có hoặc hỏng → làm mới */ }
  return { said: Array(n).fill(null), result: null };
};
const prompt = (i: SpeakItem) => (i.points ? `${i.q} You should say: ${i.points.join("; ")}.` : i.q);

/** Nói có chấm trong buổi học: thẻ Part 2 hoặc câu hỏi Part 3. Band và bài sửa hiện ở bước Chữa bài. */
export default function SpeakBlock({ b, storeKey }: { b: B; storeKey: string }) {
  const [raw, setRaw] = useStored(`${storeKey}:speak`);
  const { said, result } = parse(raw, b.items.length);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const need = needOf(b.items.length), done = said.filter(Boolean).length;
  // Đọc lại từ máy lúc lưu: câu trước có thể vừa được máy nghe xong sau khi câu này bắt đầu
  const save = (i: number, s: Said) => { const now = parse(localStorage.getItem(`${storeKey}:speak`) ?? "", b.items.length); setRaw(JSON.stringify({ said: now.said.map((x, k) => (k === i ? s : x)), result: null })); };

  const grade = async () => {
    setBusy(true); setError("");
    try {
      const res = await fetch(`${SPEAKING_API}/ielts`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: b.items.map((x, i) => ({ part: b.part, q: prompt(x), a: said[i]?.text ?? "", seconds: said[i]?.seconds ?? 0 })) }) });
      const d = await res.json().catch(() => ({}));
      if (res.ok) setRaw(JSON.stringify({ said, result: d }));
      else {
        const bad = Number.isInteger(d.at) ? said[d.at] : null; // câu có từ bị chặn: cho nói lại dù đã hết lượt
        if (bad) save(d.at, { ...bad, tries: 0 });
        setError(d.error || "Chưa chấm được. Thử lại nhé!");
      }
    } catch { setError("Mạng đang chập chờn. Bài nói vẫn còn, bấm chấm lại nhé!"); }
    setBusy(false);
  };
  return (
    <div className="space-y-6">
      <p className="text-lg max-w-[48rem]">{b.intro}</p>
      {b.items.map((x, i) => <Item key={x.q} b={b} item={x} n={i + 1} said={said[i]} onSay={(text, seconds) => save(i, { text, seconds, tries: (said[i]?.tries ?? 0) + 1 })} />)}
      <div>
        {error && <p role="alert" className="mb-3 text-amber-800">{error}</p>}
        <button type="button" onClick={grade} disabled={busy || done < need} className="btn-primary min-h-[46px] cursor-pointer disabled:opacity-50">{busy ? "AI đang chấm, khoảng 20 giây" : result ? "Chấm lại" : "Chấm band"}</button>
        <p aria-live="polite" className="mt-3 text-lg">{result ? <><b className="text-primary">Band ước tính {result.band.toFixed(1)}.</b> Bấm Tiếp để xem sửa từng câu và bài mẫu.</> : done < need && <span className="text-base text-muted">Nói ít nhất {need} {b.part === 2 ? "thẻ" : "câu"} rồi mới chấm được.</span>}</p>
      </div>
    </div>
  );
}

function Item({ b, item, n, said, onSay }: { b: B; item: SpeakItem; n: number; said: Said | null; onSay: (text: string, seconds: number) => void }) {
  const spoke = useRef(0);
  const { state, error, toggle } = useRecorder((text) => onSay(text, spoke.current), { seconds: b.seconds });
  useEffect(() => {
    if (state !== "recording") return;
    const from = Date.now();
    return () => { spoke.current = Math.round((Date.now() - from) / 1000); };
  }, [state]);
  const act = useAct();
  // Lỗi micro hoặc máy nghe cũng tính, không để người học bị kẹt
  useEffect(() => { if (said || error) act(item.q); }, [said, error, item.q, act]);
  const [until, setUntil] = useState<number | null>(null);
  const [open, setOpen] = useState(b.part === 3); // thẻ Part 2 chỉ hiện khi bắt đầu chuẩn bị
  const [show, setShow] = useState(!b.strict);
  const tries = b.strict ? 1 : 3;
  const left = tries - (said?.tries ?? 0);
  const mic = () => { setUntil(null); toggle(); };
  const name = b.part === 2 ? "Thẻ" : "Câu";
  return (
    <section aria-label={`${name} ${n}`} className="ui-card p-5 sm:p-6 max-w-[60rem]">
      <p className="font-bold text-muted">{name} {n}/{b.items.length}</p>
      {b.part === 3 ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <PlayButton text={item.q} voice={b.voice} label="Nghe câu hỏi" /><AccentTag voice={b.voice} />
          {!show && <button type="button" onClick={() => setShow(true)} className="btn-ghost px-4 py-2 min-h-10 text-sm cursor-pointer">Nghe không kịp, hiện chữ</button>}
          {show && <p lang="en" className="w-full text-xl font-bold text-primary">{item.q}{!b.strict && <span lang="vi" className="block text-base font-normal text-muted">{item.vi}</span>}</p>}
        </div>
      ) : open ? <div className="mt-3"><CueCard card={item} until={until} showVi={!b.strict} /></div>
        : <button type="button" onClick={() => { setOpen(true); setUntil(Date.now() + (b.prep ?? 60) * 1000); }} className="btn-outline mt-3 min-h-11 cursor-pointer">Lật thẻ, bắt đầu 1 phút chuẩn bị</button>}
      {open && (
        <div className="mt-5" aria-live="polite">
          <div className="flex flex-wrap items-center gap-3">
            {(left > 0 || state !== "idle") && <MicButton state={state} onClick={mic} label={said ? `Nói lại (còn ${left} lần)` : "Bấm để nói"} />}
            {state === "recording" ? <Clock max={b.seconds} /> : left > 0 && <span className="text-muted">Tối đa {b.seconds === 120 ? "2 phút" : "1 phút"}</span>}
          </div>
          {error && <p className="mt-2 text-amber-800">{error}</p>}
          {said && state === "idle" && !error && <p className="mt-3">Máy nghe được {count(said.text)} từ trong {said.seconds} giây: <span lang="en">{said.text}</span></p>}
        </div>
      )}
    </section>
  );
}

function Clock({ max }: { max: number }) {
  // Thanh chạy bằng CSS nên không phải vẽ lại mỗi giây; người dùng trình đọc màn hình đã nghe trạng thái ở nút ghi âm
  return <span aria-hidden="true" className="h-2 w-48 rounded-full bg-line-strong overflow-hidden"><span className="block h-full bg-primary origin-left animate-[speak-bar_linear_forwards]" style={{ animationDuration: `${max}s` }} /></span>;
}

export function SpeakReview({ b, storeKey, stepHref }: { b: B; storeKey: string; stepHref: string }) {
  const [raw, setRaw] = useStored(`${storeKey}:speak`);
  const { said, result } = parse(raw, b.items.length);
  if (!said.some(Boolean)) return <p className="text-lg">Bạn chưa nói câu nào. <a href={stepHref} className="font-bold text-primary underline underline-offset-4">Quay lại làm</a> rồi xem chữa ở đây.</p>;
  return (
    <div className="space-y-8">
      {result ? <Result result={result} items={b.items.map((x) => ({ topic: "", q: x.q, vi: x.vi }))} answers={said} onRestart={() => { setRaw(""); window.location.hash = stepHref; }} />
        : <p className="text-lg">Bài này chưa được chấm band. <a href={stepHref} className="font-bold text-primary underline underline-offset-4">Quay lại bấm Chấm band</a>, hoặc tự so với bài mẫu.</p>}
      <section aria-labelledby="noi-mau" className="max-w-[48rem]">
        <h3 id="noi-mau" className="ui-serif text-xl">Bài nói mẫu</h3>
        <p className="mt-2 text-muted">Nghe cách kéo dài ý, đừng học thuộc.</p>
        {b.items.map((x) => (
          <details key={x.q} open={b.items.length === 1} className="mt-3 rounded-2xl bg-white p-5">
            <summary lang="en" className="cursor-pointer font-bold text-primary">{x.q}</summary>
            <p lang="en" className="my-3 text-lg leading-[1.75]">{x.sample}</p>
            <PlayButton text={x.sample} voice={b.voice} recorded={false} />
          </details>
        ))}
      </section>
    </div>
  );
}
