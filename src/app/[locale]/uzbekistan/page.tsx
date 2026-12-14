import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import {
  uzbekistanBranches,
  uzbekistanInstitutions,
  nationalDefenseTechList
} from '@/data';
import {
  Shield,
  GraduationCap,
  Award,
  Calendar,
  Building,
  Cpu,
  CheckCircle2,
  BookOpen,
  ArrowRight
} from 'lucide-react';

export default async function UzbekistanArmedForcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'uzbekistan' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-deep-blue via-midnight to-navy p-8 sm:p-12 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider">
            <span>🇺🇿 O'zbekiston Respublikasi Mudofaa Salohiyati</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {t('title')}
          </h1>

          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            {t('subtitle')}
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" />
              <span>Tashkil etilgan sana: <strong>1992-yil 14-yanvar</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-gold" />
              <span>Vatan himoyachilari kuni</span>
            </div>
          </div>
        </div>
      </section>

      {/* History and Evolution */}
      <section className="space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('historyTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-300 leading-relaxed">
          <div className="p-6 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
            <div className="font-mono text-gold font-bold text-base">1992 — 2000</div>
            <h3 className="font-bold text-white text-base">Milliy armiyaning tashkil topishi</h3>
            <p className="text-xs text-gray-400">
              1992-yil 14-yanvarda O'zbekiston Respublikasi Oliy Kengashining qarori bilan respublika hududidagi barcha harbiy tuzilmalar O'zbekiston yurisdiksiyasiga olindi.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
            <div className="font-mono text-gold font-bold text-base">2001 — 2016</div>
            <h3 className="font-bold text-white text-base">Tizimli islohotlar va harbiylashtirish</h3>
            <p className="text-xs text-gray-400">
              Harbiy okruglar tashkil etildi, shartnoma asosidagi professional harbiy xizmat joriy etildi va tezkor harakatlanuvchi batalyonlar tuzildi.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-2">
            <div className="font-mono text-gold font-bold text-base">2017 — Hozirgi davr</div>
            <h3 className="font-bold text-white text-base">Raqamlashtirish va mudofaa sanoati</h3>
            <p className="text-xs text-gray-400">
              Mudofaa sanoati davlat qo'mitasi tashkil etilib, milliy zirhli texnikalar, uchuvchisiz apparatlar, zamonaviy aloqa va ta'lim tizimi modernizatsiya qilindi.
            </p>
          </div>
        </div>
      </section>

      {/* Service Branches */}
      <section className="space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('branchesTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {uzbekistanBranches.map((branch) => {
            const bName = branch.name[locale as 'uz' | 'en' | 'ru'] || branch.name.uz;
            const bDesc = branch.description[locale as 'uz' | 'en' | 'ru'] || branch.description.uz;
            const bRole = branch.role[locale as 'uz' | 'en' | 'ru'] || branch.role.uz;

            return (
              <div
                key={branch.id}
                className="p-6 rounded-2xl border border-white/5 bg-deep-blue/60 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {bName}
                  </h3>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  {bDesc}
                </p>

                <div className="text-[11px] font-mono text-gray-400 pt-1 border-t border-white/5">
                  Tarkibi: {bRole}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Military Higher Educational Institutions */}
      <section className="space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('educationTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {uzbekistanInstitutions.map((inst) => {
            const iName = inst.name[locale as 'uz' | 'en' | 'ru'] || inst.name.uz;
            const iCity = inst.city[locale as 'uz' | 'en' | 'ru'] || inst.city.uz;
            const iDesc = inst.description[locale as 'uz' | 'en' | 'ru'] || inst.description.uz;

            return (
              <div
                key={inst.id}
                className="p-5 rounded-2xl border border-white/5 bg-deep-blue/60 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <Building className="w-6 h-6 text-gold" />
                  <h3 className="font-heading text-sm font-bold text-white line-clamp-2">
                    {iName}
                  </h3>
                  <div className="text-[11px] text-sky-400 font-medium">{iCity}</div>
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                    {iDesc}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5 text-[11px] text-gray-500">
                  Tashkil etilgan: {inst.established}-yil
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Indigenous Defense Technology */}
      <section className="space-y-6">
        <div className="border-b border-white/10 pb-4 space-y-1">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('modernizationTitle')}
          </h2>
          <p className="text-sm text-gray-400">
            {t('modernizationDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {nationalDefenseTechList.map((item) => {
            const iType = item.type[locale as 'uz' | 'en' | 'ru'] || item.type.uz;
            const iDesc = item.description[locale as 'uz' | 'en' | 'ru'] || item.description.uz;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/5 bg-deep-blue/60 overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/10] bg-navy/40 overflow-hidden relative">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-gold text-midnight">
                    {iType}
                  </div>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-base font-bold text-white">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                      {iDesc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-1 text-[11px] text-gray-300">
                    {Object.entries(item.specifications).slice(0, 3).map(([k, v]) => (
                      <div key={k} className="flex justify-between">
                        <span className="text-gray-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
                        <span className="font-mono text-gray-300">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CHQBT Educational Role */}
      <section className="rounded-3xl border border-white/10 bg-deep-blue/80 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-wider text-gold">
            {t('chqbtTitle')}
          </div>
          <h2 className="font-heading text-2xl font-bold text-white">
            CHQBT — Yoshlarni vatanparvarlik va mudofaa asoslariga o'rgatish maktabi
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            {t('chqbtDesc')}
          </p>
        </div>

        <Link
          href="/education"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-midnight font-bold text-sm uppercase tracking-wider shadow-lg shadow-gold/20 flex-shrink-0 transition-all"
        >
          <span>CHQBT Darslariga o'tish</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
