import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { whatsappLink } from '@/content/company';
import { images } from '@/content/images';
import { productLines } from '@/content/services';
import { Link } from '@/i18n/navigation';
import { trackAttrs } from '@/lib/analytics';

/**
 * Hero da home (server component, sem JS próprio).
 * Animação de entrada em CSS (`animate-fade-up`), não Framer Motion: conteúdo acima da dobra
 * precisa aparecer antes da hidratação. O H1 não é animado (candidato a LCP).
 */
export function Hero() {
  const t = useTranslations('Home.hero');
  const tc = useTranslations('Common');
  const tw = useTranslations('WhatsApp');

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
    >
      {/* Imagem de fundo — TODO: substituir (ver docs/image-todo.md) */}
      <Image
        src={images.hero.src}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={70}
        placeholder="blur"
        blurDataURL={images.hero.blurDataURL}
        className="-z-20 object-cover object-[72%_center] lg:object-center"
      />
      {/* Overlay azul: mais forte no mobile (texto sobre a imagem inteira), gradiente no desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-navy-950/80 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-950/95 lg:via-navy-950/80 lg:to-navy-950/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-navy-950/80 to-transparent"
      />

      <Container className="grid gap-12 py-20 sm:py-24 lg:min-h-[min(calc(100svh-var(--header-height)),52rem)] lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-24">
        <div className="flex flex-col gap-7 lg:col-span-8 xl:col-span-7">
          <Eyebrow surface="dark">{t('eyebrow')}</Eyebrow>

          <h1
            id="hero-title"
            className="font-serif text-display font-medium tracking-tight text-white"
          >
            {t.rich('title', {
              gold: (chunks) => <span className="text-gold-500 italic">{chunks}</span>,
            })}
          </h1>

          <p className="max-w-xl animate-fade-up text-base leading-relaxed text-pretty text-muted-inverse [animation-delay:120ms] sm:text-lg">
            {t('description')}
          </p>

          <div className="flex animate-fade-up flex-col gap-4 pt-2 [animation-delay:220ms] sm:flex-row">
            <Button
              href={whatsappLink(tw('prefill'))}
              size="lg"
              surface="dark"
              icon={<MessageCircle strokeWidth={1.75} />}
              {...trackAttrs('click_whatsapp', 'hero')}
            >
              {tc('ctaWhatsapp')}
            </Button>
            <Button href="/contato" variant="outline" size="lg" surface="dark">
              {tc('ctaQuote')}
            </Button>
          </div>
        </div>

        {/* Selo lateral "Produtos que movem o mundo" */}
        <aside
          aria-labelledby="hero-seal-title"
          className="relative animate-fade-up border-t border-gold-500/40 pt-6 [animation-delay:320ms] lg:col-span-4 lg:col-start-9 lg:self-end lg:rounded-card lg:border lg:border-gold-500/30 lg:bg-navy-950/60 lg:p-8 lg:backdrop-blur-sm"
        >
          <span
            aria-hidden="true"
            className="absolute -top-px left-0 hidden h-px w-16 bg-gold-500 lg:block rtl:right-0 rtl:left-auto"
          />
          <p id="hero-seal-title" className="font-serif text-xl font-medium text-white lg:text-2xl">
            {t('seal.title')}
          </p>
          <ul className="mt-5 grid gap-1 sm:grid-cols-3 lg:grid-cols-1">
            {productLines.map(({ key, icon: Icon, href }) => (
              <li key={key}>
                <Link
                  href={href}
                  className="group flex min-h-12 items-center gap-3 text-sm text-muted-inverse transition-colors hover:text-white"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="size-5 shrink-0 text-gold-500"
                  />
                  <span className="border-b border-transparent transition-colors group-hover:border-gold-500">
                    {t(`seal.items.${key}`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </section>
  );
}
