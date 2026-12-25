"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getSessionUserId } from "@/lib/session";

const subscribe = (cb: () => void) => { window.addEventListener("storage", cb); return () => window.removeEventListener("storage", cb); };

/** Trang khóa học ai cũng xem được; vào học thì mới cần đăng nhập, xong quay lại đúng bài. */
export default function LoginGate({ what, page, children }: { what: string; /** Đứng một mình cả trang nên tự chừa lề */ page?: boolean; children: ReactNode }) {
  const router = useRouter();
  const signedIn = useSyncExternalStore(subscribe, () => !!getSessionUserId(), () => null);
  if (signedIn) return children;
  const box = page ? "ui-card mx-auto my-10 w-[min(42rem,calc(100%-2.5rem))]" : "ui-card";
  if (signedIn === null) return <div className={`${box} min-h-60`} aria-busy="true" />; // HTML từ máy chủ: chưa biết đã đăng nhập hay chưa
  return (
    <section aria-labelledby="dang-nhap" className={`${box} p-5 sm:p-8`}>
      <h2 id="dang-nhap" className="text-xl font-bold text-foreground">Đăng nhập để vào {what}</h2>
      <p className="mt-2 text-foreground">Miễn phí. Nhập email, nhận mã 6 số rồi học ngay, không cần mật khẩu. Học sinh chưa có email thì dùng email của bố mẹ.</p>
      <button type="button" onClick={() => router.push(`/auth?next=${encodeURIComponent(window.location.pathname + window.location.hash)}`)} className="btn-primary mt-5 px-7 py-3 cursor-pointer">Đăng nhập và vào học</button>
    </section>
  );
}
