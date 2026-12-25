import ModuleTestPage, { testMetadata } from "@/components/speaking/ModuleTestPage";
import { COURSES } from "@/lib/speaking/courses";

type Params = Promise<{ module: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => COURSES.work.levels.map((lv) => ({ module: String(lv.id) }));
export const generateMetadata = async ({ params }: { params: Params }) => testMetadata("work", (await params).module);

export default async function Page({ params }: { params: Params }) {
  return <ModuleTestPage course="work" module={(await params).module} />;
}
