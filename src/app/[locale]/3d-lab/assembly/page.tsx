import { getTranslations } from 'next-intl/server';
import { SafeAssemblyChallenge } from '@/components/three/SafeAssemblyChallenge';

export default async function AssemblyChallengePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'lab3d' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="space-y-1">
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t('assemblyModeTitle')}
        </h1>
        <p className="text-sm text-gray-400">
          {t('assemblyModeDesc')}
        </p>
      </div>

      <SafeAssemblyChallenge />
    </div>
  );
}
