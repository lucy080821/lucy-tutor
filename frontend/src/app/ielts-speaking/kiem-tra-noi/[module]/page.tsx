import { pageMetadata } from "@/lib/seo";
import { CourseFrame } from "@/components/speaking/SpeakingPath";
import IeltsMock from "@/components/speaking/IeltsMock";
import { IELTS, OPENERS } from "@/lib/speaking/ielts";
import { IELTS_PART1 } from "@/lib/speaking/ieltsPart1";
import { IELTS_TESTS } from "@/lib/speaking/ieltsTests";

type Params = Promise<{ module: string }>;
export const dynamicParams = false;
export const generateStaticParams = () => [...IELTS.levels.map((l) => String(l.id)), ...IELTS_TESTS.map((t) => t.id)].map((module) => ({ module }));
// noindex: đề bốc ngẫu nhiên, không phải nội dung để tìm kiếm
export const generateMetadata = async ({ params }: { params: Params }) => {
  const { module } = await params;
  const test = IELTS_TESTS.find((t) => t.id === module);
  return {
    ...pageMetadata({ title: test ? `IELTS Speaking: ${test.title}` : `Thi thử IELTS Speaking Part 1, Module ${module}`, description: test ? `${test.title}: ${test.what} AI ước tính band và sửa từng câu.` : "Thi thử IELTS Speaking Part 1: giám khảo hỏi liên tục 5 phút như thi thật, AI ước tính band và sửa từng câu.", path: `${IELTS.path}/kiem-tra-noi/${module}`, keywords: ["thi thử ielts speaking part 1"] }),
    robots: { index: false, follow: true },
  };
};

export default async function Page({ params }: { params: Params }) {
  const { module } = await params;
  const test = IELTS_TESTS.find((t) => t.id === module);
  if (test) return (
    <CourseFrame course="ielts" level={0} current={test.title}>
      <h1 className="learn-title">IELTS Speaking: {test.title}</h1>
      <p className="text-muted mt-2 mb-6">Khoảng {test.minutes} phút. {test.what}</p>
      <IeltsMock test={test.id} />
    </CourseFrame>
  );
  const lv = IELTS.levels[Number(module) - 1];
  // Chủ đề của module + nhóm câu mở đầu
  const topics = IELTS.lessons.filter((l) => l.level === lv.id || OPENERS.includes(l.slug));
  const pool = Object.fromEntries(topics.map((l) => [l.slug, [...IELTS_PART1[l.slug].questions, ...IELTS_PART1[l.slug].more].map(({ q, vi }) => ({ q, vi }))]));
  return (
    <CourseFrame course="ielts" level={lv.id} current="Thi thử">
      <h1 className="learn-title">Thi thử IELTS Speaking Part 1</h1>
      <p className="text-muted mt-2 mb-6">Module {lv.id}: {lv.name}. Giám khảo hỏi liên tục về 3 chủ đề trong 4 đến 5 phút, như khi thi thật.</p>
      <IeltsMock level={lv.id} pool={pool} />
    </CourseFrame>
  );
}
