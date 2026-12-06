import { useLanguage } from '../lib/language.tsx';
import { images } from '../content/images.ts';
import { ArrowCta } from './ui/ArrowCta.tsx';
import { SideBadge } from './ui/SideBadge.tsx';
import { goldButton } from './ui/styles.ts';

export function Hero() {
  const { copy } = useLanguage();
  const { hero } = copy;
  const img = images.hero;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[620px] flex-col overflow-hidden bg-black-matte md:min-h-[680px] md:flex-row md:items-center lg:min-h-[max(700px,min(860px,calc(100svh-var(--header-h))))]"
    >
      <div aria-hidden="true" className="relative order-last -z-10 min-h-[250px] grow md:absolute md:inset-0 md:left-1/2">
        <img
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          // React 18 não reconhece `fetchPriority`; atributo HTML em minúsculas
          {...{ fetchpriority: 'high' }}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--black-matte),transparent_42%)] md:bg-[linear-gradient(to_right,var(--black-matte),transparent_24%)]" />
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-5 pt-12 pb-6 sm:px-8 md:py-20 lg:px-10">
        <div className="mx-auto max-w-[640px] text-center md:mx-0 md:w-1/2 md:pr-6 md:text-left lg:pr-10">
          <p className="font-sans text-[11px] font-normal uppercase tracking-[0.24em] eyebrow-dark text-gold-gradient md:text-[12px]">
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-sans text-[34px] font-bold leading-[1.15] text-white md:mt-6 md:text-[48px] lg:text-[56px] lg:leading-[1.12]"
          >
            <span className="block text-balance">{hero.titleLead}</span>
            <span className="block text-balance text-gold-gradient italic">{hero.titleHighlight}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[520px] font-sans text-[16px] leading-relaxed text-white md:mx-0 md:mt-7 md:text-[18px]">
            {hero.description}
          </p>

          <ArrowCta cta={hero.cta} variant={goldButton} className="mt-9 md:mt-10" />
          <SideBadge text={hero.badge} className="mt-8 hidden md:flex" />
        </div>
      </div>

    </section>
  );
}
