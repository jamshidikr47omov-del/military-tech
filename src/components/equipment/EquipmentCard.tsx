'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Equipment } from '@/types';
import { COUNTRIES, Locale } from '@/lib/constants';
import { Box, ArrowRight, ShieldCheck, Flame } from 'lucide-react';
import { EquipmentImage } from './EquipmentImage';

interface EquipmentCardProps {
  equipment: Equipment;
  viewMode?: 'grid' | 'list';
}

export function EquipmentCard({ equipment, viewMode = 'grid' }: EquipmentCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('equipment');
  const tCat = useTranslations('categories');
  const tSub = useTranslations('subcategories');
  const tCommon = useTranslations('common');

  const countryInfo = COUNTRIES[equipment.countryCode];
  const countryName = countryInfo ? countryInfo[locale] : equipment.countryCode;
  const flag = countryInfo ? countryInfo.flag : '🌐';

  const localizedData = equipment.translations[locale] || equipment.translations.uz;

  if (viewMode === 'list') {
    return (
      <div className="group rounded-2xl border border-white/5 bg-deep-blue/60 hover:bg-deep-blue/90 hover:border-gold/30 transition-all duration-300 p-4 sm:p-5 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center flex-1">
          {/* Thumbnail */}
          <div className="relative w-full sm:w-36 h-28 rounded-xl overflow-hidden bg-navy/40 flex-shrink-0">
            <EquipmentImage imageUrl={equipment.imageUrl} wikiTitle={equipment.wikiTitle} alt={localizedData.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            {equipment.has3DModel && (
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-gold text-midnight flex items-center gap-1 shadow-md">
                <Box className="w-3 h-3" /> 3D
              </span>
            )}
          </div>

          {/* Details */}
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-white/5 border border-white/10 text-gray-300">
                {tCat(equipment.category as any)}
              </span>
              <span className="text-xs text-gray-400">
                {flag} {countryName}
              </span>
              <span className="text-xs text-gray-400">• {equipment.yearIntroduced}</span>
            </div>

            <h3 className="font-heading text-lg font-bold text-white group-hover:text-gold transition-colors">
              {localizedData.name}
            </h3>

            <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
              {localizedData.description}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end pt-3 md:pt-0 border-t md:border-t-0 border-white/5">
          <Link
            href={`/${equipment.category}/${equipment.slug}`}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold/10 hover:bg-gold text-gold hover:text-midnight font-medium text-sm transition-all duration-200"
          >
            <span>Batafsil / View</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  // Grid Mode (Standard Card)
  return (
    <div className="group rounded-2xl border border-white/5 bg-deep-blue/60 hover:bg-deep-blue/90 hover:border-gold/30 hover:shadow-2xl hover:shadow-black/40 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Top Image Box */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy/40">
        <EquipmentImage imageUrl={equipment.imageUrl} wikiTitle={equipment.wikiTitle} alt={localizedData.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

        <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent opacity-60" />

        {/* Badges on image */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide bg-midnight/80 backdrop-blur-md border border-white/10 text-gray-200">
            {flag} {countryName}
          </span>
          {equipment.has3DModel && (
            <span className="px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-gold text-midnight flex items-center gap-1 shadow-lg shadow-gold/20">
              <Box className="w-3 h-3" /> 3D
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-gray-300">
          <span className="font-mono bg-midnight/70 px-2 py-0.5 rounded backdrop-blur-sm">
            {equipment.yearIntroduced}
          </span>
          <span className="truncate max-w-[150px] text-right font-medium text-gray-300">
            {equipment.manufacturer}
          </span>
        </div>
      </div>

      {/* Body Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
              {tCat(equipment.category as any)}
            </span>
            {equipment.generation && (
              <span className="text-[10px] uppercase font-bold tracking-wider text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                {equipment.generation}
              </span>
            )}
          </div>

          <h3 className="font-heading text-lg font-bold text-white group-hover:text-gold transition-colors line-clamp-1">
            {localizedData.name}
          </h3>

          <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
            {localizedData.description}
          </p>
        </div>

        {/* Bottom Action Footer */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-gray-400 font-mono">
            {equipment.status === 'active' ? (
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {tCommon('active')}
              </span>
            ) : (
              tCommon('retired')
            )}
          </span>

          <Link
            href={`/${equipment.category}/${equipment.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-gold-light group-hover:translate-x-0.5 transition-transform"
          >
            <span>{tCommon('readMore')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
