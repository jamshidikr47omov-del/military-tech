'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Search, SlidersHorizontal, LayoutGrid, List, X } from 'lucide-react';
import { COUNTRIES, Locale } from '@/lib/constants';

interface EquipmentFiltersProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCountry: string;
  setSelectedCountry: (c: string) => void;
  sortBy: string;
  setSortBy: (s: string) => void;
  viewMode: 'grid' | 'list';
  setViewMode: (v: 'grid' | 'list') => void;
  totalCount: number;
  availableCountries: string[];
}

export function EquipmentFilters({
  searchQuery,
  setSearchQuery,
  selectedCountry,
  setSelectedCountry,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  totalCount,
  availableCountries,
}: EquipmentFiltersProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('equipment');

  const hasActiveFilters = searchQuery !== '' || selectedCountry !== 'all' || sortBy !== 'newest';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCountry('all');
    setSortBy('newest');
  };

  return (
    <div className="space-y-4 mb-8">
      {/* Top Search & View Mode row */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Search Box */}
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('search')}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-white/10 bg-deep-blue/80 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* View Mode Toggle & Results Count */}
        <div className="flex items-center gap-3 justify-between sm:justify-end">
          <span className="text-xs text-gray-400 font-mono">
            {t('resultsCount', { count: totalCount })}
          </span>

          <div className="flex items-center rounded-lg border border-white/10 bg-deep-blue/80 p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                viewMode === 'grid' ? 'bg-gold text-midnight' : 'text-gray-400 hover:text-white'
              }`}
              title={t('gridView')}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                viewMode === 'list' ? 'bg-gold text-midnight' : 'text-gray-400 hover:text-white'
              }`}
              title={t('listView')}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Second Row: Country & Sorting */}
      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/5">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <SlidersHorizontal className="w-3.5 h-3.5 text-gold" />
          <span>{t('filters')}:</span>
        </div>

        {/* Country filter */}
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-white/10 bg-deep-blue/80 text-xs text-white focus:outline-none focus:ring-1 focus:ring-gold"
        >
          <option value="all">{t('allCountries')}</option>
          {availableCountries.map((code) => {
            const country = COUNTRIES[code];
            return (
              <option key={code} value={code}>
                {country ? `${country.flag} ${country[locale]}` : code}
              </option>
            );
          })}
        </select>

        {/* Sort selector */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-white/10 bg-deep-blue/80 text-xs text-white focus:outline-none focus:ring-1 focus:ring-gold"
        >
          <option value="newest">{t('sortNewest')}</option>
          <option value="oldest">{t('sortOldest')}</option>
          <option value="name_asc">{t('sortNameAZ')}</option>
          <option value="name_desc">{t('sortNameZA')}</option>
        </select>

        {/* Reset button */}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-xs text-gold hover:text-gold-light underline flex items-center gap-1 ml-auto"
          >
            <span>{t('resetFilters')}</span>
          </button>
        )}
      </div>
    </div>
  );
}
