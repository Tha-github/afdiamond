import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { whatsappLink } from '@/content/company';
import { trackAttrs } from '@/lib/analytics';

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  /** Exibe o botão "Solicitar cotação" (oculto na própria página de contato). */
  showQuote?: boolean;
  children?: ReactNode;
};

/**
 * Abertura simples de página interna com CTAs.
 * Usado pelas páginas que ainda não têm suas seções definitivas.
 */
export function PageIntro({
  eyebrow,
  title,
  description,
  showQuote = true,
  children,
}: PageIntroProps) {
  const t = useTranslations();

  return (
    <section className="bg-navy-950 py-section">
      <Container className="flex flex-col gap-10">
        <SectionTitle
          as="h1"
          size="display"
          surface="dark"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {children}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            href={whatsappLink(t('WhatsApp.prefill'))}
            surface="dark"
            icon={<MessageCircle strokeWidth={1.75} />}
            {...trackAttrs('click_whatsapp', 'page_intro')}
          >
            {t('Common.ctaWhatsapp')}
          </Button>
          {showQuote ? (
            <Button href="/contato" variant="outline" surface="dark">
              {t('Common.ctaQuote')}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
