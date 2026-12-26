import { pageMetadata } from "@/lib/seo";
import { ToolJsonLd, ToolFaq, ToolCta, RelatedTools, ToolNextSteps, type Faq } from "@/components/tools/ToolPage";
import SpeakingPath from "@/components/speaking/SpeakingPath";
import CourseOverview from "@/components/speaking/CourseOverview";
import { WORK_PATH } from "@/lib/speaking/work";
import { PHOTOS } from "@/lib/photos";
import CourseHero from "@/components/courses/CourseHero";
import { ALL_COURSES } from "@/lib/courses";

// Từ khoá chính: "tiếng anh giao tiếp cho người đi làm"
// Từ khoá phụ: khóa học tiếng anh cho người đi làm, tiếng anh công sở, phỏng vấn tiếng anh, thuyết trình tiếng anh
// (giả thuyết, chưa có số lượt tìm; đo lại bằng tab SEO Performance sau 4–8 tuần)
const title = "Tiếng Anh Giao Tiếp Cho Người Đi Làm";
const description = "Khóa 34 buổi miễn phí: phát âm, ngữ pháp, từ vựng công sở, rồi họp, gọi điện, phỏng vấn, đàm phán với AI. Có thi cuối mỗi module.";
const photo = { ...PHOTOS.homeFaq, alt: "Học viên giới thiệu khóa tiếng Anh giao tiếp cho người đi làm" };
export const metadata = pageMetadata({
  title, description, path: WORK_PATH, image: photo,
  keywords: ["tiếng anh giao tiếp cho người đi làm", "khóa học tiếng anh cho người đi làm", "tiếng anh công sở", "phỏng vấn tiếng anh", "thuyết trình tiếng anh", "đàm phán tiếng anh"],
});

const course = ALL_COURSES.find((c) => c.slug === "giao-tiep-nguoi-di-lam")!;
const crumbs = [{ name: "Khóa học", href: "/khoa-hoc" }, { name: "Tiếng Anh giao tiếp cho người đi làm", href: WORK_PATH }];
const faqs: Faq[] = [
  { q: "Khóa học gồm những gì?", a: "Khóa có 6 module, 34 buổi. Ba module nền tảng: Phát âm (6 buổi), Ngữ pháp để nói (8 buổi) và Từ vựng theo chủ đề (8 buổi), mỗi buổi khoảng 25 phút. Ba module tổng hợp có 12 buổi, ghép lại thành tình huống thật ở chỗ làm. Module nào cũng có bài thi, cuối khóa có thêm bài thi gồm phần kiến thức và phần nói." },
  { q: "Phần từ vựng ôn lại thế nào?", a: "Bạn học 96 từ bằng thẻ lật. Từ nào nhớ thì quay lại sau 1 ngày, 6 ngày rồi thưa dần, từ nào quên thì hôm sau gặp lại. Đầu mỗi buổi từ vựng có phần ôn từ tới hạn, hoặc bạn mở Phòng Gym Từ Vựng để ôn mỗi ngày." },
  { q: "Tự học và học với giáo viên khác nhau thế nào?", a: "Hai cách học áp dụng cho 12 buổi tổng hợp, nội dung và 9 bước giống nhau. Ba module nền tảng thì bạn tự học. Khi tự học (khoảng 45 phút), AI đóng vai người đối thoại, chấm phát âm và sửa câu. Khi học với giáo viên (90 phút), giáo viên dẫn từng bước, đóng vai trực tiếp, hỏi vặn ngoài kịch bản và góp ý tại chỗ. Bạn đổi qua lại lúc nào cũng được." },
  { q: "Trang này có giáo viên dạy kèm không?", a: "Trang cung cấp giáo án, màn hình trình chiếu và phiếu bài tập để giáo viên của bạn dạy. Muốn hỏi về lớp học có giáo viên, hãy liên hệ Lucy Tutor ở cuối trang Khóa học." },
  { q: "Tôi nên bắt đầu từ buổi nào?", a: "Mất gốc hoặc lâu không dùng thì học từ Module 1. Nếu nền tảng đã ổn mà còn ngại mở lời, vào Module 4 (A2). Nói được những chuyện thường ngày rồi thì vào Module 5 (B1). Module 6 (B2) dành cho người cần phỏng vấn, thuyết trình và đàm phán. Buổi nào cũng mở sẵn, bạn vào thẳng buổi mình cần cũng được." },
  { q: "AI có nói giống người thật không?", a: "AI có tính cách riêng, phản ứng theo câu bạn nói và đưa ra chuyện bất ngờ giữa chừng, ví dụ khách đòi giảm thêm hay hạn chót bị dời. Càng về module sau, AI càng khó tính. Hiện AI nói theo lượt: bạn nói xong thì AI mới trả lời." },
  { q: "Có mất phí hay cần đăng nhập không?", a: "Khóa học miễn phí. Xem lộ trình thì không cần tài khoản, vào học và làm bài thi mới cần đăng nhập bằng email. Tiến độ được lưu vào tài khoản, đổi máy vẫn học tiếp được. Ghi âm chỉ dùng để nghe ra chữ, không lưu lại." },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ToolJsonLd name={title} path={WORK_PATH} description={description} crumbs={crumbs} faqs={faqs} image={photo} />
      <CourseHero course={course} title={title}
        subtitle="Học phát âm, ngữ pháp và từ vựng vừa đủ để nói, rồi dùng ngay trong tình huống thật ở chỗ làm. AI nghe, sửa câu và chấm bài thi cuối mỗi module.">
        <a href="#bat-dau" className="btn-outline min-h-[46px]">Xem 34 buổi học</a>
      </CourseHero>

      <div id="bat-dau" className="learn max-w-6xl mx-auto px-4 sm:px-6 py-8 scroll-mt-16">
        <section aria-labelledby="lo-trinh">
          <h2 id="lo-trinh" className="ui-section-title text-2xl mb-6">Nội dung khóa: 6 module, 34 buổi</h2>
          <SpeakingPath course="work" />
        </section>
        <div className="mt-12"><CourseOverview course="work" /></div>

        <ToolNextSteps links={[
          { href: "/kiem-tra-trinh-do-tieng-anh", label: "Kiểm tra trình độ A1–C1", text: "biết nên vào module nào." },
          { href: "/cach-phat-am-ed-s-es", label: "Cách phát âm đuôi -ed, -s/-es", text: "nói rõ âm cuối để người nghe không phải hỏi lại." },
          { href: "/phonetics", label: "Bảng phiên âm IPA 44 âm", text: "xem cách đặt miệng cho âm bạn hay nói sai." },
        ]} />
        <ToolFaq faqs={faqs} />
        <ToolCta text="Tạo tài khoản để luyện hội thoại với AI theo chủ đề tự chọn, luyện phát âm và lưu tiến độ trên mọi thiết bị." />
        <RelatedTools current={WORK_PATH} featured={["/kiem-tra-trinh-do-tieng-anh", "/phonetics", "/cach-phat-am-ed-s-es"]} />
      </div>
    </div>
  );
}
