import { GoldIcon } from './ui/GoldIcon.tsx';
import { Globe, Link2, Target, createLucideIcon, type LucideIcon } from 'lucide-react';
import type { Copy } from '../content/copy.ts';
import { useLanguage } from '../lib/language.tsx';
import { images } from '../content/images.ts';
import { LazyImage } from './ui/LazyImage.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';
import { ArrowCta } from './ui/ArrowCta.tsx';
import { goldButton } from './ui/styles.ts';


const CargoShipProfile = createLucideIcon('CargoShipProfile', [
  ['path', { d: 'M2 20h17l4-8h-7l-3 2H1l3 6', key: 'hull' }],
  ['path', { d: 'M5.5 14V9H13v5M8.5 9V4h2.5v5', key: 'bridge' }],
]);

const HIGHLIGHT_ICONS: Record<(Copy['petroleum']['highlights'])[number]['key'], LucideIcon> = {
  markets: CargoShipProfile,
  relationships: Link2,
  opportunities: Target,
  global: Globe,
};

export function Petroleum() {
  const { copy, details } = useLanguage();
  const { petroleum } = copy;
  return (
    <section id="petroleo" aria-labelledby="petroleum-title" className="bg-black-matte text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 md:py-24 lg:px-10 lg:py-28">
        <SectionHeading
          id="petroleum-title"
          eyebrow={petroleum.eyebrow}
          title={petroleum.title}
          description={petroleum.description}
          tone="dark"
        />

        <ul className="mx-auto mt-10 grid max-w-[560px] gap-5 md:max-w-none md:grid-cols-3 lg:gap-6">
          {petroleum.cards.map(({ key, caption }, index) => (
            <li key={key}>
              <figure className="h-full overflow-hidden rounded-sm border border-white/15 bg-black-deep">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <LazyImage
                    image={{ ...images.petroleum[key], alt: '' }}
                    sizes="(min-width: 1280px) 384px, (min-width: 768px) 32vw, (min-width: 640px) 560px, 100vw"
                    className={key === 'markets' ? 'absolute inset-0 object-[65%_center]' : 'absolute inset-0'}
                  />
                </div>
                <figcaption className="px-4 pt-4 text-center font-sans text-[18px] font-bold leading-snug text-white md:text-[19px]">
                  {caption}
                  <span aria-hidden="true" className="mx-auto mt-3 block h-0.5 w-8 bg-gold-gradient" />
                </figcaption>
                <ul className="grid gap-2 px-4 py-4 text-center text-sm leading-snug text-white/85">
                  {details.petroleum[index]?.map((name) => <li key={name}>{name}</li>)}
                </ul>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-9 text-center">
          <ArrowCta cta={petroleum.cta} variant={goldButton} />
        </div>
      </div>

      {/* Faixa de 4 itens */}
      <div className="border-t border-black-line bg-black-deep">
        <ul className="mx-auto grid max-w-[1280px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-10">
          {petroleum.highlights.map(({ key, label }, i) => {
            const Icon = HIGHLIGHT_ICONS[key];
            return (
              <li
                key={key}
                // Divisores: grade 2×2 no mobile, 4 colunas com fios verticais no desktop
                className={`flex flex-col items-center gap-3 border-white/12 px-2 py-7 text-center sm:flex-row sm:justify-center sm:text-left lg:py-9 ${
                  i % 2 === 0 ? 'border-r' : ''
                } ${i === 1 ? 'lg:border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''}`}
              >
                <GoldIcon icon={Icon} className="h-8 w-8 shrink-0" strokeWidth={1.25} />
                <span className="font-sans text-[14px] font-normal leading-snug text-white/90 md:text-[15px]">
                  {label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
