import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { whatsappLink } from '@/content/company';
import { trackAttrs } from '@/lib/analytics';
import { LocaleSwitcher } from './LocaleSwitcher';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';

/**
 * Header sticky. Breakpoints:
 *  - < sm: logo + menu
 *  - sm–xl: logo + CTA + menu (drawer)
 *  - ≥ xl: logo + navegação + PT/EN + CTA
 */
export function Header() {
  const t = useTranslations();
  const whatsappHref = whatsappLink(t('WhatsApp.prefill'));

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <Container className="flex h-(--header-height) items-center justify-between gap-6">
        <Logo />

        <nav aria-label={t('Navigation.label')} className="hidden xl:block">
          <NavLinks orientation="horizontal" />
        </nav>

        <div className="flex items-center gap-3 xl:gap-6">
          <LocaleSwitcher className="hidden xl:flex" />
          <Button
            href={whatsappHref}
            size="sm"
            className="hidden sm:inline-flex"
            {...trackAttrs('click_whatsapp', 'header')}
          >
            {t('Common.ctaWhatsapp')}
          </Button>
          <div className="xl:hidden">
            <MobileMenu whatsappHref={whatsappHref} />
          </div>
        </div>
      </Container>
    </header>
  );
}
