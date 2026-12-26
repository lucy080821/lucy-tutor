import ModuleTestPage, { testMetadata } from "@/components/speaking/ModuleTestPage";
import { COURSES } from "@/lib/speaking/courses";
import { FINAL_LEVEL } from "@/lib/speaking/workBase";

type Params = Promise<{ module: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => [...COURSES.kids.levels.map((lv) => String(lv.id)), FINAL_LEVEL].map((module) => ({ module }));
export const generateMetadata = async ({ params }: { params: Params }) => testMetadata("kids", (await params).module);

export default async function Page({ params }: { params: Params }) {
  return <ModuleTestPage course="kids" module={(await params).module} />;
}
