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
const description = "Khóa 12 buổi miễn phí: họp, gọi điện, tiếp khách, phỏng vấn, đàm phán bằng tiếng Anh. Tự học với AI 45 phút hoặc học với giáo viên 90 phút.";
const photo = { ...PHOTOS.homeFaq, alt: "Học viên giới thiệu khóa tiếng Anh giao tiếp cho người đi làm" };
export const metadata = pageMetadata({
  title, description, path: WORK_PATH, image: photo,
  keywords: ["tiếng anh giao tiếp cho người đi làm", "khóa học tiếng anh cho người đi làm", "tiếng anh công sở", "phỏng vấn tiếng anh", "thuyết trình tiếng anh", "đàm phán tiếng anh"],
});

const course = ALL_COURSES.find((c) => c.slug === "giao-tiep-nguoi-di-lam")!;
const crumbs = [{ name: "Khóa học", href: "/khoa-hoc" }, { name: "Tiếng Anh giao tiếp cho người đi làm", href: WORK_PATH }];
const faqs: Faq[] = [
  { q: "Tự học và học với giáo viên khác nhau thế nào?", a: "Nội dung và 9 bước giống nhau. Khi tự học (khoảng 45 phút), AI đóng vai người đối thoại, chấm phát âm và sửa câu. Khi học với giáo viên (90 phút), giáo viên dẫn từng bước, đóng vai trực tiếp, hỏi vặn ngoài kịch bản và góp ý tại chỗ. Bạn đổi qua lại lúc nào cũng được." },
  { q: "Trang này có giáo viên dạy kèm không?", a: "Trang cung cấp giáo án, màn hình trình chiếu và phiếu bài tập để giáo viên của bạn dạy. Muốn hỏi về lớp học có giáo viên, hãy liên hệ Lucy Tutor ở cuối trang Khóa học." },
  { q: "Tôi nên bắt đầu từ buổi nào?", a: "Nếu còn ngại mở lời, bắt đầu từ buổi 1. Nếu đã nói được những chuyện thường ngày thì vào Module 2 (B1). Module 3 (B2) dành cho người cần phỏng vấn, thuyết trình và đàm phán. Buổi nào cũng mở sẵn, bạn vào thẳng buổi mình cần cũng được." },
  { q: "AI có nói giống người thật không?", a: "AI có tính cách riêng, phản ứng theo câu bạn nói và đưa ra chuyện bất ngờ giữa chừng, ví dụ khách đòi giảm thêm hay hạn chót bị dời. Càng về module sau, AI càng khó tính. Hiện AI nói theo lượt: bạn nói xong thì AI mới trả lời." },
  { q: "Có mất phí hay cần đăng nhập không?", a: "Khóa học miễn phí. Xem lộ trình và nội dung từng buổi thì không cần tài khoản, bấm vào học mới cần đăng nhập bằng email. Tiến độ được lưu vào tài khoản, đổi máy vẫn học tiếp được. Ghi âm chỉ dùng để nghe ra chữ, không lưu lại." },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ToolJsonLd name={title} path={WORK_PATH} description={description} crumbs={crumbs} faqs={faqs} image={photo} />
      <CourseHero course={course} title={title}
        subtitle="Mỗi buổi là một tình huống thật ở chỗ làm, có mục tiêu phải đạt và chuyện bất ngờ phải xử lý. Nói thử, được sửa, rồi nói lại tốt hơn.">
        <a href="#bat-dau" className="btn-outline min-h-[46px]">Xem 12 buổi học</a>
      </CourseHero>

      <div id="bat-dau" className="learn max-w-6xl mx-auto px-4 sm:px-6 py-8 scroll-mt-16">
        <CourseOverview course="work" />
        <section aria-labelledby="lo-trinh">
          <h2 id="lo-trinh" className="ui-section-title text-2xl mb-6">Nội dung khóa: 3 module, 12 buổi</h2>
          <SpeakingPath course="work" />
        </section>

        <ToolNextSteps links={[
          { href: "/kiem-tra-trinh-do-tieng-anh", label: "Kiểm tra trình độ A1–C1", text: "biết nên vào Module 1, 2 hay 3." },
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
