import { useLanguage } from '../lib/language.tsx';
import { images } from '../content/images.ts';
import { ArrowCta } from './ui/ArrowCta.tsx';
import { LazyImage } from './ui/LazyImage.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';
import { goldButton } from './ui/styles.ts';


export function Commodities() {
  const { copy } = useLanguage();
  const { commodities } = copy;
  return (
    <section id="commodities" aria-labelledby="commodities-title" className="bg-offwhite">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 md:py-24 lg:px-10 lg:py-28">
        <SectionHeading
          id="commodities-title"
          eyebrow={commodities.eyebrow}
          title={commodities.title}
          description={commodities.description}
        />

        <ul className="mx-auto mt-10 grid max-w-[560px] gap-5 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {commodities.cards.map(({ key, caption }) => {
            const image = images.commodities[key];
            return (
              <li key={key}>
                <figure className="h-full overflow-hidden rounded-sm border border-black-matte/10 bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <LazyImage image={{ ...image, alt: '' }} sizes="(min-width: 1280px) 384px, (min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0" />
                  </div>
                  <figcaption className="p-4 text-center font-sans text-[16px] font-bold leading-snug text-black-matte md:text-[18px]">
                    {caption}
                    <span aria-hidden="true" className="mx-auto mt-3 block h-0.5 w-8 bg-gold-gradient" />
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
        <div className="mt-9 text-center">
          <ArrowCta cta={commodities.cta} variant={goldButton} />
        </div>
      </div>
    </section>
  );
}
