import { useTranslations } from 'next-intl';
import { Mail, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { company, formatAddress, whatsappLink } from '@/content/company';
import { legalNav, mainNav } from '@/content/navigation';
import { Link } from '@/i18n/navigation';
import { trackAttrs } from '@/lib/analytics';
import { Logo } from './Logo';

type FooterProps = {
  /** E-mail público de contato (lido do env no servidor). */
  contactEmail: string;
};

const linkClass =
  'inline-flex min-h-10 items-center transition-colors hover:text-gold-700 focus-visible:text-gold-700';

export function Footer({ contactEmail }: FooterProps) {
  const t = useTranslations();
  const year = new Date().getFullYear();
  const { headquarters, branch } = company.addresses;

  return (
    <footer className="mt-auto">
      {/* Faixa 1 — marca, navegação e contato */}
      <div className="border-t border-sand bg-offwhite">
        <Container className="grid gap-12 py-16 md:grid-cols-12 md:gap-8">
          <div className="flex flex-col gap-6 md:col-span-5">
            <Logo size="lg" />
            <p className="max-w-sm font-serif text-xl leading-snug text-navy-900">
              {t('Footer.phrase')}
            </p>
          </div>

          <nav aria-label={t('Navigation.footerLabel')} className="md:col-span-3">
            <h2 className="mb-3 font-sans text-xs font-semibold tracking-eyebrow text-gold-700 uppercase">
              {t('Footer.navTitle')}
            </h2>
            <ul className="flex flex-col text-sm text-navy-900">
              {mainNav.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className={linkClass}>
                    {t(`Navigation.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="mb-3 font-sans text-xs font-semibold tracking-eyebrow text-gold-700 uppercase">
              {t('Footer.contactTitle')}
            </h2>
            <ul className="flex flex-col text-sm text-navy-900">
              <li>
                <a
                  href={whatsappLink(t('WhatsApp.prefill'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} gap-3`}
                  {...trackAttrs('click_whatsapp', 'footer')}
                >
                  <MessageCircle
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 text-gold-700"
                  />
                  <span>
                    <span className="sr-only">{t('Footer.whatsapp')}: </span>
                    {company.whatsapp.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className={`${linkClass} gap-3 break-all`}
                  {...trackAttrs('click_email', 'footer')}
                >
                  <Mail
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-gold-700"
                  />
                  <span>
                    <span className="sr-only">{t('Footer.email')}: </span>
                    {contactEmail}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </Container>
      </div>

      {/* Faixa 2 — dados legais */}
      <div className="bg-navy-950 text-sm text-muted-inverse">
        <Container className="flex flex-col gap-8 py-10">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <p className="text-white">
                {t('Footer.copyright', { year, legalName: company.legalName })}
              </p>
              <p>{t('Footer.cnpj', { cnpj: company.cnpj })}</p>
              <p className="max-w-md text-xs leading-relaxed">{t('Common.compliance')}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[headquarters, branch].map((address) => (
                <address key={address.labelKey} className="flex flex-col gap-1 not-italic">
                  <span className="text-xs font-semibold tracking-eyebrow text-gold-500 uppercase">
                    {t(`Company.addresses.${address.labelKey}`)}
                  </span>
                  <span className="leading-relaxed">{formatAddress(address)}</span>
                </address>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
            <nav aria-label={t('Navigation.legalLabel')}>
              <ul className="flex flex-wrap gap-x-6">
                {legalNav.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-10 items-center text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-gold-500"
                    >
                      {t(`Navigation.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-xs">{t('Common.illustrativeImages')}</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
