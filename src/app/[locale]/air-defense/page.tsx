import { getTranslations } from 'next-intl/server';
import { airDefenseData } from '@/data';
import { EquipmentGrid } from '@/components/equipment/EquipmentGrid';

export default async function AirDefensePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'categories' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <EquipmentGrid
        initialEquipment={airDefenseData}
        title={t('airDefense')}
        subtitle={t('airDefenseDesc')}
      />
    </div>
  );
}
