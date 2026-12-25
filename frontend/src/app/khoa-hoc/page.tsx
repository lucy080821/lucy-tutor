import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { IELTS_COURSES, OTHER_COURSES, TOOLS_ONLY, courseStatus } from "@/lib/courses";
import { PHOTOS } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

// Từ khoá chính: "khóa học tiếng anh online" · phụ: khóa học ielts online, khóa học phát âm, khóa học tiếng anh giao tiếp
// (giả thuyết, đo lại bằng tab SEO Performance). Trang này cũng nhận phần nội dung dài chuyển từ trang chủ sang:
// công cụ (#cong-cu-mien-phi), luyện cùng AI, hỏi đáp, liên hệ (#lien-he).
export const metadata = pageMetadata({
  title: "Khóa Học Tiếng Anh Online Miễn Phí",
  description: "Khóa giao tiếp cho người đi làm và học sinh lớp 3–9 học ngay, khóa phát âm và IELTS 4 kỹ năng. Kèm công cụ học tiếng Anh miễn phí.",
  path: "/khoa-hoc",
  image: PHOTOS.ielts,
  keywords: ["khóa học tiếng anh online", "khóa học tiếng anh online miễn phí", "khóa học ielts online", "khóa học phát âm tiếng anh", "khóa học tiếng anh giao tiếp"],
});

const LEVEL_TEST = "/kiem-tra-trinh-do-tieng-anh";
const AI_PRACTICE = [
  { href: "/conversation", title: "Luyện nói", desc: "Hội thoại với AI theo ngữ cảnh bạn tự chọn." },
  { href: "/reading", title: "Luyện đọc", desc: "AI ra bài đọc theo cấp độ A1–C1, 10 dạng câu hỏi." },
  { href: "/writing", title: "Luyện viết", desc: "AI chấm chi tiết và lưu lịch sử bài viết." },
  { href: "/pronunciation", title: "Luyện phát âm", desc: "Ghi âm, xem từ nào máy nghe chưa rõ." },
  { href: "/mock-test", title: "Đề thi thử THPT", desc: "Đề ngắn 25 phút hoặc đầy đủ 50 phút." },
  { href: "/grammar-gym", title: "Luyện ngữ pháp", desc: "Bài tập theo chuyên đề, tự chấm điểm." },
];

const FAQS = [
  {
    q: "Học Lucy Tutor có mất phí không?",
    a: "Không. Bạn được học miễn phí, không cần thẻ tín dụng và không bị giới hạn thời gian.",
  },
  {
    q: "Đăng nhập bằng cách nào khi không có mật khẩu?",
    a: "Bạn nhập email, Lucy Tutor gửi về hộp thư một mã 6 số dùng được trong 10 phút. Nhập mã là vào học, lần đầu chỉ cần cho biết thêm tên. Thiết bị được ghi nhớ nên những lần sau không phải nhập lại mã.",
  },
  {
    q: "Có thể cài Lucy Tutor lên điện thoại không?",
    a: "Có. Lucy Tutor là ứng dụng web cài đặt được (PWA). Trên Android và máy tính, bấm nút \"Cài Đặt Ứng Dụng\" trong trang học viên. Trên iPhone (Safari), chọn Chia sẻ → Thêm vào Màn hình chính.",
  },
  {
    q: "Bài Writing và Speaking được chấm như thế nào?",
    a: "Bài viết và bài nói được AI chấm và nhận xét chi tiết. Mỗi nhận xét gồm điểm từng tiêu chí, lỗi cụ thể và gợi ý sửa để bạn biết cần luyện gì tiếp theo.",
  },
  {
    q: "Điểm phát âm có chính xác tuyệt đối không?",
    a: "Không. Điểm phát âm là ước lượng dựa trên công nghệ nhận dạng giọng nói tự động: hệ thống chuyển bản ghi âm thành văn bản rồi so khớp với từ/câu mẫu. Đây không phải phân tích âm vị học chính xác, nhưng giúp bạn phát hiện những từ còn phát âm chưa rõ và nhận góp ý sửa lỗi từ AI.",
  },
];

const H2 = "ui-serif text-3xl md:text-[2.4rem]";
const WRAP = "max-w-[1240px] mx-auto px-5";

export default function CoursesPage() {
  return (
    <div className="bg-background">
      <BreadcrumbJsonLd items={[{ name: "Khóa học", href: "/khoa-hoc" }]} />
      <header className={`${WRAP} pt-9 md:pt-12 pb-9 grid lg:grid-cols-[1.5fr_1fr] gap-x-14 gap-y-4 items-end`}>
        <h1 className="ui-serif text-[2.2rem] sm:text-5xl lg:text-[3.5rem]">Khóa học tiếng Anh, học từng buổi là nói được</h1>
        <p className="text-lg text-muted">Bốn buổi đầu của Listening, Reading, Writing và Phát âm học được ngay, không cần tài khoản. Các buổi sau, khóa giao tiếp và Speaking chỉ cần đăng nhập bằng email.</p>
      </header>

      <section aria-labelledby="ielts" className="bg-primary text-white">
        <div className={`${WRAP} grid lg:grid-cols-[1fr_1.55fr] gap-x-14`}>
          <div className="pt-10 lg:pt-13 flex flex-col items-start gap-4">
            <h2 id="ielts" className={H2}>IELTS, tách riêng từng kỹ năng</h2>
            <p className="text-white/85">Yếu kỹ năng nào học kỹ năng đó. Mỗi khóa có phần nền tảng, rồi luyện từng dạng bài, cuối khóa là đề thi thử và thi thật.</p>
            <Link href={LEVEL_TEST} className="btn-outline min-h-[46px]">Kiểm tra đầu vào</Link>
            <img src={PHOTOS.ielts.src} alt={PHOTOS.ielts.alt} width={PHOTOS.ielts.width} height={PHOTOS.ielts.height} className="hidden lg:block mt-auto w-[360px] h-auto" />
          </div>
          <ul className="py-5 lg:py-10 divide-y divide-white/20">
            {IELTS_COURSES.map((c) => (
              <li key={c.slug}>
                <Link href={c.href} className="group grid grid-cols-[92px_1fr] sm:grid-cols-[148px_1fr_auto] gap-4 sm:gap-6 items-center py-4.5">
                  <img src={c.thumb} alt="" width={960} height={540} loading="lazy" className="w-full h-20 sm:h-23 object-cover rounded-xl" />
                  <span>
                    <h3 className="ui-serif text-[1.7rem] group-hover:underline decoration-1 underline-offset-4">{c.name.replace("IELTS ", "")}</h3>
                    <span className="block mt-1 text-white/85">{c.desc}</span>
                  </span>
                  <span className="max-sm:col-start-2 font-bold whitespace-nowrap">{courseStatus(c)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Phát âm và giao tiếp" className={`${WRAP} py-12 md:py-14`}>
        <ul className="grid md:grid-cols-3 gap-9 md:gap-8">
          {OTHER_COURSES.map((c) => (
            <li key={c.slug}>
              <Link href={c.href} className="group flex flex-col h-full">
                <img src={c.thumb} alt={c.alt} width={960} height={540} loading="lazy" className="w-full aspect-[16/10] object-cover rounded-2xl mb-4" />
                <h2 className="ui-serif text-[1.7rem] group-hover:underline decoration-1 underline-offset-4">{c.name}</h2>
                <span className="block mt-2 mb-2.5 text-muted">{c.desc}</span>
                <span className="mt-auto font-bold text-primary">{courseStatus(c)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="chua-biet" className="bg-primary-soft">
        <div className={`${WRAP} flex items-center gap-14`}>
          <img src={PHOTOS.homeFaq.src} alt="" width={PHOTOS.homeFaq.width} height={PHOTOS.homeFaq.height} loading="lazy" className="hidden md:block h-[290px] w-auto mt-5 self-end" />
          <div className="py-9 space-y-3.5">
            <h2 id="chua-biet" className={H2}>Chưa biết nên học khóa nào?</h2>
            <p className="max-w-[36em]">Làm 30 câu ngữ pháp và từ vựng trong khoảng 15 phút để biết trình độ A1–C1, rồi chọn module vừa sức.</p>
            <Link href={LEVEL_TEST} className="btn-primary min-h-[46px]">Kiểm tra đầu vào</Link>
          </div>
        </div>
      </section>

      <section id="cong-cu-mien-phi" aria-labelledby="cong-cu" className={`${WRAP} pt-14 scroll-mt-16`}>
        <h2 id="cong-cu" className={H2}>Công cụ học tiếng Anh miễn phí</h2>
        <p className="mt-2 text-muted">Dùng ngay, không cần đăng nhập.</p>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {TOOLS_ONLY.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="group flex gap-4">
                <img src={t.thumb} alt="" width={960} height={540} loading="lazy" className="w-28 h-20 shrink-0 object-cover rounded-xl" />
                <span><h3 className="font-bold text-lg leading-snug text-primary group-hover:underline underline-offset-4">{t.title}</h3><span className="block text-muted text-[15px] leading-snug mt-1">{t.desc}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <h2 className={`${H2} mt-14`}>Luyện thêm cùng AI</h2>
        <p className="mt-2 text-muted">Cần đăng nhập bằng email, miễn phí.</p>
        <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
          {AI_PRACTICE.map((p) => (
            <li key={p.href} className="border-t border-line-strong py-4">
              <Link href={p.href} className="group block"><h3 className="font-bold text-lg text-primary group-hover:underline underline-offset-4">{p.title}</h3><span className="text-muted">{p.desc}</span></Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hoi-dap" className={`${WRAP} py-14 grid lg:grid-cols-[1fr_1.9fr] gap-x-14 gap-y-6`}>
        <h2 id="hoi-dap" className={H2}>Câu hỏi thường gặp</h2>
        <div className="border-t border-line-strong">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-line-strong">
              <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-bold text-lg">{f.q}</h3>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 shrink-0 text-primary transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
              </summary>
              <p className="pb-5 max-w-[44em] text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer id="lien-he" className="bg-[#14275f] text-white/85 scroll-mt-16">
        <div className={`${WRAP} py-7 flex flex-wrap justify-between gap-x-8 gap-y-1`}>
          <span className="py-2">© 2026 Lucy Tutor</span>
          <a href="tel:+84869603164" className="py-2 hover:underline">Hotline 0869.603.164</a>
          <a href="mailto:admin@lucytutor.online" className="py-2 hover:underline">admin@lucytutor.online</a>
        </div>
      </footer>
    </div>
  );
}
