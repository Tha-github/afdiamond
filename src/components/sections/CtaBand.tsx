import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { whatsappLink } from '@/content/company';
import { trackAttrs } from '@/lib/analytics';

type CtaBandProps = {
  /** Sobrescreve os textos padrão (messages: CtaBand). */
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Identifica a origem do clique no analytics. */
  location: string;
};

/** CTA final de página: WhatsApp (primário) + Solicitar cotação. */
export function CtaBand({ eyebrow, title, description, location }: CtaBandProps) {
  const t = useTranslations();

  return (
    <section
      aria-labelledby={`cta-${location}`}
      className="relative overflow-hidden bg-navy-900 py-section text-white"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-500/60 to-transparent"
      />
      <Container>
        <Reveal className="flex flex-col items-center gap-10 text-center">
          <SectionTitle
            id={`cta-${location}`}
            align="center"
            surface="dark"
            eyebrow={eyebrow ?? t('CtaBand.eyebrow')}
            title={title ?? t('CtaBand.title')}
            description={description ?? t('CtaBand.description')}
          />
          <div className="flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
            <Button
              href={whatsappLink(t('WhatsApp.prefill'))}
              size="lg"
              surface="dark"
              icon={<MessageCircle strokeWidth={1.75} />}
              {...trackAttrs('click_whatsapp', `cta_${location}`)}
            >
              {t('Common.ctaWhatsapp')}
            </Button>
            <Button href="/contato" variant="outline" size="lg" surface="dark">
              {t('Common.ctaQuote')}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
