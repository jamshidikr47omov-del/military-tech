'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowRight, Shield, Play, Box, Sparkles, Crosshair } from 'lucide-react';

export function HeroSection() {
  const t = useTranslations('home');

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 sm:py-24">
      {/* Background Military Gradient & Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gold/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-navy/60 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-1/4 w-[450px] h-[300px] bg-sky-500/10 rounded-full blur-[130px]" />

        {/* Tactical Crosshair Background Watermarks */}
        <div className="absolute top-16 left-12 opacity-[0.03]">
          <Crosshair className="w-96 h-96 text-gold" />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 backdrop-blur-md text-gold text-xs font-bold uppercase tracking-wider shadow-lg shadow-gold/5">
          <Shield className="w-4 h-4" />
          <span>{t('badge')}</span>
        </div>

        {/* Main Title */}
        <div className="space-y-3">
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none">
            <span className="text-white block sm:inline">HARBIY </span>
            <span className="text-gradient-gold block sm:inline">TEXNOLOGIYA</span>
          </h1>

          <p className="text-lg sm:text-xl font-medium text-gray-300 max-w-2xl mx-auto pt-2">
            {t('heroSubtitle')}
          </p>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
          {t('heroDescription')}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/equipment"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-gold via-gold-light to-gold text-midnight font-heading font-black text-sm uppercase tracking-wider shadow-xl shadow-gold/25 hover:shadow-gold/40 hover:scale-105 transition-all duration-200"
          >
            <span>{t('exploreButton')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/3d-lab"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl border border-gold/30 bg-deep-blue/80 hover:bg-gold/10 hover:border-gold text-gold font-heading font-bold text-sm uppercase tracking-wider transition-all duration-200"
          >
            <Box className="w-4 h-4" />
            <span>{t('labButton')}</span>
          </Link>

          <Link
            href="/education"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-gray-300 hover:text-white font-medium text-sm transition-all duration-200"
          >
            <Play className="w-4 h-4 text-sky-400" />
            <span>{t('learnButton')}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
