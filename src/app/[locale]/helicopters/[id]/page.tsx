import { notFound } from 'next/navigation';
import { getEquipmentBySlug, getRelatedEquipment } from '@/data';
import { EquipmentDetail } from '@/components/equipment/EquipmentDetail';

export default async function HelicopterDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { id } = await params;
  const equipment = getEquipmentBySlug(id);

  if (!equipment || equipment.category !== 'helicopters') {
    notFound();
  }

  const related = getRelatedEquipment(equipment);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <EquipmentDetail equipment={equipment} relatedEquipment={related} />
    </div>
  );
}
