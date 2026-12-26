import { pageMetadata } from "@/lib/seo";
import { ToolJsonLd, ToolFaq, ToolCta, RelatedTools, ToolNextSteps, type Faq } from "@/components/tools/ToolPage";
import SpeakingPath from "@/components/speaking/SpeakingPath";
import CourseOverview from "@/components/speaking/CourseOverview";
import { RESCUE_PHRASES, SPEAKING_LESSONS, SPEAKING_PATH } from "@/lib/speaking/lessons";
import { PHOTOS } from "@/lib/photos";
import CourseHero from "@/components/courses/CourseHero";
import { ALL_COURSES } from "@/lib/courses";

// Từ khoá chính: "tiếng anh giao tiếp cho trẻ em"
// Từ khoá phụ: tiếng anh giao tiếp cho học sinh, luyện nói tiếng anh cho học sinh tiểu học / THCS, giáo án dạy nói tiếng anh
// (giả thuyết, chưa có số lượt tìm; đo lại bằng tab SEO Performance sau 4–8 tuần)
const title = "Tiếng Anh Giao Tiếp Cho Trẻ Em";
const description = `${SPEAKING_LESSONS.length} buổi luyện nói tiếng Anh miễn phí cho trẻ em: tự học với AI hoặc học cùng giáo viên. Có giáo án 90 phút và phiếu PDF.`;
export const metadata = pageMetadata({
  title, description, path: SPEAKING_PATH, image: PHOTOS.pronunciation,
  keywords: ["tiếng anh giao tiếp cho trẻ em", "tiếng anh giao tiếp cho học sinh", "luyện nói tiếng anh cho học sinh tiểu học", "tiếng anh giao tiếp thcs", "giáo án dạy nói tiếng anh", "nói chuyện với người nước ngoài"],
});

const course = ALL_COURSES.find((c) => c.slug === "giao-tiep-hoc-sinh")!;
const crumbs = [{ name: "Khóa học", href: "/khoa-hoc" }, { name: "Tiếng Anh giao tiếp cho trẻ em", href: SPEAKING_PATH }];
const faqs: Faq[] = [
  { q: "Trang này có mất phí hay cần đăng nhập không?", a: "Khóa học miễn phí. Xem lộ trình và nội dung từng buổi thì không cần tài khoản, bấm vào học mới cần đăng nhập bằng email (có thể dùng email của phụ huynh). Tiến độ được lưu vào tài khoản, đổi máy vẫn học tiếp được." },
  { q: "Con mới học lớp 3, chưa nói được câu nào thì bắt đầu từ đâu?", a: "Bắt đầu từ buổi 1, Chào hỏi và làm quen. Con nghe từng từ, đọc theo, rồi ghép thành câu ngắn. Lớp ghi ở mỗi module chỉ là gợi ý: lớp 7 mất gốc vẫn có thể học từ Module 1." },
  { q: "Giáo viên dùng trang này để dạy thế nào?", a: "Mở một buổi, chọn \"Học với giáo viên\" rồi tích \"Tôi là giáo viên\" để hiện giáo án theo từng bước, rồi bấm Trình chiếu khi dạy qua Zoom hoặc máy chiếu. Mỗi buổi 90 phút, có giáo án PDF, phiếu bài tập kèm đáp án và tin nhắn bài về nhà soạn sẵn để gửi phụ huynh." },
  { q: "Có bài kiểm tra không?", a: "Có. Cuối mỗi module có một bài kiểm tra nói. Cuối khóa, con nói về bản thân mình rồi trò chuyện 10 lượt với AI, AI chấm điểm và chỉ ra câu nên sửa." },
  { q: "AI chấm phát âm có chính xác không?", a: "AI nghe câu con đọc, cho điểm trên 100, chỉ ra từ nào nghe chưa rõ, nghe thành từ gì và cách đặt miệng, lưỡi để sửa. Điểm dựa trên việc máy có nghe ra đúng từ hay không, nên là ước lượng tốt để tự luyện, chưa thay được tai của giáo viên." },
  { q: "Ghi âm của con có bị lưu lại không?", a: "Không. Đoạn ghi âm chỉ gửi đi để chuyển thành chữ rồi bỏ. Phần nói với AI có bộ lọc từ ngữ không phù hợp, và AI không được hỏi địa chỉ, trường học hay số điện thoại. Phụ huynh vẫn nên ngồi cùng các em nhỏ." },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ToolJsonLd name={title} path={SPEAKING_PATH} description={description} crumbs={crumbs} faqs={faqs} image={PHOTOS.pronunciation} />
      <CourseHero course={course} title={title}
        subtitle="Học đúng những câu dùng được khi gặp người nước ngoài: chào hỏi, chỉ đường, mua đồ, rủ bạn đi chơi. Nghe giọng Anh, nói theo, đóng vai rồi trò chuyện với AI.">
        <a href="#bat-dau" className="btn-outline min-h-[46px]">Xem lộ trình</a>
      </CourseHero>

      <div id="bat-dau" className="learn max-w-6xl mx-auto px-4 sm:px-6 py-8 scroll-mt-16">
        <CourseOverview course="kids" />
        <section aria-labelledby="lo-trinh">
          <h2 id="lo-trinh" className="ui-section-title text-2xl mb-6">Nội dung khóa: 4 module</h2>
          <SpeakingPath course="kids" />
        </section>

        <section aria-labelledby="giao-vien" className="mt-12 ui-card p-5 sm:p-7">
          <h2 id="giao-vien" className="ui-section-title text-xl mb-4">Dành cho giáo viên: mở lên là dạy được</h2>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-foreground">
            <li><b className="text-primary">Giáo án từng bước.</b> 9 bước, 90 phút, có câu nói với lớp, lỗi học sinh hay mắc, hoạt động cho lớp 1 kèm 1 và lớp nhóm.</li>
            <li><b className="text-primary">Trình chiếu.</b> Chữ to, chuyển bước bằng phím mũi tên, tắt nghĩa tiếng Việt khi muốn học sinh tự nhớ.</li>
            <li><b className="text-primary">Phiếu bài tập PDF.</b> Nối từ, điền hội thoại, thẻ đóng vai để cắt, tình huống thực tế. Đáp án nằm trong giáo án PDF.</li>
            <li><b className="text-primary">Bài về nhà.</b> Sao chép tin nhắn soạn sẵn kèm link để gửi phụ huynh qua Zalo.</li>
          </ul>
        </section>

        <section aria-labelledby="cuu-nguy" className="mt-12">
          <h2 id="cuu-nguy" className="ui-section-title text-xl mb-4">6 câu cứu nguy khi nói chuyện với người nước ngoài</h2>
          <p className="text-muted mb-4">Người nước ngoài thường nói nhanh hơn trong sách. Thuộc sáu câu này, các em không cần hiểu hết vẫn giữ được cuộc trò chuyện.</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {RESCUE_PHRASES.map((r) => (
              <li key={r.en} className="ui-card p-4"><p className="font-bold text-primary" lang="en">{r.en}</p><p className="text-sm text-muted">{r.vi}</p></li>
            ))}
          </ul>
        </section>

        <ToolNextSteps links={[
          { href: "/phonetics", label: "Bảng phiên âm IPA 44 âm", text: "nghe và xem cách đặt miệng cho âm con hay nói sai." },
          { href: "/cach-phat-am-ed-s-es", label: "Cách phát âm đuôi -ed, -s/-es", text: "nói rõ âm cuối để người nước ngoài nghe ra." },
          { href: "/flashcard-tieng-anh", label: "Flashcard tiếng Anh lớp 1–12", text: "thêm từ vựng theo sách Global Success để có nhiều thứ để nói hơn." },
        ]} />
        <ToolFaq faqs={faqs} />
        <ToolCta text="Tạo tài khoản để luyện hội thoại với AI theo chủ đề tự chọn, luyện phát âm và lưu tiến độ trên mọi thiết bị." />
        <RelatedTools current={SPEAKING_PATH} featured={["/phonetics", "/cach-phat-am-ed-s-es", "/games/lop-3"]} />
      </div>
    </div>
  );
}
