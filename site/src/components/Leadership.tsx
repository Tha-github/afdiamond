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
      <div className="mx-auto max-w-[760px] px-5 py-20 text-center sm:px-8 md:py-24 lg:px-10">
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
        <LazyImage image={images.ceo} sizes="(min-width: 640px) 560px, 100vw" className="mx-auto mt-6 !h-auto max-w-[560px] rounded-[3px]" />
        <div className="mt-6 space-y-3 font-sans text-[16px] leading-relaxed text-black-surface/75">
          {leadership.bio.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <LazyImage image={images.internationalFlags} sizes="(min-width: 640px) 560px, 100vw" className="mx-auto mt-6 !h-auto max-w-[560px] rounded-[3px]" />
        <ArrowCta cta={leadership.cta} variant={goldButton} className="mt-8" />
      </div>
    </section>
  );
}
