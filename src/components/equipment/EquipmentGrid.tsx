'use client';

import { useState, useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Equipment } from '@/types';
import { EquipmentCard } from './EquipmentCard';
import { EquipmentFilters } from './EquipmentFilters';
import { Locale } from '@/lib/constants';
import { AlertCircle } from 'lucide-react';

interface EquipmentGridProps {
  initialEquipment: Equipment[];
  title?: string;
  subtitle?: string;
}

export function EquipmentGrid({ initialEquipment, title, subtitle }: EquipmentGridProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('equipment');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Extract available countries
  const availableCountries = useMemo(() => {
    const set = new Set<string>();
    initialEquipment.forEach((item) => set.add(item.countryCode));
    return Array.from(set);
  }, [initialEquipment]);

  // Filter and sort items
  const filteredEquipment = useMemo(() => {
    return initialEquipment
      .filter((item) => {
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const localized = item.translations[locale] || item.translations.uz;
          const matchName = localized.name.toLowerCase().includes(q);
          const matchOfficial = item.officialName.toLowerCase().includes(q);
          const matchManufacturer = item.manufacturer.toLowerCase().includes(q);
          const matchDesc = localized.description.toLowerCase().includes(q);
          if (!matchName && !matchOfficial && !matchManufacturer && !matchDesc) {
            return false;
          }
        }

        // Country filter
        if (selectedCountry !== 'all' && item.countryCode !== selectedCountry) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return b.yearIntroduced - a.yearIntroduced;
        }
        if (sortBy === 'oldest') {
          return a.yearIntroduced - b.yearIntroduced;
        }
        if (sortBy === 'name_asc') {
          const nameA = (a.translations[locale] || a.translations.uz).name;
          const nameB = (b.translations[locale] || b.translations.uz).name;
          return nameA.localeCompare(nameB);
        }
        if (sortBy === 'name_desc') {
          const nameA = (a.translations[locale] || a.translations.uz).name;
          const nameB = (b.translations[locale] || b.translations.uz).name;
          return nameB.localeCompare(nameA);
        }
        return 0;
      });
  }, [initialEquipment, searchQuery, selectedCountry, sortBy, locale]);

  return (
    <div className="space-y-6">
      {/* Header if provided */}
      {(title || subtitle) && (
        <div className="space-y-2 mb-8">
          {title && <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{title}</h1>}
          {subtitle && <p className="text-gray-400 text-sm sm:text-base max-w-3xl">{subtitle}</p>}
        </div>
      )}

      {/* Filter controls */}
      <EquipmentFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCountry={selectedCountry}
        setSelectedCountry={setSelectedCountry}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
        totalCount={filteredEquipment.length}
        availableCountries={availableCountries}
      />

      {/* Equipment Display */}
      {filteredEquipment.length === 0 ? (
        <div className="rounded-2xl border border-white/5 bg-deep-blue/40 p-12 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-gold mx-auto opacity-70" />
          <h3 className="text-lg font-bold text-white">{t('noResults')}</h3>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Qidiruv so'zini o'zgartiring yoki filtrlarni tozalang.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEquipment.map((item) => (
            <EquipmentCard key={item.id} equipment={item} viewMode="grid" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEquipment.map((item) => (
            <EquipmentCard key={item.id} equipment={item} viewMode="list" />
          ))}
        </div>
      )}
    </div>
  );
}
