import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Box, Wrench, Shield, ArrowRight, Eye, Sparkles } from 'lucide-react';

export default async function Lab3DPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'lab3d' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Interaktiv 3D Tajriba</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          {t('title')}
        </h1>
        <p className="text-base text-gray-300 leading-relaxed">
          {t('subtitle')}
        </p>
      </div>

      {/* Two Modes Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 1. 3D Explore Mode */}
        <div className="rounded-3xl border border-white/10 bg-deep-blue/60 hover:border-gold/40 hover:shadow-2xl hover:shadow-gold/5 transition-all p-8 flex flex-col justify-between space-y-6 group">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
              <Eye className="w-7 h-7" />
            </div>

            <h2 className="font-heading text-2xl font-bold text-white group-hover:text-gold transition-colors">
              {t('exploreModeTitle')}
            </h2>

            <p className="text-sm text-gray-300 leading-relaxed">
              {t('exploreModeDesc')}
            </p>

            <ul className="space-y-2 text-xs text-gray-400 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>To'liq 360° erkin aylantirish, masshtablash va burchaklarni o'zgartirish</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>Asosiy tashqi agregatlar va komponentlarni belgilash</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>To'r (Wireframe) va studiya yoritish rejimlarini boshqarish</span>
              </li>
            </ul>
          </div>

          <Link
            href="/3d-lab/explore"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-sm uppercase tracking-wider shadow-lg shadow-gold/20 transition-all"
          >
            <span>3D Tadqiqotni boshlash</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 2. Safe Assembly Challenge */}
        <div className="rounded-3xl border border-white/10 bg-deep-blue/60 hover:border-gold/40 hover:shadow-2xl hover:shadow-gold/5 transition-all p-8 flex flex-col justify-between space-y-6 group">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 text-gold flex items-center justify-center">
              <Wrench className="w-7 h-7" />
            </div>

            <h2 className="font-heading text-2xl font-bold text-white group-hover:text-gold transition-colors">
              {t('assemblyModeTitle')}
            </h2>

            <p className="text-sm text-gray-300 leading-relaxed">
              {t('assemblyModeDesc')}
            </p>

            <ul className="space-y-2 text-xs text-gray-400 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>To'g'ri joylashtirishni avtomatik aniqlash (yashil chiroq)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>Xato urinishlarni ogohlantirish (qizil rang va ball kamayishi)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>Vaqt va ball hisoblagichi hamda natijalar monitoringi</span>
              </li>
            </ul>
          </div>

          <Link
            href="/3d-lab/assembly"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-gold text-gold hover:bg-gold hover:text-midnight font-bold text-sm uppercase tracking-wider transition-all"
          >
            <span>Mashqni boshlash</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
