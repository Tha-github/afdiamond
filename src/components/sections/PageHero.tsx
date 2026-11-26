import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumb, type BreadcrumbItem } from '@/components/ui/Breadcrumb';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { SiteImage } from '@/content/images';

type PageHeroProps = {
  breadcrumb: readonly BreadcrumbItem[];
  eyebrow: string;
  title: ReactNode;
  description: string;
  image?: SiteImage;
  /** CTAs ou conteúdo extra abaixo da descrição. */
  children?: ReactNode;
};

/** Hero de página interna: breadcrumb, eyebrow, H1 e descrição sobre fundo navy (imagem opcional). */
export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  image,
  children,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={65}
            placeholder="blur"
            blurDataURL={image.blurDataURL}
            className="-z-20 object-cover object-[70%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-navy-950/85 lg:bg-transparent lg:bg-linear-to-r lg:from-navy-950/95 lg:via-navy-950/85 lg:to-navy-950/40"
          />
        </>
      ) : null}

      <Container className="flex flex-col gap-6 py-14 sm:py-16 lg:py-24">
        <Breadcrumb items={breadcrumb} surface="dark" />
        <div className="flex max-w-3xl flex-col gap-6 pt-4">
          <Eyebrow surface="dark">{eyebrow}</Eyebrow>
          <h1 id="page-title" className="font-serif text-display font-medium tracking-tight">
            {title}
          </h1>
          <p className="max-w-2xl animate-fade-up text-base leading-relaxed text-pretty text-muted-inverse [animation-delay:120ms] sm:text-lg">
            {description}
          </p>
          {children ? (
            <div className="animate-fade-up pt-2 [animation-delay:220ms]">{children}</div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
