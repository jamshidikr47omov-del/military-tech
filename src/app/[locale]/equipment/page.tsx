import { getTranslations } from 'next-intl/server';
import { allEquipment } from '@/data';
import { EquipmentGrid } from '@/components/equipment/EquipmentGrid';

export default async function EquipmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'equipment' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <EquipmentGrid
        initialEquipment={allEquipment}
        title={t('title')}
        subtitle={t('subtitle')}
      />
    </div>
  );
}
