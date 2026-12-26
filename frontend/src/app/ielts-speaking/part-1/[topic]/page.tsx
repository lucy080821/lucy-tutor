import { pageMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import IeltsTopic from "@/components/speaking/IeltsTopic";
import { outlineOf } from "@/lib/courseNav";
import { IELTS } from "@/lib/speaking/ielts";
import { IELTS_PART1 } from "@/lib/speaking/ieltsPart1";
import { PHOTOS } from "@/lib/photos";

type Params = Promise<{ topic: string }>;
const find = async (params: Params) => { const { topic } = await params; return IELTS.lessons.findIndex((l) => l.slug === `part-1/${topic}`); };

export const dynamicParams = false;
export const generateStaticParams = () => IELTS.lessons.map((l) => ({ topic: l.slug.replace("part-1/", "") }));
export async function generateMetadata({ params }: { params: Params }) {
  const l = IELTS.lessons[await find(params)];
  return pageMetadata({
    title: `IELTS Speaking Part 1 ${l.en}`,
    description: `Chủ đề ${l.title} (${l.en}) trong IELTS Speaking Part 1: câu hỏi, câu trả lời mẫu band 6 và 7+, từ vựng, luyện nói với giám khảo AI.`,
    path: `${IELTS.path}/${l.slug}`, image: PHOTOS.ielts,
    keywords: [`ielts speaking part 1 ${l.en.toLowerCase()}`, `${l.en.toLowerCase()} ielts speaking`, "ielts speaking part 1", "câu trả lời mẫu ielts speaking"],
  });
}

export default async function Page({ params }: { params: Params }) {
  const i = await find(params);
  const l = IELTS.lessons[i], after = IELTS.lessons[i + 1];
  const c = IELTS_PART1[l.slug];
  // Chủ đề cuối module → thi thử
  const next = after?.level === l.level ? { href: `${IELTS.path}/${after.slug}`, title: after.title } : { href: `${IELTS.path}/kiem-tra-noi/${l.level}`, title: "Thi thử Part 1" };
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: IELTS.name, href: IELTS.path }, { name: `Part 1: ${l.en}`, href: `${IELTS.path}/${l.slug}` }]} />
      <IeltsTopic key={l.slug} topic={l} outline={outlineOf("ielts-speaking")} content={c} next={next}>
        {/* Có sẵn trong HTML: đọc được khi không bật JS và để Google hiểu trang */}
        <details className="mt-10 ui-card px-5 py-1">
          <summary className="py-4 cursor-pointer"><h2 className="inline font-bold text-primary text-lg">Xem nhanh toàn bộ câu hỏi và câu trả lời mẫu</h2></summary>
          <div className="pb-5 space-y-5">
            {c.questions.map((q) => (
              <div key={q.q}>
                <h3 className="font-bold text-foreground"><span lang="en">{q.q}</span> <span className="font-normal text-muted">{q.vi}</span></h3>
                <p className="mt-1"><b>Khoảng band 6:</b> <span lang="en">{q.b6}</span></p>
                <p className="mt-1"><b>Khoảng band 7+:</b> <span lang="en">{q.b7}</span></p>
              </div>
            ))}
          </div>
        </details>
      </IeltsTopic>
    </>
  );
}
