"use client";
import { useEffect, useRef, useState } from "react";
import { useChosenCourses } from "@/components/speaking/kit";
import { useUserId } from "@/components/speaking/LoginGate";

/** Tên học viên; "" khi chưa biết */
export function useMyName() {
  const userId = useUserId();
  const [me, setMe] = useState({ id: "", name: "" });
  useEffect(() => {
    if (!userId) return;
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/auth/me?userId=${userId}`)
      .then((r) => (r.ok ? r.json() : null)).then((d) => { if (d?.name) setMe({ id: userId, name: d.name }); }).catch(() => {}); // không có tên thì gọi là "bạn"
  }, [userId]);
  return me.id === userId ? me.name : "";
}

/** Thư hiện 1 lần cho mỗi khóa. Đã đọc = khóa "thu/<slug>" trong danh sách khóa đã chọn, nên tự đồng bộ vào tài khoản. */
export function useLetter(slug: string): [boolean, () => void] {
  const userId = useUserId();
  const [chosen, choose] = useChosenCourses();
  return [!!userId && !chosen[`thu/${slug}`], () => { choose(slug, `thu/${slug}`); window.scrollTo({ top: 0 }); }];
}

export default function WelcomeLetter({ course, first, onClose }: { course: string; first: boolean; onClose: () => void }) {
  const name = useMyName();
  const top = useRef<HTMLElement>(null);
  useEffect(() => { window.scrollTo({ top: 0 }); top.current?.focus({ preventScroll: true }); }, []);
  return (
    <section ref={top} tabIndex={-1} aria-label="Thư gửi người học" className="outline-none bg-primary-soft min-h-[calc(100dvh-3.5rem)] md:min-h-[calc(100dvh-4rem)] px-4 py-6 md:py-10 flex flex-col items-center justify-center">
      <div className="letter w-full max-w-[780px] rounded px-6 pt-9 pb-6 md:px-[70px] md:pt-11 md:pb-8 space-y-4">
        <p>Kính gửi {name || "bạn"},</p>
        <p>Cảm ơn bạn đã tham gia khóa học {course}.</p>
        <p>Có thể bạn vừa xong một ngày dài. Có thể bạn từng học tiếng Anh rồi bỏ dở. Dù thế nào, hôm nay bạn đã chọn bắt đầu, và chúng mình rất trân trọng điều đó.</p>
        <p>Khóa học này được làm ra với mong muốn mang kiến thức đến cho bạn, không có chứng chỉ nào ở cuối đường. Vì vậy bạn không cần chạy đua với ai cả. Cứ chậm rãi, thong thả học từng buổi. Sai thì làm lại, quên thì xem lại, mệt thì nghỉ. Bài học vẫn ở đây chờ bạn.</p>
        <p>Sẽ có hôm bạn thấy mình chẳng tiến thêm chút nào. Những hôm ấy, bạn hãy nhớ rằng mỗi từ mới, mỗi câu làm lại đều đang ở lại với bạn. Và đã có Lucy ngồi học cùng bạn.</p>
        <p>Chúc bạn luôn giữ được niềm vui học, gặp nhiều may mắn và thành công trên con đường mình đã chọn.</p>
        <div className="flex items-end justify-between gap-4">
          <img src="/images/lucy/tam-biet.webp" alt="Rồng Lucy vẫy tay chào" width={296} height={309} className="w-28 md:w-32 h-auto -ml-2" />
          <p className="text-right"><span lang="en">Be yourself!</span><br />Lucy Tutor</p>
        </div>
      </div>
      <button type="button" onClick={onClose} className="btn-primary mt-7 px-7 py-3 cursor-pointer">{first ? "Vào bài đầu tiên" : "Vào bài học"}</button>
    </section>
  );
}
