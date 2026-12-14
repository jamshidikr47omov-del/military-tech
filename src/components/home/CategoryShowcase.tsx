'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { CATEGORIES } from '@/lib/constants';
import {
  Crosshair,
  Plane,
  Shield,
  Fan,
  Radio,
  Target,
  Cpu,
  ArrowRight
} from 'lucide-react';

const categoryIcons: Record<string, any> = {
  firearms: Crosshair,
  aircraft: Plane,
  tanks: Shield,
  helicopters: Fan,
  radar: Radio,
  'air-defense': Target,
  drones: Cpu,
};

export function CategoryShowcase() {
  const tHome = useTranslations('home');
  const tCat = useTranslations('categories');

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-gold">
            Mustaqil Ensiklopediya Bo'limlari
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {tHome('categoriesTitle')}
          </h2>
          <p className="text-sm text-gray-400 max-w-xl">
            {tHome('categoriesSubtitle')}
          </p>
        </div>

        <Link
          href="/equipment"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-light transition-colors"
        >
          <span>{tHome('viewAll')}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((cat) => {
          const Icon = categoryIcons[cat.slug] || Shield;
          return (
            <Link
              key={cat.id}
              href={`/${cat.slug}`}
              className="group rounded-3xl border border-white/5 bg-deep-blue/60 hover:bg-deep-blue hover:border-gold/30 hover:shadow-2xl transition-all duration-300 p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs text-gray-500 font-bold">
                    {cat.targetCount}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-heading text-lg font-bold text-white group-hover:text-gold transition-colors">
                    {tCat(cat.id as any)}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {tCat(`${cat.id}Desc` as any)}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-gold">
                <span>Katalogni ochish</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
