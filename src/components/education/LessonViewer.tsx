'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { EducationalLesson } from '@/types';
import { Locale } from '@/lib/constants';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Share2,
  ChevronRight,
  Target
} from 'lucide-react';

interface LessonViewerProps {
  lesson: EducationalLesson;
}

export function LessonViewer({ lesson }: LessonViewerProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('education');

  const [isCompleted, setIsCompleted] = useState(false);

  const title = lesson.title[locale] || lesson.title.uz;
  const summary = lesson.summary[locale] || lesson.summary.uz;
  const content = lesson.content[locale] || lesson.content.uz;
  const objectives = lesson.objectives[locale] || lesson.objectives.uz;

  return (
    <article className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3 text-xs">
          <span className="px-2.5 py-1 rounded-md bg-gold/10 border border-gold/30 text-gold font-bold uppercase tracking-wider">
            CHQBT Darsi
          </span>
          <span className="flex items-center gap-1 text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            <span>{t('duration', { min: lesson.durationMinutes })}</span>
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
          {title}
        </h1>

        <p className="text-base text-gray-300 leading-relaxed border-l-2 border-gold pl-4 italic">
          {summary}
        </p>
      </header>

      {/* Featured Lesson Cover Image */}
      {lesson.imageUrl && (
        <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden border border-white/10 bg-navy/40 shadow-xl">
          <img src={lesson.imageUrl} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
        </div>
      )}

      {/* Learning Objectives Box */}
      {objectives && objectives.length > 0 && (
        <div className="p-5 rounded-2xl border border-white/10 bg-deep-blue/60 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
            <Target className="w-4 h-4" />
            <span>Darsning asosiy o'quv maqsadlari:</span>
          </div>

          <ul className="space-y-2">
            {objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Lesson Content Body */}
      <div className="rounded-2xl border border-white/5 bg-deep-blue/40 p-6 sm:p-8 text-gray-200 space-y-6 text-sm leading-relaxed whitespace-pre-line font-sans">
        {content}
      </div>

      {/* Mark Completed and Actions Footer */}
      <footer className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={() => setIsCompleted(!isCompleted)}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all ${
            isCompleted
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
              : 'bg-gold hover:bg-gold-light text-midnight shadow-lg shadow-gold/20'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? t('completed') : t('markCompleted')}</span>
        </button>

        <div className="text-xs text-gray-400">
          Ushbu dars CHQBT o'quv dasturi asosida tuzilgan.
        </div>
      </footer>
    </article>
  );
}
