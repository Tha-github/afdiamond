import { useTranslations } from 'next-intl';
import { MessageCircle, PackageSearch } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { whatsappLink } from '@/content/company';
import { trackAttrs } from '@/lib/analytics';

type CustomRequestCardProps = { location: string };

/** Card de conversão no fim da grade: "Não encontrou o produto?" (preenche vaga da última linha). */
export function CustomRequestCard({ location }: CustomRequestCardProps) {
  const t = useTranslations();

  return (
    <article
      aria-labelledby={`custom-request-${location}`}
      className="flex h-full flex-col justify-between gap-8 rounded-card border border-dashed border-gold-500/60 bg-offwhite p-6 md:p-8"
    >
      <div className="flex flex-col gap-4">
        <PackageSearch aria-hidden="true" strokeWidth={1.25} className="size-10 text-gold-700" />
        <h3
          id={`custom-request-${location}`}
          className="font-serif text-2xl leading-tight font-medium text-navy-900"
        >
          {t('Products.custom.title')}
        </h3>
        <p className="leading-relaxed text-muted">{t('Products.custom.body')}</p>
      </div>
      <div className="flex flex-col gap-3">
        <Button href="/contato" fullWidth>
          {t('Common.ctaQuote')}
        </Button>
        <Button
          href={whatsappLink(t('WhatsApp.prefill'))}
          variant="outline"
          fullWidth
          icon={<MessageCircle strokeWidth={1.75} />}
          {...trackAttrs('click_whatsapp', `custom_request_${location}`)}
        >
          {t('Common.ctaWhatsapp')}
        </Button>
      </div>
    </article>
  );
}
