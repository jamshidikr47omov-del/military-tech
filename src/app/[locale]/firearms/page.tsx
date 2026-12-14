import { getTranslations } from 'next-intl/server';
import { firearmsData } from '@/data';
import { EquipmentGrid } from '@/components/equipment/EquipmentGrid';

export default async function FirearmsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'categories' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <EquipmentGrid
        initialEquipment={firearmsData}
        title={t('firearms')}
        subtitle={t('firearmsDesc')}
      />
    </div>
  );
}
