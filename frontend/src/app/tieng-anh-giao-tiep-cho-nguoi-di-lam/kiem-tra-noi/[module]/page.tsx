import ModuleTestPage, { testMetadata } from "@/components/speaking/ModuleTestPage";
import { COURSES } from "@/lib/speaking/courses";
import { FINAL_LEVEL, talkSlug } from "@/lib/speaking/workBase";

type Params = Promise<{ module: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => [...COURSES.work.levels.flatMap((lv) => [String(lv.id), talkSlug(lv.id)]), FINAL_LEVEL].map((module) => ({ module }));
export const generateMetadata = async ({ params }: { params: Params }) => testMetadata("work", (await params).module);

export default async function Page({ params }: { params: Params }) {
  return <ModuleTestPage course="work" module={(await params).module} />;
}
