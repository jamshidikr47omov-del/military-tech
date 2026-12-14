import { getTranslations } from 'next-intl/server';
import { helicoptersData } from '@/data';
import { EquipmentGrid } from '@/components/equipment/EquipmentGrid';

export default async function HelicoptersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'categories' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <EquipmentGrid
        initialEquipment={helicoptersData}
        title={t('helicopters')}
        subtitle={t('helicoptersDesc')}
      />
    </div>
  );
}
