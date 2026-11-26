import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PRODUCT_ATTRIBUTE_KEYS, RFQ_PRODUCT_PARAM, type CardProduct } from '@/content/products';

type ProductCardProps = {
  product: CardProduct;
  /** Nível do título do card (h3 por padrão, abaixo do H2 da seção). */
  headingLevel?: 'h2' | 'h3' | 'h4';
};

/**
 * Card de produto: imagem, nome, norma de referência, especificação, 3 atributos
 * e CTA "Solicitar cotação" que leva ao RFQ com o produto pré-selecionado (?product=<slug>).
 * Nunca exibe preço, volume ou prazo.
 */
export function ProductCard({ product, headingLevel: Heading = 'h3' }: ProductCardProps) {
  const t = useTranslations('Products');
  const { slug } = product;
  const name = t(`items.${slug}.name`);
  const titleId = `product-${slug}`;

  return (
    <article
      aria-labelledby={titleId}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-sand bg-white shadow-soft transition-[border-color,box-shadow] duration-300 ease-out-soft hover:border-gold-500/60 hover:shadow-card"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-navy-900">
        <Image
          src={product.image.src}
          alt={t(`items.${slug}.imageAlt`)}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          quality={70}
          placeholder="blur"
          blurDataURL={product.image.blurDataURL}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2">
          <Badge
            variant={product.line === 'food' ? 'forest' : 'navy'}
            className={product.line === 'food' ? 'bg-forest-900/90' : 'bg-navy-950/85'}
          >
            {t(`common.categories.${product.category}`)}
          </Badge>
          <Badge className="border-gold-300/60 bg-navy-950/80 text-gold-300">
            {t('common.onRequest')}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
        <div className="flex flex-col gap-2">
          <Heading
            id={titleId}
            className="font-serif text-2xl leading-tight font-medium text-navy-900"
          >
            {name}
          </Heading>
          <p className="text-sm font-medium text-gold-700">{t(`items.${slug}.subtitle`)}</p>
        </div>

        <p className="text-sm">
          <span className="font-semibold text-navy-900">{t('common.standard')}: </span>
          <span className="text-muted">{t(`items.${slug}.standard`)}</span>
        </p>

        <p className="text-sm leading-relaxed text-muted">{t(`items.${slug}.spec`)}</p>

        <div>
          <p className="sr-only">{t('common.attributes')}</p>
          <dl className="divide-y divide-sand border-y border-sand text-sm">
            {PRODUCT_ATTRIBUTE_KEYS.map((key) => (
              <div key={key} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-muted">{t(`items.${slug}.attributes.${key}.label`)}</dt>
                <dd className="text-end font-semibold text-navy-900 tabular-nums">
                  {t(`items.${slug}.attributes.${key}.value`)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">{t('common.specsOnRequest')}</p>
        </div>

        <div className="mt-auto pt-2">
          <Button
            href={{ pathname: '/contato', query: { [RFQ_PRODUCT_PARAM]: slug } }}
            fullWidth
            aria-label={t('common.requestQuoteFor', { product: name })}
          >
            {t('common.requestQuote')}
          </Button>
        </div>
      </div>
    </article>
  );
}
