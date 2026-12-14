import { setRequestLocale } from 'next-intl/server';
import { HeroSection } from '@/components/home/HeroSection';
import { StatsSection } from '@/components/home/StatsSection';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { FeaturedEquipment } from '@/components/home/FeaturedEquipment';
import { TechnologyPreview } from '@/components/home/TechnologyPreview';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="space-y-4">
      <HeroSection />
      <StatsSection />
      <CategoryShowcase />
      <FeaturedEquipment />
      <TechnologyPreview />
    </div>
  );
}
