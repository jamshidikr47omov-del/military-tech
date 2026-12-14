import { getTranslations } from 'next-intl/server';
import { allEquipment, educationalLessons, quizQuestions } from '@/data';
import { CATEGORIES, COUNTRIES } from '@/lib/constants';
import {
  Shield,
  Layers,
  GraduationCap,
  HelpCircle,
  Plus,
  Trash2,
  Edit,
  Search,
  ExternalLink,
  Box,
  BarChart3,
  TrendingUp,
  Globe
} from 'lucide-react';
import { Link } from '@/i18n/navigation';

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'admin' });

  const totalEquipment = allEquipment.length;
  const totalCategories = CATEGORIES.length;
  const totalLessons = educationalLessons.length;
  const totalQuizzes = quizQuestions.length;
  const models3DCount = allEquipment.filter((e) => e.has3DModel).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mb-1">
            <Shield className="w-4 h-4" />
            <span>Xizmat Boshqaruvi</span>
          </div>
          <h1 className="font-heading text-3xl font-extrabold text-white tracking-tight">
            {t('title')}
          </h1>
          <p className="text-xs text-gray-400">
            Qurollar bazasi, toifalar, ta'limiy darslar va testlarni boshqarish konsoli
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-xs uppercase tracking-wider shadow-lg shadow-gold/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{t('addEquipment')}</span>
        </button>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-5 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
          <div className="text-gray-400 text-xs flex items-center justify-between">
            <span>{t('equipmentCount')}</span>
            <Shield className="w-4 h-4 text-gold" />
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
            {totalEquipment}
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> 7 ta mustaqil kategoriya
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
          <div className="text-gray-400 text-xs flex items-center justify-between">
            <span>{t('categoriesCount')}</span>
            <Layers className="w-4 h-4 text-sky-400" />
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
            {totalCategories}
          </div>
          <div className="text-[11px] text-gray-400">Mustaqil bo'limlar</div>
        </div>

        <div className="p-5 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
          <div className="text-gray-400 text-xs flex items-center justify-between">
            <span>{t('lessonsCount')}</span>
            <GraduationCap className="w-4 h-4 text-purple-400" />
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
            {totalLessons}
          </div>
          <div className="text-[11px] text-emerald-400">CHQBT rejasi</div>
        </div>

        <div className="p-5 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
          <div className="text-gray-400 text-xs flex items-center justify-between">
            <span>{t('quizzesCount')}</span>
            <HelpCircle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
            {totalQuizzes}
          </div>
          <div className="text-[11px] text-gray-400">Faol test savollari</div>
        </div>

        <div className="col-span-2 lg:col-span-1 p-5 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
          <div className="text-gray-400 text-xs flex items-center justify-between">
            <span>3D Modellar</span>
            <Box className="w-4 h-4 text-gold" />
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-gold">
            {models3DCount}
          </div>
          <div className="text-[11px] text-gray-400">WebGL interaktiv</div>
        </div>
      </div>

      {/* Equipment Management Data Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-white">
            Mavjud qurollar reyestri
          </h2>
          <span className="text-xs text-gray-400 font-mono">
            Jami: {totalEquipment} dona
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-deep-blue/40 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-midnight/80 border-b border-white/10 text-gray-400 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Qurol nomi</th>
                  <th className="px-5 py-3.5">Kategoriya</th>
                  <th className="px-5 py-3.5">Davlat</th>
                  <th className="px-5 py-3.5">Ishlab chiqaruvchi</th>
                  <th className="px-5 py-3.5">Yil</th>
                  <th className="px-5 py-3.5">3D</th>
                  <th className="px-5 py-3.5 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                {allEquipment.map((item) => {
                  const localized = item.translations[locale as 'uz' | 'en' | 'ru'] || item.translations.uz;
                  const country = COUNTRIES[item.countryCode];
                  return (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4 font-semibold text-white">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.imageUrl}
                            alt={localized.name}
                            className="w-10 h-7 rounded object-cover bg-navy/40"
                          />
                          <div>
                            <div>{localized.name}</div>
                            <div className="text-[10px] text-gray-500 font-mono">{item.officialName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-gray-300">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-medium">
                        {country?.flag} {country ? country[locale as 'uz' | 'en' | 'ru'] : item.countryCode}
                      </td>
                      <td className="px-5 py-4 text-gray-400 max-w-[180px] truncate">
                        {item.manufacturer}
                      </td>
                      <td className="px-5 py-4 font-mono">{item.yearIntroduced}</td>
                      <td className="px-5 py-4">
                        {item.has3DModel ? (
                          <span className="text-[10px] font-bold text-gold bg-gold/10 px-1.5 py-0.5 rounded border border-gold/20">
                            HA
                          </span>
                        ) : (
                          <span className="text-gray-600">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/${item.category}/${item.slug}`}
                            className="p-1 rounded text-gray-400 hover:text-white"
                            title="Ko'rish"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            className="p-1 rounded text-gray-400 hover:text-gold"
                            title="Tahrirlash"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            className="p-1 rounded text-gray-400 hover:text-rose-400"
                            title="O'chirish"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
