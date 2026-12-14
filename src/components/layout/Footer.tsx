'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Shield, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { CATEGORIES } from '@/lib/constants';

export function Footer() {
  const t = useTranslations();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-t from-black via-deep-blue/80 to-midnight border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-navy p-0.5">
                <div className="w-full h-full bg-midnight rounded-[10px] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-gold" />
                </div>
              </div>
              <div className="flex items-center gap-1.5 font-heading text-lg font-bold">
                <span className="text-white">MILITARY</span>
                <span className="text-gradient-gold">TECHNOLOGY</span>
              </div>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>

            <div className="pt-2 text-xs text-gray-400 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>O'zbekiston Respublikasi, Toshkent shahri</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold" />
                <span>info@militarytechnology.uz</span>
              </div>
            </div>
          </div>

          {/* Independent Categories Column 1 */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-gold mb-4">
              {t('footer.categories')}
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${cat.slug}`}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>{t(`nav.${cat.id}` as any)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column 2 */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-gold mb-4">
              Texnologiyalar
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.slice(4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/${cat.slug}`}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>{t(`nav.${cat.id}` as any)}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/equipment"
                  className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                >
                  Umumiy Katalog →
                </Link>
              </li>
            </ul>
          </div>

          {/* Education & Resources */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-gold mb-4">
              {t('footer.education')}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/uzbekistan" className="text-gray-400 hover:text-white transition-colors">
                  {t('nav.uzbekistan')}
                </Link>
              </li>
              <li>
                <Link href="/education" className="text-gray-400 hover:text-white transition-colors">
                  {t('nav.education')}
                </Link>
              </li>
              <li>
                <Link href="/3d-lab" className="text-gray-400 hover:text-white transition-colors">
                  {t('nav.lab3d')}
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="text-gray-400 hover:text-white transition-colors">
                  {t('nav.quiz')}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-gray-400 hover:text-white transition-colors">
                  {t('nav.admin')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {currentYear} MILITARY TECHNOLOGY. {t('footer.copyright')}</p>
          <div className="flex items-center gap-6">
            <span>O'zbekcha / English / Русский</span>
            <span className="text-gold font-mono text-[11px]">v1.0.0 PRO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
