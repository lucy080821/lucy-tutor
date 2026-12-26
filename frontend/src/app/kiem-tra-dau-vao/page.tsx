import Link from "next/link";
import EntryTest from "@/components/courses/EntryTest";
import { ToolFaq, ToolJsonLd, type Faq } from "@/components/tools/ToolPage";
import { pageMetadata } from "@/lib/seo";
import { PHOTOS } from "@/lib/photos";

// Từ khoá chính: "kiểm tra đầu vào tiếng anh 4 kỹ năng" · phụ: test đầu vào tiếng anh online, test đầu vào ielts miễn phí
// (giả thuyết, đo lại bằng tab SEO Performance). Bài nhanh 30 câu vẫn ở /kiem-tra-trinh-do-tieng-anh.
const PATH = "/kiem-tra-dau-vao";
const TITLE = "Kiểm Tra Đầu Vào Tiếng Anh 4 Kỹ Năng Miễn Phí";
const DESCRIPTION = "Làm bài nghe, đọc, viết, nói trong khoảng 15 đến 25 phút, biết từng kỹ năng đang ở mức nào từ A1 đến C1 và nên học khóa nào, từ buổi nào.";

export const metadata = pageMetadata({
  title: TITLE, description: DESCRIPTION, path: PATH, image: PHOTOS.placement,
  keywords: ["kiểm tra đầu vào tiếng anh", "kiểm tra đầu vào tiếng anh 4 kỹ năng", "test đầu vào tiếng anh online", "test đầu vào ielts miễn phí", "test trình độ tiếng anh 4 kỹ năng"],
});

const FAQS: Faq[] = [
  { q: "Bài kiểm tra đầu vào mất bao lâu?", a: "Khoảng 15 đến 25 phút. Phần nghe và đọc dừng ở mức vừa sức bạn, nên người mới học làm xong nhanh hơn." },
  { q: "Trình độ được tính như thế nào?", a: "Nghe và đọc đi từ A1 đến C1, mỗi mức một bài 4 câu. Đúng từ 3 câu thì lên mức sau. Viết và nói do AI đọc bài rồi ước tính theo mô tả các mức CEFR. AI không chấm phát âm." },
  { q: "Không có micro thì có làm được không?", a: "Được. Phần nào chưa tiện thì bấm bỏ qua, gợi ý khóa học sẽ tính theo những phần bạn đã làm." },
  { q: "Kết quả có thay chứng chỉ được không?", a: "Không. Kết quả chỉ để chọn khóa và chỗ bắt đầu cho vừa sức." },
];

export default function Page() {
  return (
    <div className="bg-background min-h-[calc(100dvh-4rem)]">
      <ToolJsonLd name={TITLE} path={PATH} description={DESCRIPTION} crumbs={[{ name: "Kiểm tra đầu vào", href: PATH }]} faqs={FAQS} image={PHOTOS.placement} />
      <div className="max-w-[1100px] mx-auto px-4 sm:px-5 py-8 md:py-12">
        <h1 className="ui-serif mb-6 text-3xl md:text-5xl">Kiểm tra đầu vào tiếng Anh 4 kỹ năng</h1>
        <EntryTest intro="Nghe, đọc, viết, nói trong khoảng 15 đến 25 phút. Làm xong biết nên học khóa nào và bắt đầu từ buổi nào. Miễn phí, không cần đăng nhập.">
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <section aria-labelledby="gom-gi">
              <h2 id="gom-gi" className="ui-serif text-3xl">Bài gồm những gì</h2>
              <dl className="mt-4 space-y-4 text-lg">
                <div><dt className="font-bold">Nghe, 3 đến 8 phút</dt><dd>Từ lời giới thiệu ngắn đến cuộc phỏng vấn, giọng Anh, Mỹ và Úc.</dd></div>
                <div><dt className="font-bold">Đọc, 3 đến 8 phút</dt><dd>Từ một tin nhắn đến bài bình luận.</dd></div>
                <div><dt className="font-bold">Viết, 5 phút</dt><dd>Một đoạn ngắn kể cho bạn bè.</dd></div>
                <div><dt className="font-bold">Nói, 4 phút</dt><dd>3 câu hỏi, mỗi câu nói tối đa 1 phút.</dd></div>
              </dl>
              <p className="mt-6">Chỉ muốn biết nhanh ngữ pháp và từ vựng? <Link href="/kiem-tra-trinh-do-tieng-anh" className="font-bold text-primary underline underline-offset-4">Làm bài 30 câu trắc nghiệm</Link></p>
            </section>
            <div className="lg:-mt-12"><ToolFaq faqs={FAQS} /></div>
          </div>
        </EntryTest>
      </div>
    </div>
  );
}
