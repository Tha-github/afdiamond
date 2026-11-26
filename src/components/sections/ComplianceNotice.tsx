import { useTranslations } from 'next-intl';
import { ShieldAlert } from 'lucide-react';
import { Container } from '@/components/ui/Container';

/** Aviso de conformidade (sanções, KYC/AML, caráter informativo). Reutilizável em páginas de produto. */
export function ComplianceNotice() {
  const t = useTranslations('Compliance');

  return (
    <section aria-labelledby="compliance-title" className="bg-white py-14 md:py-16">
      <Container>
        <div className="flex flex-col gap-5 rounded-card border border-gold-500/40 bg-offwhite p-6 sm:flex-row sm:gap-6 md:p-8">
          <ShieldAlert
            aria-hidden="true"
            strokeWidth={1.25}
            className="size-9 shrink-0 text-gold-700"
          />
          <div className="flex flex-col gap-3">
            <h2 id="compliance-title" className="font-serif text-xl font-medium text-navy-900">
              {t('title')}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{t('sanctions')}</p>
            <p className="text-sm leading-relaxed text-muted">{t('qualification')}</p>
            <p className="text-xs leading-relaxed text-muted">{t('disclaimer')}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
