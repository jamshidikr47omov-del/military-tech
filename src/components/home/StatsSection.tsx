'use client';

import { useTranslations } from 'next-intl';
import { Shield, Layers, Globe, Box } from 'lucide-react';

export function StatsSection() {
  const t = useTranslations('home');

  const stats = [
    { value: '460+', label: t('statsEquipment'), icon: Shield, color: '#C6A66B' },
    { value: '7', label: t('statsCategories'), icon: Layers, color: '#38BDF8' },
    { value: '30+', label: t('statsCountries'), icon: Globe, color: '#22C55E' },
    { value: '15+', label: t('statsModels3d'), icon: Box, color: '#A855F7' },
  ];

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 mb-16">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 rounded-3xl border border-white/10 bg-deep-blue/80 backdrop-blur-xl shadow-2xl">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl border border-white/5 bg-midnight/50 flex flex-col items-center sm:items-start space-y-2 hover:bg-white/[0.02] transition-colors"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${item.color}15`, color: item.color }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="font-heading text-2xl sm:text-3xl font-black text-white">
                {item.value}
              </div>
              <div className="text-xs text-gray-400 font-medium text-center sm:text-left">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
