import { getTranslations } from 'next-intl/server';
import { quizQuestions } from '@/data';
import { QuizPlayer } from '@/components/quiz/QuizPlayer';
import { Award, Sparkles } from 'lucide-react';

export default async function QuizPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'quiz' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider">
          <Award className="w-4 h-4" />
          <span>Interaktiv Bilim Sinovi</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-gray-300">
          {t('subtitle')}
        </p>
      </div>

      {/* Quiz Player */}
      <QuizPlayer questions={quizQuestions} topicTitle="Umumiy Harbiy-Texnik va CHQBT Testi" />
    </div>
  );
}
