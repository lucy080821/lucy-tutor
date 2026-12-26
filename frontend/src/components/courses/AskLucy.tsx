"use client";
import { useEffect, useRef, useState } from "react";
import { useUserId } from "@/components/speaking/LoginGate";
import type { Outline } from "@/lib/courseProgress";
import { Key } from "./LessonBlocks";
import { useMyName } from "./WelcomeLetter";

type Msg = { role: "user" | "assistant"; content: string; mood?: string };
const MAX = 500; // khớp MAX_CHARS trong backend/src/routes/courseTutor.routes.js
const face = (mood: string) => `/images/lucy/${mood}.webp`;

/** Chữ đang hiện trong bài + chữ học viên đã gõ, để Lucy biết đang hỏi về cái gì */
function screenText() {
  const main = document.querySelector<HTMLElement>(".learn-main");
  const typed = [...(main?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[type=text], input:not([type]), textarea") ?? [])].map((x) => x.value.trim()).filter(Boolean);
  return `${typed.length ? `Học viên đã gõ: ${typed.join(" | ").slice(0, 4000)}\n` : ""}${main?.innerText ?? ""}`.slice(0, 12000);
}

/** Gia sư AI Lucy: nút góc phải trong lúc học, chỉ cho người đã đăng nhập. Luật trả lời nằm ở máy chủ. */
export default function AskLucy({ outline, place }: { outline: Outline; place: string }) {
  const userId = useUserId();
  const name = useMyName();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [msgs, busy, error, open]);
  useEffect(() => { if (open && window.matchMedia("(pointer: fine)").matches) input.current?.focus(); }, [open]); // điện thoại: đừng bật bàn phím che lời chào
  if (!userId) return null;

  const close = () => { setOpen(false); requestAnimationFrame(() => button.current?.focus()); };
  const send = async () => {
    const content = text.trim();
    if (!content || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(next); setText(""); setError(""); setBusy(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/course-tutor`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, course: outline.slug, place, screen: screenText(), messages: next.slice(-11).map(({ role, content }) => ({ role, content })),
          outline: outline.modules.map((m, i) => `Module ${i + 1} ${m.name}: ${m.lessons.map((l) => l.title).join("; ")}`).join("\n") }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.reply) throw new Error(d.error);
      setMsgs([...next, { role: "assistant", content: d.reply, mood: d.mood }]);
    } catch (e) {
      // Trả câu hỏi về ô chữ để gửi lại, không mất chữ
      setMsgs(msgs); setText(content);
      setError((e instanceof Error && e.message && !/fetch|load failed|network/i.test(e.message) && e.message) || "Mất kết nối với Lucy. Bạn thử gửi lại nhé.");
    } finally { setBusy(false); }
  };
  const says = (mood: string, content: string, key?: number) => (
    <div key={key} className="flex items-end gap-2">
      <img src={face(mood)} alt="" className="w-14 h-14 shrink-0 object-contain" />
      <p className="min-w-0 rounded-2xl rounded-bl-sm bg-primary-soft px-3.5 py-2.5 whitespace-pre-line [overflow-wrap:anywhere]"><Key text={content} /></p>
    </div>
  );

  if (!open) return (
    <button ref={button} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label="Hỏi Lucy, gia sư AI"
      className="fixed right-4 lg:right-6 bottom-32 lg:bottom-22 z-30 flex items-center gap-2.5 rounded-full border border-line-strong bg-surface p-1.5 lg:pr-5 font-bold shadow-card-hover hover:border-primary cursor-pointer">
      <img src={face("binh-thuong")} alt="" className="w-11 h-11 rounded-full bg-primary-soft object-contain p-0.5" /><span className="max-lg:hidden">Hỏi Lucy</span>
    </button>
  );
  return (
    <div role="dialog" aria-label="Hỏi Lucy, gia sư AI" onKeyDown={(e) => { if (e.key === "Escape") close(); }}
      className="fixed z-50 inset-x-0 bottom-0 h-[86dvh] sm:inset-x-auto sm:right-6 sm:bottom-22 sm:w-[25.5rem] sm:h-[min(43rem,calc(100dvh-10.5rem))] flex flex-col rounded-t-2xl sm:rounded-2xl border border-line-strong bg-surface shadow-card-hover">
      <div className="flex items-center gap-3 border-b border-line-strong px-3.5 py-2.5">
        <img src={face("binh-thuong")} alt="" className="w-11 h-11 rounded-full bg-primary-soft object-contain p-0.5" />
        <p className="min-w-0 flex-1"><b className="block text-lg leading-tight">Lucy</b><span className="block truncate text-[15px] text-muted">Gia sư AI, khóa {outline.name}</span></p>
        <button type="button" onClick={close} className="min-h-11 px-2 font-bold text-primary cursor-pointer">Đóng</button>
      </div>
      <div ref={log} role="log" aria-live="polite" className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3.5 py-4 space-y-3">
        {says("tam-biet", `Chào ${name || "bạn"}, mình là Lucy. Bạn vướng chỗ nào trong bài thì hỏi mình nhé.`)}
        {msgs.map((m, i) => m.role === "assistant" ? says(m.mood ?? "binh-thuong", m.content, i)
          : <p key={i} className="w-fit max-w-[86%] ml-auto rounded-2xl rounded-br-sm bg-[var(--solid)] text-white px-3.5 py-2.5 whitespace-pre-line [overflow-wrap:anywhere]">{m.content}</p>)}
        {busy && says("suy-nghi", "Lucy đang nghĩ...")}
        {error && says("buon", error)}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-end gap-2 border-t border-line-strong px-3.5 pt-3">
        <textarea ref={input} rows={1} value={text} maxLength={MAX} onChange={(e) => setText(e.target.value)} aria-label="Câu hỏi cho Lucy" placeholder="Hỏi về bài đang học"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }} className="ui-input flex-1 min-w-0 resize-none field-sizing-content max-h-32" />
        <button type="submit" disabled={busy || !text.trim()} className="btn-primary min-h-[46px] px-5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50">Gửi</button>
      </form>
      <p className="px-4 pt-1.5 pb-2.5 text-sm text-muted">Lucy là AI nên có thể sai. Đừng gửi mật khẩu hay thông tin riêng.</p>
    </div>
  );
}
