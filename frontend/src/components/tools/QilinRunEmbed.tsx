"use client";
import { useEffect, useRef, useState } from "react";
import { QILIN_RUN_VERSION } from "./qilinRunVersion";
import NotesAuth, { openNotesAuth } from "@/components/notes/NotesAuth";

// Game Qilin Run là 1 trang HTML tĩnh (public/games/qilin-run/play.html, build từ games-src/qilin-run/)
// nhúng qua iframe: CSS/JS của game tách hẳn khỏi globals.css nên không đụng class của app.
// ?v= là mã băm nội dung play.html (build.mjs tự ghi vào qilinRunVersion.ts) — trình duyệt điện thoại hay giữ bản play.html
// cũ rất lâu vì file tĩnh không có Cache-Control, đổi mã băm thì tải bản mới ngay sau mỗi lần sửa game.
// ?api= cho game biết địa chỉ backend (bảng xếp hạng) — game chạy trong iframe tĩnh nên không đọc được biến môi trường của Next.
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
export const QILIN_RUN_SRC = `/games/qilin-run/play.html?v=${QILIN_RUN_VERSION}&api=${encodeURIComponent(API_BASE)}`;

export default function QilinRunEmbed() {
  const wrap = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  // Điện thoại xoay ngang: trang (header + banner) chiếm hết chiều cao ~390px nên khung game bị đẩy ra khỏi màn hình →
  // tự phóng game ra phủ kín màn hình (CSS), có nút ✕ để thoát; xoay dọc lại thì về bình thường.
  const [phoneLandscape, setPhoneLandscape] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // Game (iframe cùng origin) xin đăng nhập → mở hộp đăng nhập miễn phí, KHÔNG cần lớp học / giáo viên (tài khoản role NOTES hoặc
  // tài khoản học viên/giáo viên có sẵn; không có hạn dùng thử nên không bị khoá). Đăng nhập xong báo lại cho game lấy phiên mới.
  useEffect(() => {
    const open = () => {
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      openNotesAuth("signup");
    };
    const onMsg = (e: MessageEvent) => { if (e.origin === window.location.origin && e.data?.type === "qilin-run:login") open(); };
    window.addEventListener("message", onMsg);
    // Mở game ở trang riêng (hoặc iPhone) không có trang cha → quay về đây với ?login=1
    if (new URLSearchParams(window.location.search).get("login") === "1") setTimeout(open, 300);
    return () => window.removeEventListener("message", onMsg);
  }, []);
  const notifyGame = () => frame.current?.contentWindow?.postMessage({ type: "qilin-run:session" }, window.location.origin);
  useEffect(() => {
    const mq = window.matchMedia("(orientation: landscape) and (max-height: 520px)");
    const on = () => { setPhoneLandscape(mq.matches); if (!mq.matches) setDismissed(false); };
    on();
    mq.addEventListener("change", on);
    window.addEventListener("orientationchange", on);
    return () => { mq.removeEventListener("change", on); window.removeEventListener("orientationchange", on); };
  }, []);
  const immersive = phoneLandscape && !dismissed;
  useEffect(() => {
    if (!immersive) return;
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [immersive]);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFull = async () => {
    const el = wrap.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (el.requestFullscreen) await el.requestFullscreen();
      else window.location.assign(QILIN_RUN_SRC); // iPhone không cho phóng to 1 khung trong trang
    } catch {
      window.location.assign(QILIN_RUN_SRC);
    }
  };

  return (
    <div>
      <div
        ref={wrap}
        className="relative w-full overflow-hidden rounded-2xl border border-line shadow-card bg-[#0e1d48]"
        style={immersive ? { position: "fixed", inset: 0, zIndex: 60, height: "100dvh", borderRadius: 0, border: 0 } : full ? { height: "100%" } : { height: "min(820px, calc(100dvh - 5rem))", minHeight: 480 }}
      >
        {immersive && (
          <button type="button" onClick={() => setDismissed(true)} aria-label="Thoát chế độ toàn màn hình" className="absolute left-2 bottom-2 z-10 w-8 h-8 rounded-full bg-black/50 text-white text-sm font-bold cursor-pointer">✕</button>
        )}
        <iframe
          ref={frame}
          src={QILIN_RUN_SRC}
          title="Game học tiếng Anh Qilin Run"
          className="absolute inset-0 w-full h-full border-0"
          allow="fullscreen; autoplay"
        />
      </div>
      <NotesAuth variant="game" onLoggedIn={notifyGame} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted">Bấm vào khung game một lần để dùng bàn phím (Space để nhảy, 1–3 để chọn đáp án).</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={toggleFull} className="btn-outline px-4 py-2 text-sm cursor-pointer">
            {full ? "Thoát toàn màn hình" : "Toàn màn hình"}
          </button>
          <a href={QILIN_RUN_SRC} className="btn-ghost px-4 py-2 text-sm">Mở game ở trang riêng</a>
        </div>
      </div>
    </div>
  );
}
