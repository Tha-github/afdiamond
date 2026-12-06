import { useLanguage } from '../lib/language.tsx';
import { images } from '../content/images.ts';
import { ArrowCta } from './ui/ArrowCta.tsx';
import { LazyImage } from './ui/LazyImage.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';
import { goldButton } from './ui/styles.ts';

// Center each stone and match its visible size without changing its proportions.
const gemstonePhotos = [
  { file: 'jadeite.png', scale: 1.27, position: '0%, 12%' },
  { file: 'alexandrite.webp', scale: 1.57, position: '23%, 2%' },
  { file: 'ruby.webp', scale: 1.96, position: '10%, -5%' },
  { file: 'emerald.jpg', scale: 2, position: '-43%, -3%' },
  { file: 'sapphire.webp', scale: 2.6, position: '-25%, -2%' },
  { file: 'black-opal.webp', scale: 1.4, position: '0%, 1%' },
  { file: 'paraiba-tourmaline.jpg', scale: 1.79, position: '5%, 0%' },
  { file: 'musgravite.png', scale: 1.26, position: '-2%, 0%' },
  { file: 'benitoite.jpg', scale: 1.85, position: '-1%, 11%' },
] as const;

export function Gold() {
  const { copy: { gold }, details } = useLanguage();
  const assetUrl = import.meta.env.BASE_URL + 'images/precious/';

  return (
    <section id="ouro" aria-labelledby="gold-title" className="bg-black-surface text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHeading id="gold-title" eyebrow={gold.eyebrow} title={gold.title}
          description={gold.description} tone="dark" />
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4 text-center lg:grid-cols-1 lg:grid-rows-2">
            <figure className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-white/15">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:grow">
                <LazyImage image={{ ...images.gold, alt: '' }} sizes="(min-width: 1280px) 590px, 50vw" className="absolute inset-0" />
              </div>
              <figcaption className="px-3 py-3 font-semibold">{details.metals[0]}</figcaption>
            </figure>
            <figure className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-white/15">
              <div className="relative aspect-[4/3] bg-black-deep lg:aspect-auto lg:grow">
                <img src={assetUrl + 'red-diamond.webp'} loading="lazy" decoding="async" alt=""
                  className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <figcaption className="px-3 py-3">
                <p className="font-semibold">{details.metals[1]}</p>
                <p className="text-sm text-white/80">{details.gems[0]}</p>
              </figcaption>
            </figure>
          </div>
          <div className="rounded-sm border border-white/15 p-4 sm:p-5">
            <h3 className="mb-4 text-center text-lg font-semibold">{details.metals[2]}</h3>
            <ul className="grid grid-cols-3 gap-2 sm:gap-3">
              {gemstonePhotos.map(({ file, scale, position }, index) => (
                <li key={file} className="overflow-hidden rounded-sm bg-black-deep">
                  <div className="aspect-square overflow-hidden">
                    <img src={assetUrl + file} alt="" loading="lazy" decoding="async"
                      style={{ transform: `translate(${position}) scale(${scale})` }}
                      className="h-full w-full object-contain" />
                  </div>
                  <p className="px-1 py-2 text-center text-xs font-semibold break-words sm:px-3 sm:text-sm">{details.gems[index + 1]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-9 text-center">
          <ArrowCta cta={gold.cta} variant={goldButton} />
        </div>
      </div>
    </section>
  );
}
