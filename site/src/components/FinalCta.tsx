import { useLanguage } from '../lib/language.tsx';
import { images } from '../content/images.ts';
import { ArrowCta } from './ui/ArrowCta.tsx';
import { LazyImage } from './ui/LazyImage.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';
import { SideBadge } from './ui/SideBadge.tsx';
import { goldButton } from './ui/styles.ts';


/**
 * Textura provisória no lugar do mapa-múndi: grade de pontos dourados esmaecida.
 * Trocar por SVG de mapa em domínio público (ver docs/image-todo.md).
 */
const MAP_TEXTURE =
  'bg-[linear-gradient(90deg,var(--black-deep),color-mix(in_srgb,var(--black-deep)_40%,transparent)_65%,color-mix(in_srgb,var(--black-deep)_65%,transparent)),radial-gradient(color-mix(in_srgb,var(--gold-solid)_22%,transparent)_1px,transparent_1.6px)] bg-[length:100%_100%,14px_14px] ' +
  '[mask-image:radial-gradient(ellipse_70%_75%_at_65%_50%,var(--black-matte)_30%,transparent_80%)]';

export function FinalCta() {
  const { copy } = useLanguage();
  const { finalCta } = copy;
  return (
    <section id="contato" aria-labelledby="final-cta-title" className="bg-black-deep text-white">
      <div className="grid lg:grid-cols-12">
        {/* Navio porta-contêineres */}
        <div className="aspect-[16/9] sm:aspect-[21/9] lg:col-span-5 lg:aspect-auto lg:min-h-[520px]">
          <LazyImage image={{ ...images.finalCta, alt: '' }} sizes="(min-width: 1024px) 42vw, 100vw" />
        </div>

        {/* Conteúdo + mapa sutil */}
        <div className="relative isolate overflow-hidden lg:col-span-7">
          <div aria-hidden="true" className={`absolute inset-0 -z-10 ${MAP_TEXTURE}`} />
          <div className="mx-auto max-w-[560px] px-5 py-16 text-center sm:px-8 md:mx-0 md:max-w-none md:py-20 md:text-left lg:max-w-[720px] lg:px-16 lg:py-24 xl:px-20">
            <SectionHeading
              id="final-cta-title"
              eyebrow={finalCta.eyebrow}
              title={finalCta.title}
              description={finalCta.description}
              tone="dark"
              align="left"
            />
            <div className="mt-9 flex flex-col items-center gap-10 md:flex-row md:items-end md:justify-between">
              <ArrowCta cta={finalCta.cta} variant={goldButton} />
              <SideBadge text={finalCta.badge} desktopRuleOnly className="lg:hidden xl:flex" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
