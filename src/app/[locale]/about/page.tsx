import { getTranslations } from 'next-intl/server';
import { Shield, Target, BookOpen, Layers, Award } from 'lucide-react';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-navy p-0.5 mx-auto shadow-2xl">
          <div className="w-full h-full bg-midnight rounded-[14px] flex items-center justify-center">
            <Shield className="w-8 h-8 text-gold" />
          </div>
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl font-black text-white tracking-tight">
          {t('title')}
        </h1>
        <p className="text-base sm:text-lg text-gray-300">
          {t('subtitle')}
        </p>
      </div>

      {/* Mission Card */}
      <div className="p-8 rounded-3xl border border-white/10 bg-deep-blue/60 space-y-4 shadow-xl">
        <h2 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
          <Target className="w-6 h-6 text-gold" />
          <span>{t('mission')}</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          {t('missionText')}
        </p>
        <p className="text-sm text-gray-400 leading-relaxed">
          «MILITARY TECHNOLOGY» portali O'zbekiston Respublikasi maktablari, litsey va kollejlaridagi Chaqiriqqacha boshlang'ich tayyorgarlik (CHQBT) fani o'qituvchilari, o'quvchilari, oliy harbiy ta'lim muassasalari kursantlari hamda zamonaviy harbiy-texnik taraqqiyotga qiziquvchilar uchun professional milliy va xalqaro axborot-ta'lim maydoni sifatida yaratilgan.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-white/5 bg-deep-blue/40 space-y-2">
          <BookOpen className="w-6 h-6 text-gold" />
          <h3 className="font-heading text-lg font-bold text-white">Xolis va Tasdiqlangan Ma'lumotlar</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Barcha qurollanma modellari, ularning taktik-texnik parametrlari va yaratilish tarixi faqatgina rasmiy va ochiq ilmiy manbalarga asoslangan.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-white/5 bg-deep-blue/40 space-y-2">
          <Layers className="w-6 h-6 text-sky-400" />
          <h3 className="font-heading text-lg font-bold text-white">7 ta Mustaqil Kategoriya</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            O'qotar qurollar, qiruvchi aviatsiya, tanklar, vertolyotlar, radarlar, HHM va harbiy dronlar bir-biriga qorishtirilmagan holda mustaqil o'rganiladi.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-white/5 bg-deep-blue/40 space-y-2">
          <Award className="w-6 h-6 text-emerald-400" />
          <h3 className="font-heading text-lg font-bold text-white">Interaktiv 3D Tajriba</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Zamonaviy WebGL texnologiyalari orqali qurollarni 360° virtual ko'zdan kechirish va xavfsiz mexanik yig'ish mashqlarini bajarish imkoniyati.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-white/5 bg-deep-blue/40 space-y-2">
          <Shield className="w-6 h-6 text-gold" />
          <h3 className="font-heading text-lg font-bold text-white">3 Tilda To'liq Qo'llab-quvvatlash</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Portalning barcha interfeysi, tavsiflari, testlari va ilmiy maqolalari o'zbek, ingliz va rus tillarida teng darajada taqdim etilgan.
          </p>
        </div>
      </div>
    </div>
  );
}
