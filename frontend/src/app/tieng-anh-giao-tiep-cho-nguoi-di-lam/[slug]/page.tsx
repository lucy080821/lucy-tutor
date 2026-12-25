import LessonPage, { lessonMetadata } from "@/components/speaking/LessonPage";
import { COURSES } from "@/lib/speaking/courses";
import { PHOTOS } from "@/lib/photos";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => COURSES.work.lessons.map((l) => ({ slug: l.slug }));
export const generateMetadata = async ({ params }: { params: Params }) => lessonMetadata("work", (await params).slug, PHOTOS.homeFaq);

export default async function Page({ params }: { params: Params }) {
  return <LessonPage course="work" slug={(await params).slug} />;
}
