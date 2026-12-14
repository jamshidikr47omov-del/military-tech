'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Equipment } from '@/types';
import { COUNTRIES, Locale } from '@/lib/constants';
import { EquipmentCard } from './EquipmentCard';
import { EquipmentImage } from './EquipmentImage';
import {
  Shield,
  Box,
  ArrowLeft,
  Calendar,
  Factory,
  Globe,
  CheckCircle2,
  BookOpen,
  Info,
  ExternalLink,
  Layers
} from 'lucide-react';

interface EquipmentDetailProps {
  equipment: Equipment;
  relatedEquipment: Equipment[];
}

export function EquipmentDetail({ equipment, relatedEquipment }: EquipmentDetailProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('equipment');
  const tCat = useTranslations('categories');
  const tSub = useTranslations('subcategories');
  const tCommon = useTranslations('common');

  const countryInfo = COUNTRIES[equipment.countryCode];
  const countryName = countryInfo ? countryInfo[locale] : equipment.countryCode;
  const flag = countryInfo ? countryInfo.flag : '🌐';

  const localizedData = equipment.translations[locale] || equipment.translations.uz;

  return (
    <article className="space-y-12">
      {/* Back button and breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href={`/${equipment.category}`}
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{tCat(equipment.category as any)} ro'yxatiga qaytish</span>
        </Link>

        {equipment.has3DModel && (
          <Link
            href={`/3d-lab/explore?model=${equipment.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-xs uppercase tracking-wider shadow-lg shadow-gold/20 transition-all"
          >
            <Box className="w-4 h-4" />
            <span>{t('open3D')}</span>
          </Link>
        )}
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Hero Image */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-navy/40 shadow-2xl">
            <EquipmentImage imageUrl={equipment.imageUrl} wikiTitle={equipment.wikiTitle} alt={localizedData.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-midnight/90 backdrop-blur-md border border-white/10 text-white">
                {flag} {countryName}
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-gold text-midnight">
                {tCat(equipment.category as any)}
              </span>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          {equipment.galleryImages && equipment.galleryImages.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {equipment.galleryImages.map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-navy/30 hover:border-gold/50 cursor-pointer transition-all"
                >
                  <img src={imgUrl} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Info Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-gold">
              {equipment.officialName}
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {localizedData.name}
            </h1>
            <p className="text-sm text-gray-300 leading-relaxed pt-2">
              {localizedData.description}
            </p>
          </div>

          {/* Key Quick Facts */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-xl border border-white/5 bg-deep-blue/60 text-xs">
            <div>
              <div className="text-gray-400 flex items-center gap-1.5 mb-1">
                <Factory className="w-3.5 h-3.5 text-gold" />
                <span>{tCommon('manufacturer')}</span>
              </div>
              <div className="font-semibold text-white">{equipment.manufacturer}</div>
            </div>

            <div>
              <div className="text-gray-400 flex items-center gap-1.5 mb-1">
                <Globe className="w-3.5 h-3.5 text-gold" />
                <span>{tCommon('country')}</span>
              </div>
              <div className="font-semibold text-white">{countryName}</div>
            </div>

            <div>
              <div className="text-gray-400 flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-gold" />
                <span>{tCommon('year')}</span>
              </div>
              <div className="font-semibold text-white">{equipment.yearIntroduced}</div>
            </div>

            <div>
              <div className="text-gray-400 flex items-center gap-1.5 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{tCommon('status')}</span>
              </div>
              <div className="font-semibold text-emerald-400">
                {equipment.status === 'active' ? tCommon('active') : tCommon('retired')}
              </div>
            </div>
          </div>

          {/* 3D Action Card if available */}
          {equipment.has3DModel && (
            <div className="p-4 rounded-xl border border-gold/30 bg-gold/5 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-xs font-bold uppercase tracking-wider text-gold flex items-center gap-1.5">
                  <Box className="w-4 h-4" /> 3D Virtual Laboratoriya
                </div>
                <div className="text-[11px] text-gray-300">
                  Ushbu qurolning interaktiv 3D modeli mavjud.
                </div>
              </div>
              <Link
                href={`/3d-lab/explore?model=${equipment.id}`}
                className="px-3.5 py-1.5 rounded-lg bg-gold text-midnight font-bold text-xs uppercase tracking-wider hover:bg-gold-light transition-all"
              >
                Ko'rish →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Specifications Table (TTX) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Layers className="w-5 h-5 text-gold" />
          <h2 className="font-heading text-xl font-bold text-white tracking-tight">
            {t('specifications')}
          </h2>
        </div>

        <div className="rounded-2xl border border-white/5 bg-deep-blue/50 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">
            {Object.entries(equipment.specifications).map(([key, value], idx) => (
              <div
                key={key}
                className="flex items-center justify-between px-6 py-3.5 text-xs hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-gray-400 font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </span>
                <span className="font-mono text-white text-right max-w-xs">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Overview and History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Technical Overview */}
        <section className="space-y-3 rounded-2xl border border-white/5 bg-deep-blue/40 p-6">
          <div className="flex items-center gap-2 text-gold">
            <Info className="w-4 h-4" />
            <h3 className="font-heading text-base font-bold text-white">
              {t('technicalOverview')}
            </h3>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            {localizedData.technicalOverview}
          </p>
        </section>

        {/* Development History */}
        <section className="space-y-3 rounded-2xl border border-white/5 bg-deep-blue/40 p-6">
          <div className="flex items-center gap-2 text-gold">
            <BookOpen className="w-4 h-4" />
            <h3 className="font-heading text-base font-bold text-white">
              {t('history')}
            </h3>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            {localizedData.history}
          </p>
        </section>
      </div>

      {/* Components List if available */}
      {equipment.components && equipment.components.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-white tracking-tight">
            {t('components')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {equipment.components.map((comp) => {
              const compName = comp.name[locale] || comp.name.uz;
              const compDesc = comp.description[locale] || comp.description.uz;
              return (
                <div
                  key={comp.id}
                  className="p-4 rounded-xl border border-white/5 bg-deep-blue/60 space-y-1.5"
                >
                  <div className="text-sm font-bold text-gold">{compName}</div>
                  <div className="text-xs text-gray-400 leading-relaxed">{compDesc}</div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Equipment Section */}
      {relatedEquipment && relatedEquipment.length > 0 && (
        <section className="space-y-6 pt-8 border-t border-white/10">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold text-white tracking-tight">
              {t('relatedEquipment')}
            </h2>
            <Link
              href={`/${equipment.category}`}
              className="text-xs font-semibold text-gold hover:text-gold-light"
            >
              Kategoriyadagi barcha texnikalar →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedEquipment.map((item) => (
              <EquipmentCard key={item.id} equipment={item} viewMode="grid" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
