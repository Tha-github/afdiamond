import type { ReactNode } from 'react';
import { ProductCard } from '@/components/sections/products/ProductCard';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { FoodProduct } from '@/content/products';
import { cn } from '@/lib/utils';

type ProductGroupSectionProps = {
  /** id da âncora (ex.: "sugar"). */
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  products: readonly FoodProduct[];
  tone?: 'white' | 'offwhite';
  /** Conteúdo extra abaixo do título (notas técnicas). */
  aside?: ReactNode;
};

/** Sub-seção de commodity: título à esquerda (fixo no desktop) e cards à direita. */
export function ProductGroupSection({
  id,
  eyebrow,
  title,
  description,
  products,
  tone = 'white',
  aside,
}: ProductGroupSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('scroll-mt-14 py-section', tone === 'offwhite' ? 'bg-offwhite' : 'bg-white')}
    >
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--header-height)+6rem)]">
            <SectionTitle
              id={`${id}-title`}
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            {aside}
          </div>
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
          {products.map((product, index) => (
            <Reveal as="li" key={product.slug} delay={index * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
