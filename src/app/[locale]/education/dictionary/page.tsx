import { getTranslations } from 'next-intl/server';
import { militaryDictionary } from '@/data';
import { DictionaryView } from '@/components/education/DictionaryView';
import { BookMarked, ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export default async function DictionaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'education' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Back button */}
      <div>
        <Link
          href="/education"
          className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ta'lim markaziga qaytish</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider">
          <BookMarked className="w-4 h-4" />
          <span>Atamalar Bazasi</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t('dictionary')}
        </h1>
        <p className="text-sm text-gray-400 max-w-2xl">
          CHQBT va zamonaviy harbiy texnologiyalarda qo'llaniladigan ilmiy va taktik atamalar.
        </p>
      </div>

      {/* Dictionary component */}
      <DictionaryView terms={militaryDictionary} />
    </div>
  );
}
