import { useLanguage } from '../lib/language.tsx';
import { images } from '../content/images.ts';
import { ArrowCta } from './ui/ArrowCta.tsx';
import { LazyImage } from './ui/LazyImage.tsx';
import { goldButton } from './ui/styles.ts';

export function Leadership() {
  const { copy } = useLanguage();
  const { leadership } = copy;

  return (
    <section id="responsavel" aria-labelledby="leadership-title" className="bg-offwhite">
      <div className="mx-auto grid max-w-[1040px] items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-[minmax(0,300px)_1fr] md:gap-14 md:py-24 lg:gap-20 lg:px-10">
        <div className="mx-auto aspect-[9/16] w-full max-w-[280px] overflow-hidden rounded-[3px] md:max-w-none">
          <LazyImage image={images.ceo} sizes="(min-width: 768px) 300px, 280px" />
        </div>

        <div className="text-center md:text-left">
          <p className="font-sans text-[11px] font-normal uppercase tracking-[0.24em] eyebrow md:text-[12px]">
            {leadership.eyebrow}
          </p>
          <h2
            id="leadership-title"
            className="mt-4 text-balance font-sans text-[26px] font-bold leading-[1.2] text-black-matte md:text-[32px]"
          >
            {leadership.name}
          </h2>
          <p className="mt-3 font-sans text-[14px] font-normal tracking-wide text-black-matte/70 md:text-[15px]">
            {leadership.role}
          </p>
          <span aria-hidden="true" className="mx-auto mt-6 block h-0.5 w-10 bg-gold-gradient md:mx-0" />
          <div className="mt-6 space-y-3 font-sans text-[16px] leading-relaxed text-black-surface/75">
            {leadership.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <ArrowCta cta={leadership.cta} variant={goldButton} className="mt-8" />
        </div>
      </div>
    </section>
  );
}
