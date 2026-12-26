import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { IELTS_COURSES, OTHER_COURSES, TOOLS_ONLY, courseStatus, type Course } from "@/lib/courses";
import { PHOTOS } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";
import { SPEAKING_LESSONS, SPEAKING_LEVELS } from "@/lib/speaking/lessons";
import { WORK_LESSONS, WORK_LEVELS } from "@/lib/speaking/work";
import { WORK_BASE, baseHref } from "@/lib/speaking/workBase";

// Từ khoá chính: "khóa học tiếng anh online" · phụ: khóa học ielts online, khóa học phát âm, khóa học tiếng anh giao tiếp
// (giả thuyết, đo lại bằng tab SEO Performance). Trang này cũng nhận phần nội dung dài chuyển từ trang chủ sang:
// công cụ (#cong-cu-mien-phi), luyện cùng AI, hỏi đáp, liên hệ (#lien-he).
export const metadata = pageMetadata({
  title: "Khóa Học Tiếng Anh Online Miễn Phí",
  description: "Lộ trình học tiếng Anh từ cơ bản, trung cấp, nâng cao tới IELTS 4 kỹ năng: phát âm, giao tiếp rồi luyện thi. Học online miễn phí.",
  path: "/khoa-hoc",
  image: PHOTOS.ielts,
  keywords: ["khóa học tiếng anh online", "khóa học tiếng anh online miễn phí", "lộ trình học tiếng anh từ cơ bản đến nâng cao", "khóa học ielts online", "khóa học phát âm tiếng anh", "khóa học tiếng anh giao tiếp"],
});

const LEVEL_TEST = "/kiem-tra-trinh-do-tieng-anh";

// Lộ trình: 3 chặng nền rồi mới tới IELTS. Khóa giao tiếp trải qua cả 3 chặng nên mỗi chặng dẫn vào đúng module của nó.
const [PHAT_AM, WORK, KIDS] = OTHER_COURSES;
type Stop = { href: string; name: string; note: string; status: string; thumb: string };
const stop = (c: Course, levels: readonly { id: number; name: string; grades: string }[], lessons: { slug: string; level: number; href?: string }[], ids: number[], level: string): Stop => {
  const own = levels.filter((l) => ids.includes(l.id));
  const list = lessons.filter((l) => ids.includes(l.level));
  return { href: list[0].href ?? `${c.href}/${list[0].slug}`, name: `${c.name} (${level.toLowerCase().replace(" ", "\u00a0")})`, note: own.map((l) => `Module ${l.id}: ${l.name} (${l.grades.replace("Gợi ý ", "").replace(" ", "\u00a0").replace("–", "\u2060–\u2060")})`).join(", "), status: `${list.length} buổi`, thumb: c.thumb };
};
// Khóa đi làm: module 1–3 là phần nền tảng, 3 cấp tình huống đứng sau
const WORK_ALL = [...WORK_BASE.map((m, i) => ({ id: i + 1, name: m.name, grades: "Nền tảng" })), ...WORK_LEVELS.map((l) => ({ ...l, id: l.id + WORK_BASE.length }))];
const WORK_ALL_LESSONS = [...WORK_BASE.flatMap((m, i) => m.lessons.map((l) => ({ slug: l.slug, level: i + 1, href: baseHref(l.slug) }))), ...WORK_LESSONS.map((l) => ({ slug: l.slug, level: l.level + WORK_BASE.length }))];
const STAGES: { name: string; desc: string; stops: Stop[] }[] = [
  { name: "Cơ bản", desc: "Phát âm cho rõ trước, rồi nói được câu ngắn. Phần giao tiếp chọn một khóa: người đi làm hoặc trẻ em.", work: [1, 2, 3, 4], kids: [1, 2] },
  { name: "Trung cấp", desc: "Nói qua lại nhiều lượt và xử lý được chuyện phát sinh.", work: [5], kids: [3] },
  { name: "Nâng cao", desc: "Nêu ý kiến kèm lý do, thuyết phục người nghe, bất đồng mà vẫn lịch sự.", work: [6], kids: [4] },
].map(({ name, desc, work, kids }, i) => ({
  name, desc,
  stops: [
    ...(i === 0 ? [{ href: PHAT_AM.href, name: PHAT_AM.name, note: PHAT_AM.desc, status: courseStatus(PHAT_AM), thumb: PHAT_AM.thumb }] : []),
    stop(WORK, WORK_ALL, WORK_ALL_LESSONS, work, name),
    stop(KIDS, SPEAKING_LEVELS, SPEAKING_LESSONS, kids, name),
  ],
}));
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
const STAGE = `${WRAP} grid grid-cols-[44px_1fr] lg:grid-cols-[170px_300px_1fr] gap-x-4 lg:gap-x-10`;
const NODE = "absolute z-10 -translate-x-1/2 w-11 h-11 lg:w-16 lg:h-16 rounded-full grid place-items-center ui-serif text-2xl lg:text-4xl";

/** Đoạn đường của 1 chặng: máy tính uốn cong qua số chặng, điện thoại là đường thẳng. */
function Road({ n }: { n: number }) {
  const x = n % 2 ? 22 : 78;
  const d = `M50 0C50 25 ${x} 25 ${x} 50S50 75 50 100`;
  return (
    <div aria-hidden="true" className="relative row-span-2 lg:row-span-1">
      <span className="lg:hidden absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 bg-primary" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="hidden lg:block absolute inset-0 w-full h-full overflow-visible">
        <path d={d} vectorEffect="non-scaling-stroke" stroke="var(--solid)" strokeWidth="34" strokeLinecap={n === 1 ? "round" : "butt"} />
        <path d={d} vectorEffect="non-scaling-stroke" stroke="white" strokeOpacity=".75" strokeWidth="2.5" strokeDasharray="14 12" />
      </svg>
      <span className={`${NODE} left-1/2 top-7 lg:top-1/2 lg:-translate-y-1/2 bg-surface text-primary border-4 border-[var(--solid)] ${n % 2 ? "lg:left-[22%]" : "lg:left-[78%]"}`}>{n}</span>
    </div>
  );
}

function StopRow({ s, onNavy }: { s: Stop; onNavy?: boolean }) {
  const sub = onNavy ? "text-white/85" : "text-muted";
  return (
    <li>
      <Link href={s.href} className="group grid grid-cols-[84px_1fr] sm:grid-cols-[132px_1fr_auto] gap-x-4 sm:gap-x-6 items-center py-4">
        <img src={s.thumb} alt="" width={960} height={540} loading="lazy" className="w-full h-18 sm:h-21 object-cover rounded-xl max-sm:self-start" />
        <span>
          <h3 className="ui-serif text-2xl group-hover:underline decoration-1 underline-offset-4">{s.name}</h3>
          <span className={`block mt-1 ${sub}`}>{s.note}</span>
        </span>
        <span className={`max-sm:col-start-2 max-sm:mt-1 font-bold whitespace-nowrap ${onNavy ? "" : "text-primary"}`}>{s.status}</span>
      </Link>
    </li>
  );
}

export default function CoursesPage() {
  return (
    <div className="bg-background">
      <BreadcrumbJsonLd items={[{ name: "Khóa học", href: "/khoa-hoc" }]} />
      <header className={`${WRAP} grid lg:grid-cols-[1.6fr_1fr] gap-x-14 items-end`}>
        <div className="pt-9 md:pt-12 pb-9">
          <h1 className="ui-serif text-[2.2rem] sm:text-5xl lg:text-[3.5rem]">Khóa học tiếng Anh theo lộ trình, từ cơ bản đến IELTS</h1>
          <p className="mt-4 text-lg text-muted max-w-[36em]">Đi lần lượt cơ bản, trung cấp, nâng cao, rồi mới luyện thi IELTS. Đã có nền thì làm 30 câu kiểm tra trong khoảng 15 phút để biết trình độ và vào thẳng chặng vừa sức.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={STAGES[0].stops[0].href} className="btn-primary min-h-[46px]">Bắt đầu từ cơ bản</Link>
            <Link href={LEVEL_TEST} className="btn-outline min-h-[46px]">Kiểm tra đầu vào</Link>
          </div>
        </div>
        <img src={PHOTOS.placement.src} alt={PHOTOS.placement.alt} width={PHOTOS.placement.width} height={PHOTOS.placement.height} fetchPriority="high" className="hidden lg:block justify-self-center w-[310px] h-auto" />
      </header>

      <section aria-label="Lộ trình học" className="bg-primary-soft lg:pt-10">
        <ol>
          {STAGES.map((st, i) => (
            <li key={st.name} className={STAGE}>
              <Road n={i + 1} />
              <div className="pt-7 lg:py-8 lg:self-center">
                <p className="font-bold text-muted">Chặng {i + 1}</p>
                <h2 className={H2}>{st.name}</h2>
                <p className="mt-2 text-muted">{st.desc}</p>
              </div>
              <ul className="min-w-0 pt-2 pb-5 lg:py-5 lg:self-center divide-y divide-line-strong">
                {st.stops.map((s) => <StopRow key={s.href} s={s} />)}
              </ul>
            </li>
          ))}
          <li className="bg-primary text-white">
            <div className={STAGE}>
              <div aria-hidden="true" className="relative row-span-2 lg:row-span-1">
                <span className="hidden lg:block absolute left-1/2 top-0 h-14 border-l-[2.5px] border-dashed border-white/75" />
                <span className={`${NODE} left-1/2 top-7 lg:top-14 bg-surface text-primary`}>{STAGES.length + 1}</span>
              </div>
              <div className="pt-7 lg:pt-14 flex flex-col">
                <p className="font-bold text-white/85">Chặng {STAGES.length + 1}</p>
                <h2 className={H2}>IELTS</h2>
                <p className="mt-2 text-white/85">Bốn khóa tách riêng từng kỹ năng, yếu kỹ năng nào học trước kỹ năng đó. Cuối khóa là đề thi thử và thi thật.</p>
                <img src={PHOTOS.ielts.src} alt={PHOTOS.ielts.alt} width={PHOTOS.ielts.width} height={PHOTOS.ielts.height} loading="lazy" className="hidden lg:block mt-auto pt-6 w-full h-auto" />
              </div>
              <ul className="min-w-0 pt-2 pb-5 lg:py-10 divide-y divide-white/20">
                {IELTS_COURSES.map((c) => <StopRow key={c.slug} onNavy s={{ href: c.href, name: c.name, note: c.desc, status: courseStatus(c), thumb: c.thumb }} />)}
              </ul>
            </div>
          </li>
        </ol>
      </section>

      <p className={`${WRAP} pt-8 text-muted`}>Bốn buổi đầu của Phát âm, Listening, Reading và Writing học được ngay, không cần tài khoản. Các buổi sau, khóa giao tiếp và Speaking chỉ cần đăng nhập bằng email, miễn phí.</p>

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
