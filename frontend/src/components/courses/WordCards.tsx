"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ProgressBar } from "@/components/games/GameKit";
import { PlayButton, playLine, useAct } from "@/components/speaking/kit";
import { needOf, type Word } from "@/lib/courseLessons/types";
import { getSessionUserId } from "@/lib/session";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
type Card = Word & { progressId: string };
type Due = { id: string; vocab: { word: string } };

async function call(path: string, body?: unknown) {
  const res = await fetch(`${API}${path}`, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : undefined);
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || "Máy chủ đang bận. Thử lại nhé!");
  return data;
}

/** Thẻ lật nối với bộ từ SRS của học viên (cùng bộ với Phòng Gym Từ Vựng). learn: thêm từ mới rồi học; review: chỉ ôn từ tới hạn. */
export default function WordCards({ mode, words }: { mode: "learn" | "review"; words: Word[] }) {
  const learn = mode === "learn";
  const [queue, setQueue] = useState<Card[] | null>(null);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const act = useAct();
  // Hết từ tới hạn hoặc máy chủ lỗi cũng tính, không để người học bị kẹt
  const enough = !!error || (!!queue && total - queue.length >= needOf(total));
  useEffect(() => { if (enough) act("the"); }, [enough, act]);

  const run = async (work: () => Promise<void>) => {
    setBusy(true); setError("");
    try { await work(); } catch (e) { setError(e instanceof TypeError ? "Mạng đang chập chờn. Thử lại nhé!" : (e as Error).message); }
    setBusy(false);
  };
  const start = () => run(async () => {
    const userId = getSessionUserId();
    // Từ đã có trong bộ thì máy chủ tự bỏ qua
    if (learn) await call("/api/notes-ai/flashcards/save", { userId, cards: words.map((w) => ({ word: w.en, meaning: w.vi, phonetic: w.ipa, example: w.ex })) });
    const due: Due[] = await call(`/api/srs/due/${userId}`);
    const ids = new Map(due.map((d) => [d.vocab.word.trim().toLowerCase(), d.id]));
    const cards = words.flatMap((w) => { const progressId = ids.get(w.en.toLowerCase()); return progressId ? [{ ...w, progressId }] : []; }).slice(0, 20);
    setQueue(cards); setTotal(cards.length); setOpen(false);
  });
  const rate = (known: boolean) => run(async () => {
    const [card, ...rest] = queue!;
    await call(`/api/srs/review/${card.progressId}`, { quality: known ? 4 : 1 });
    setQueue(known ? rest : [...rest, card]);
    setOpen(false);
  });

  const card = queue?.[0];
  return (
    <div className="max-w-[48rem]">
      {!queue ? (
        <>
          <p className="text-lg">{learn ? `${words.length} từ mới. Nhìn từ, đọc to, đoán nghĩa rồi mới lật thẻ. Chưa nhớ thì thẻ quay lại cuối lượt này.` : "Nhìn nghĩa tiếng Việt, nói to từ tiếng Anh rồi mới lật thẻ. Chỉ những từ của khóa này đã tới hạn ôn mới hiện ra, mỗi lượt tối đa 20 từ."}</p>
          <button type="button" onClick={start} disabled={busy} className="btn-primary mt-5 min-h-[46px] cursor-pointer disabled:opacity-60">{busy ? "Đang mở thẻ..." : learn ? "Bắt đầu học" : "Mở từ cần ôn"}</button>
        </>
      ) : card ? (
        <>
          <ProgressBar value={(total - queue.length) / total} />
          <p className="mb-3 text-muted">Còn {queue.length}/{total} thẻ</p>
          <div className="rounded-2xl bg-white p-6 md:p-8 min-h-64 flex flex-col items-center justify-center text-center" aria-live="polite">
            {learn || open ? <><p lang="en" className="ui-serif text-4xl md:text-5xl text-primary">{card.en}</p><p className="mt-1 text-muted">{card.ipa}</p></> : <p className="text-2xl font-bold">{card.vi}</p>}
            {(learn || open) && <div className="mt-3 flex gap-2"><PlayButton text={card.en} /><PlayButton text={card.en} slow /></div>}
            {open && <div className="mt-5 pt-5 border-t border-line w-full"><p className="text-xl font-bold">{card.vi}</p><p lang="en" className="mt-2 text-lg">{card.ex}</p><p className="text-muted">{card.exVi}</p></div>}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {open ? <>
              <button type="button" disabled={busy} onClick={() => rate(false)} className="btn-outline min-h-12 cursor-pointer disabled:opacity-60">Chưa nhớ</button>
              <button type="button" disabled={busy} onClick={() => rate(true)} className="btn-primary min-h-12 cursor-pointer disabled:opacity-60">Nhớ</button>
            </> : <button type="button" onClick={() => { setOpen(true); if (!learn) playLine(card.en); }} className="btn-primary col-span-2 min-h-12 cursor-pointer">Lật thẻ</button>}
          </div>
        </>
      ) : (
        <div role="status">
          <p className="ui-serif text-3xl">{total ? `Xong ${total} thẻ` : "Chưa có từ nào tới hạn"}</p>
          <p className="mt-2 text-lg">{total ? "Các từ này sẽ tự quay lại đúng ngày cần ôn. Bấm Tiếp để học bước sau." : learn ? "Bạn đã học các từ này rồi, chúng sẽ quay lại đúng ngày cần ôn. Bấm Tiếp để luyện dùng." : "Bấm Tiếp để học từ mới."}</p>
          <Link href="/gym" className="mt-3 inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4">Mở Phòng Gym Từ Vựng</Link>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-amber-800">{error}</p>}
    </div>
  );
}
