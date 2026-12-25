"use client";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getSessionUserId } from "@/lib/session";
import { useChosenCourses } from "./kit";

const subscribe = (cb: () => void) => { window.addEventListener("storage", cb); return () => window.removeEventListener("storage", cb); };

/** Trang khóa học ai cũng xem được; vào học thì mới cần đăng nhập, xong quay lại đúng bài.
 *  Đăng nhập rồi vào học = đã chọn khóa đó (`course` là slug trong lib/courses.ts). */
export default function LoginGate({ course, what, children }: { course: string; what: string; children: ReactNode }) {
  const router = useRouter();
  const signedIn = useSyncExternalStore(subscribe, () => !!getSessionUserId(), () => null);
  const [chosen, choose] = useChosenCourses();
  const isNew = !!signedIn && !chosen[course];
  useEffect(() => { if (isNew) choose(course); });
  if (signedIn) return children;
  if (signedIn === null) return <div className="ui-card min-h-60" aria-busy="true" />; // HTML từ máy chủ: chưa biết đã đăng nhập hay chưa
  return (
    <section aria-labelledby="dang-nhap" className="ui-card p-5 sm:p-8">
      <h2 id="dang-nhap" className="text-xl font-bold text-foreground">Đăng nhập để vào {what}</h2>
      <p className="mt-2 text-foreground">Miễn phí. Nhập email, nhận mã 6 số rồi học ngay, không cần mật khẩu. Học sinh chưa có email thì dùng email của bố mẹ.</p>
      <button type="button" onClick={() => router.push(`/auth?next=${encodeURIComponent(window.location.pathname + window.location.hash)}`)} className="btn-primary mt-5 px-7 py-3 cursor-pointer">Đăng nhập và vào học</button>
    </section>
  );
}
