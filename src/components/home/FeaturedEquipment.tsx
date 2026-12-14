'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { allEquipment } from '@/data';
import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { ArrowRight, Flame } from 'lucide-react';

export function FeaturedEquipment() {
  const tHome = useTranslations('home');

  // Pick top 4 featured modern equipment
  const featured = allEquipment.slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold">
            <Flame className="w-4 h-4 text-gold" />
            <span>Eng ilg'or namunalari</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {tHome('featuredTitle')}
          </h2>
          <p className="text-sm text-gray-400 max-w-xl">
            {tHome('featuredSubtitle')}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map((item) => (
          <EquipmentCard key={item.id} equipment={item} viewMode="grid" />
        ))}
      </div>
    </section>
  );
}
