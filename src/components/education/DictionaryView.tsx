'use client';

import { useState, useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { MilitaryTerm } from '@/types';
import { Locale } from '@/lib/constants';
import { Search, BookOpen, Hash } from 'lucide-react';

interface DictionaryViewProps {
  terms: MilitaryTerm[];
}

export function DictionaryView({ terms }: DictionaryViewProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('education');

  const [search, setSearch] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string>('all');

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    terms.forEach((t) => set.add(t.letter.toUpperCase()));
    return Array.from(set).sort();
  }, [terms]);

  const filteredTerms = useMemo(() => {
    return terms.filter((item) => {
      if (selectedLetter !== 'all' && item.letter.toUpperCase() !== selectedLetter) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const termText = (item.term[locale] || item.term.uz).toLowerCase();
        const defText = (item.definition[locale] || item.definition.uz).toLowerCase();
        if (!termText.includes(q) && !defText.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [terms, search, selectedLetter, locale]);

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchTerm')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-deep-blue/80 text-white text-sm focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        {/* Alphabet Pills */}
        <div className="flex flex-wrap items-center gap-1.5 justify-center sm:justify-end">
          <button
            onClick={() => setSelectedLetter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedLetter === 'all'
                ? 'bg-gold text-midnight font-bold'
                : 'bg-deep-blue/80 text-gray-300 hover:bg-white/10'
            }`}
          >
            {t('allLetters')}
          </button>
          {availableLetters.map((letter) => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                selectedLetter === letter
                  ? 'bg-gold text-midnight'
                  : 'bg-deep-blue/80 text-gray-300 hover:bg-white/10'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* Terms Dictionary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTerms.map((term) => {
          const termTitle = term.term[locale] || term.term.uz;
          const definition = term.definition[locale] || term.definition.uz;

          return (
            <div
              key={term.id}
              className="p-5 rounded-2xl border border-white/5 bg-deep-blue/60 hover:bg-deep-blue hover:border-gold/20 transition-all space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-lg font-bold text-white text-gradient-gold">
                  {termTitle}
                </h3>
                <span className="w-6 h-6 rounded-md bg-gold/10 text-gold flex items-center justify-center text-xs font-mono font-bold">
                  {term.letter}
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed pt-1">
                {definition}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
