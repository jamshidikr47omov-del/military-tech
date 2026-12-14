import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { educationalLessons, militaryDictionary } from '@/data';
import {
  GraduationCap,
  BookOpen,
  Clock,
  ArrowRight,
  Target,
  Sparkles,
  BookMarked
} from 'lucide-react';

export default async function EducationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'education' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>CHQBT O'quv Dasturi</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('title')}
          </h1>
          <p className="text-sm text-gray-400 max-w-2xl">
            {t('subtitle')}
          </p>
        </div>

        <Link
          href="/education/dictionary"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-deep-blue/80 hover:bg-deep-blue hover:border-gold/40 text-sm text-gold font-medium transition-all"
        >
          <BookMarked className="w-4 h-4" />
          <span>{t('dictionary')}</span>
        </Link>
      </div>

      {/* Lessons Grid */}
      <div className="space-y-6">
        <h2 className="font-heading text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-gold" />
          <span>{t('lessons')}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationalLessons.map((lesson) => {
            const title = lesson.title[locale as 'uz' | 'en' | 'ru'] || lesson.title.uz;
            const summary = lesson.summary[locale as 'uz' | 'en' | 'ru'] || lesson.summary.uz;

            return (
              <div
                key={lesson.id}
                className="rounded-2xl border border-white/5 bg-deep-blue/60 hover:border-gold/30 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="aspect-[16/9] bg-navy/40 overflow-hidden relative">
                    <img
                      src={lesson.imageUrl}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-gold text-midnight">
                      CHQBT
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span>{t('duration', { min: lesson.durationMinutes })}</span>
                    </div>

                    <h3 className="font-heading text-base font-bold text-white group-hover:text-gold transition-colors line-clamp-2">
                      {title}
                    </h3>

                    <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                      {summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    href={`/education/lessons/${lesson.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gold/10 hover:bg-gold text-gold hover:text-midnight font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <span>{t('startLesson')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dictionary Preview Teaser Card */}
      <section className="rounded-3xl border border-white/10 bg-deep-blue/80 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-wider text-gold flex items-center gap-1.5">
            <BookMarked className="w-4 h-4" />
            <span>Ensiklopediya Lug'ati</span>
          </div>
          <h2 className="font-heading text-2xl font-bold text-white">
            Harbiy Atamalar va Texnik Tushunchalar Lug'ati
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Kalibr, TTX, AESA radarlari, ballistika, superkruiz va boshqa yuzlab harbiy atamalarning batafsil ilmiy izohlari.
          </p>
        </div>

        <Link
          href="/education/dictionary"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-xs uppercase tracking-wider shadow-lg shadow-gold/20 flex-shrink-0 transition-all"
        >
          <span>Lug'atni ochish</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
