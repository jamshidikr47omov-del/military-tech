'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { LOCALES, LOCALE_NAMES, LOCALE_FLAGS, Locale } from '@/lib/constants';

export function LanguageSwitcher() {
  const currentLocale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (nextLocale: Locale) => {
    setIsOpen(false);
    if (nextLocale !== currentLocale) {
      router.replace(pathname, { locale: nextLocale });
    }
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-deep-blue/80 hover:bg-navy/80 hover:border-gold/40 text-sm font-medium text-white transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-gold"
        aria-expanded={isOpen}
      >
        <Globe className="w-4 h-4 text-gold" />
        <span className="hidden sm:inline-flex items-center gap-1.5">
          <span>{LOCALE_FLAGS[currentLocale]}</span>
          <span>{LOCALE_NAMES[currentLocale]}</span>
        </span>
        <span className="sm:hidden font-mono uppercase text-xs">{currentLocale}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 rounded-xl border border-white/10 bg-midnight/95 backdrop-blur-xl shadow-2xl py-1 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 border-b border-white/5">
            Tilni tanlang / Select Language
          </div>
          {LOCALES.map((locale) => (
            <button
              key={locale}
              onClick={() => handleSelect(locale)}
              className={`w-full flex items-center justify-between px-3.5 py-2 text-sm text-left transition-colors ${
                currentLocale === locale
                  ? 'bg-gold/15 text-gold font-medium'
                  : 'text-gray-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">{LOCALE_FLAGS[locale]}</span>
                <span>{LOCALE_NAMES[locale]}</span>
              </div>
              {currentLocale === locale && <Check className="w-4 h-4 text-gold" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
