"use client";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getSessionUserId } from "@/lib/session";
import { useChosenCourses } from "./kit";

const subscribe = (cb: () => void) => { window.addEventListener("storage", cb); return () => window.removeEventListener("storage", cb); };

/** Trang khóa học ai cũng xem được; vào học thì mới cần đăng nhập, xong quay lại đúng bài.
 *  Đăng nhập rồi vào học = đã chọn khóa đó (`course` là slug trong lib/courses.ts).
 *  `page`: trang chưa có khung và tiêu đề riêng thì gate tự dựng cho người chưa đăng nhập. */
export default function LoginGate({ course, what, page, children }: { course: string; what: string; page?: { title: string; goal: string }; children: ReactNode }) {
  const router = useRouter();
  const signedIn = useSyncExternalStore(subscribe, () => !!getSessionUserId(), () => null);
  const [chosen, choose] = useChosenCourses();
  const isNew = !!signedIn && !chosen[course];
  useEffect(() => { if (isNew) choose(course); });
  if (signedIn) return children;
  const framed = (card: ReactNode) => !page ? card : (
    <div className="max-w-3xl mx-auto px-5 py-10 min-h-[60vh]">
      <h1 className="ui-serif text-3xl md:text-4xl">{page.title}</h1>
      <p className="mt-3 mb-7 text-lg text-muted">{page.goal}</p>
      {card}
    </div>
  );
  if (signedIn === null) return framed(<div className="ui-card min-h-60" aria-busy="true" />); // HTML từ máy chủ: chưa biết đã đăng nhập hay chưa
  return framed(
    <section aria-labelledby="dang-nhap" className="ui-card p-5 sm:p-8">
      <h2 id="dang-nhap" className="text-xl font-bold text-foreground">Đăng nhập để vào {what}</h2>
      <p className="mt-2 text-foreground">Miễn phí. Nhập email, nhận mã 6 số rồi học ngay, không cần mật khẩu. Học sinh chưa có email thì dùng email của bố mẹ.</p>
      <button type="button" onClick={() => router.push(`/auth?next=${encodeURIComponent(window.location.pathname + window.location.hash)}`)} className="btn-primary mt-5 px-7 py-3 cursor-pointer">Đăng nhập và vào học</button>
    </section>
  );
}
