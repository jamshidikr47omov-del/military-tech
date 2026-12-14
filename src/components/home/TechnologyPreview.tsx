'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Box, Wrench, Shield, ArrowRight, Eye, Sparkles } from 'lucide-react';

export function TechnologyPreview() {
  const tHome = useTranslations('home');
  const tLab = useTranslations('lab3d');

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Innovatsion Ta'lim</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {tHome('techTitle')}
        </h2>
        <p className="text-sm text-gray-400">
          {tHome('techSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 3D Explore Card */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-deep-blue via-midnight to-navy p-8 space-y-6 flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white group-hover:text-gold transition-colors">
              {tLab('exploreModeTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {tLab('exploreModeDesc')}
            </p>
          </div>

          <Link
            href="/3d-lab/explore"
            className="inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-xs uppercase tracking-wider transition-all"
          >
            <span>{tHome('explore3d')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Safe Assembly Card */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-deep-blue via-midnight to-navy p-8 space-y-6 flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white group-hover:text-gold transition-colors">
              {tLab('assemblyModeTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {tLab('assemblyModeDesc')}
            </p>
          </div>

          <Link
            href="/3d-lab/assembly"
            className="inline-flex items-center justify-center gap-2 py-3.5 rounded-xl border border-gold text-gold hover:bg-gold hover:text-midnight font-bold text-xs uppercase tracking-wider transition-all"
          >
            <span>Yig'ish mashqini boshlash</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
