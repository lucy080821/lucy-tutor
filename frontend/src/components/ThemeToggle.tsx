"use client";
import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => o.disconnect();
};

/** Đổi giao diện sáng/tối cho toàn site: class `dark` trên <html>, nhớ ở localStorage `lucy_theme` (layout gốc đọc lại trước khi vẽ trang). */
export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, () => document.documentElement.classList.contains("dark"), () => false);
  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try { localStorage.setItem("lucy_theme", dark ? "light" : "dark"); } catch { /* chế độ riêng tư: chỉ không nhớ được */ }
  };
  const label = dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối";
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label}
      className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full border border-line text-muted hover:text-primary hover:bg-primary-soft transition-colors">
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></> : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />}
      </svg>
    </button>
  );
}
