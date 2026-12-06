import { GoldIcon } from './ui/GoldIcon.tsx';
import { Briefcase, FileCheck2, Globe, ShieldCheck, UserCheck, Users, type LucideIcon } from 'lucide-react';
import type { Copy } from '../content/copy.ts';
import { useLanguage } from '../lib/language.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';


const ICONS: Record<(Copy['services']['items'])[number]['key'], LucideIcon> = {
  consulting: Users,
  representation: Briefcase,
  brokerage: Globe,
};

const SAFEGUARD_ICONS: Record<(Copy['services']['safeguards']['items'])[number]['key'], LucideIcon> = {
  contracts: FileCheck2,
  kyc: UserCheck,
  sanctions: ShieldCheck,
};

export function Services() {
  const { copy } = useLanguage();
  const { services } = copy;
  return (
    <section id="atuacao" aria-labelledby="services-title" className="bg-white py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="services-title"
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />

        <ul className="mt-12 divide-y divide-black-matte/12 md:mt-16 md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
          {services.items.map(({ key, title, text }) => {
            const Icon = ICONS[key];
            return (
              <li
                key={key}
                className="flex flex-col items-center py-10 text-center first:pt-0 last:pb-0 md:px-8 md:py-2 md:first:pt-2 md:last:pb-2 lg:px-12"
              >
                <GoldIcon icon={Icon} className="h-11 w-11" strokeWidth={1.25} />
                <h3 className="mt-6 font-sans text-[22px] font-bold text-black-matte md:text-[24px]">{title}</h3>
                <p className="mt-3 max-w-[320px] font-sans text-[15px] leading-relaxed text-black-surface/75">{text}</p>
              </li>
            );
          })}
        </ul>

        {/* Bloco compacto: segurança operacional */}
        <div className="mt-16 border-t border-black-matte/12 pt-10 md:mt-20">
          <h3 className="text-center font-sans text-[11px] font-bold uppercase tracking-[0.24em] eyebrow md:text-[12px]">
            {services.safeguards.heading}
          </h3>
          <ul className="mx-auto mt-6 flex w-fit flex-col gap-4 md:w-auto md:flex-row md:justify-center md:gap-0 md:divide-x md:divide-black-matte/12">
            {services.safeguards.items.map(({ key, label }) => {
              const Icon = SAFEGUARD_ICONS[key];
              return (
                <li key={key} className="flex items-center gap-3 md:px-6 lg:px-9">
                  <GoldIcon icon={Icon} className="h-5 w-5 shrink-0" strokeWidth={1.5} />
                  <span className="font-sans text-[14px] font-normal text-black-matte md:text-[15px] xl:whitespace-nowrap">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
