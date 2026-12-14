import { notFound } from 'next/navigation';
import { educationalLessons } from '@/data';
import { LessonViewer } from '@/components/education/LessonViewer';

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { id } = await params;
  const lesson = educationalLessons.find((l) => l.id === id || l.slug === id);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <LessonViewer lesson={lesson} />
    </div>
  );
}
