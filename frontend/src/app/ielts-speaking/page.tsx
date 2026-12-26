import { pageMetadata } from "@/lib/seo";
import { ToolBanner, ToolJsonLd, ToolFaq, ToolCta, RelatedTools, ToolNextSteps, type Faq } from "@/components/tools/ToolPage";
import { IELTS_PATH } from "@/lib/speaking/ielts";
import CourseContent from "@/components/courses/CourseContent";
import { outlineOf } from "@/lib/courseNav";
import { PHOTOS } from "@/lib/photos";

// Từ khoá chính: "ielts speaking part 1"
// Từ khoá phụ: luyện ielts speaking với ai, ielts speaking part 1 topics, câu trả lời mẫu ielts speaking part 1
// (giả thuyết, chưa có số lượt tìm; đo lại bằng tab SEO Performance sau 4–8 tuần)
const title = "IELTS Speaking Part 1, 2, 3: luyện với AI";
const description = "Khóa IELTS Speaking miễn phí: 42 chủ đề Part 1 có câu mẫu, 24 buổi Part 2 và 3, giám khảo AI hỏi, ước tính band và sửa từng câu bạn nói.";
const photo = { ...PHOTOS.ielts, alt: "Học viên cầm máy tính bảng luyện IELTS Speaking" };
export const metadata = pageMetadata({
  title, description, path: IELTS_PATH, image: photo,
  keywords: ["ielts speaking part 1", "luyện ielts speaking", "luyện ielts speaking với ai", "ielts speaking part 1 topics", "câu trả lời mẫu ielts speaking part 1"],
});

const crumbs = [{ name: "IELTS Speaking", href: IELTS_PATH }];
const faqs: Faq[] = [
  { q: "IELTS Speaking Part 1 hỏi gì?", a: "Giám khảo hỏi về bản thân bạn và vài chủ đề quen thuộc như nơi ở, công việc, sở thích, trong 4 đến 5 phút. Phần này thường mở đầu bằng chuyện học tập, công việc hoặc nơi ở, rồi chuyển sang các chủ đề khác." },
  { q: "Part 2 và Part 3 học thế nào?", a: "Mỗi phần có 4 module, mỗi module 3 buổi 40 phút: cách làm, các bẫy hay gặp và luyện đúng thời gian thi. Part 2 chia theo loại thẻ đề (người, nơi chốn, đồ vật, trải nghiệm), Part 3 chia theo loại câu hỏi. Học xong mỗi phần có một bài kiểm tra, cuối khóa có một đề thi thử và một đề thi thật đủ 3 part." },
  { q: "Nên trả lời mỗi câu Part 1 dài bao nhiêu?", a: "Khoảng 2 đến 4 câu. Trả lời thẳng câu hỏi, thêm một lý do, rồi thêm một chi tiết hoặc ví dụ của chính bạn. Trả lời một từ thì không đủ để giám khảo đánh giá, còn nói quá dài thì giám khảo sẽ ngắt." },
  { q: "Có nên học thuộc câu mẫu không?", a: "Không. Hãy mượn cách mở rộng ý và cụm từ, rồi thay bằng chuyện của bạn. Câu trả lời học thuộc nghe đều giọng, lệch câu hỏi và dễ bị giám khảo nhận ra." },
  { q: "Band AI đưa ra có đúng với thi thật không?", a: "Đó là ước tính dựa trên bản chữ của bài nói, theo ba tiêu chí: trôi chảy và mạch lạc, vốn từ, ngữ pháp. AI không chấm phát âm, là tiêu chí thứ tư khi thi thật. Dùng band này để so các lần luyện với nhau." },
  { q: "Có mất phí hay cần đăng nhập không?", a: "Khóa học miễn phí. Xem lộ trình và câu mẫu thì không cần tài khoản, bấm vào học mới cần đăng nhập bằng email. Tiến độ và band được lưu vào tài khoản, đổi máy vẫn học tiếp được. Ghi âm chỉ dùng để nghe ra chữ, không lưu lại." },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ToolJsonLd name={title} path={IELTS_PATH} description={description} crumbs={crumbs} faqs={faqs} image={photo} />
      <ToolBanner badges={["Miễn phí", "Xem trước thoải mái"]} crumbs={crumbs} title="Luyện IELTS Speaking"
        subtitle="Học từng part, nói với giám khảo AI, xem band ước tính và nghe lại câu của chính bạn sau khi sửa. Cuối khóa có đề thi đủ 3 part."
        photo={photo} highlights={["Câu mẫu band 6 và 7+", "Giọng Anh, Mỹ và Úc"]} cta="Xem lộ trình" />

      <CourseContent outline={outlineOf("ielts-speaking")} />
      <div className="learn max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <ToolNextSteps links={[
          { href: "/ielts-band-calculator", label: "Tính band IELTS", text: "gộp điểm bốn kỹ năng thành band Overall." },
          { href: "/cham-writing-mien-phi", label: "Chấm IELTS Writing miễn phí", text: "xem band và lỗi của bài viết." },
          { href: "/cach-phat-am-ed-s-es", label: "Cách phát âm đuôi -ed, -s/-es", text: "tiêu chí phát âm mà AI ở đây không chấm." },
        ]} />
        <ToolFaq faqs={faqs} />
        <ToolCta text="Tạo tài khoản để luyện hội thoại với AI theo chủ đề tự chọn, luyện phát âm và ôn từ vựng mỗi ngày." />
        <RelatedTools current={IELTS_PATH} featured={["/ielts-band-calculator", "/cham-writing-mien-phi", "/tieng-anh-giao-tiep-cho-nguoi-di-lam"]} />
      </div>
    </div>
  );
}
