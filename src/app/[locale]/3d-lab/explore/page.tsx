import { getTranslations } from 'next-intl/server';
import { ModelViewer3D } from '@/components/three/ModelViewer3D';

export default async function Explore3DPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ model?: string }>;
}) {
  const { locale } = await params;
  const { model } = await searchParams;
  const t = await getTranslations({ locale, namespace: 'lab3d' });

  const isFighter = model === 'f-22-raptor' || model === 'su-57-felon';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="space-y-1">
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t('exploreModeTitle')}
        </h1>
        <p className="text-sm text-gray-400">
          {t('exploreModeDesc')}
        </p>
      </div>

      <ModelViewer3D
        modelType={isFighter ? 'fighter' : 'firearm'}
        modelTitle={isFighter ? 'F-22A Raptor 5th-Gen Stealth Model' : 'AK-74M Assault Rifle 3D Model'}
      />
    </div>
  );
}
