import { GoldIcon } from './ui/GoldIcon.tsx';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../lib/language.tsx';
import { pt } from '../content/copy.ts';
import { whatsappLink } from '../lib/whatsapp.ts';
import { useActiveSection } from '../lib/useActiveSection.ts';
import { Logo } from './Logo.tsx';
import { goldButton } from './ui/styles.ts';

const NAV_IDS = pt.header.nav.map(({ id }) => id);
const DRAWER_ID = 'mobile-menu';
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ctaClass = goldButton;

export function Header() {
  const { copy, details, language, changeLanguage } = useLanguage();
  const { header } = copy;
  const active = useActiveSection(NAV_IDS, 'inicio');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const ctaHref = whatsappLink();

  // Sombra discreta após o início da rolagem
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Drawer: trava o scroll do body, foca o primeiro elemento e fecha ao voltar para desktop
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    let focusFrame = requestAnimationFrame(() => {
      focusFrame = requestAnimationFrame(() => {
        drawerRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });
      });
    });

    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => e.matches && close(false);
    mq.addEventListener('change', onChange);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = overflow;
      mq.removeEventListener('change', onChange);
    };
  }, [open, close]);

  // ESC fecha; Tab fica preso dentro do drawer
  const onDrawerKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
      return;
    }
    if (e.key !== 'Tab' || !drawerRef.current) return;
    const items = Array.from(drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-[var(--header-h)] border-b border-black-matte/10 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_2px_16px_color-mix(in_srgb,var(--black-matte)_8%,transparent)]' : ''
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#inicio"
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light-surface"
        >
          <Logo />
        </a>

        {/* Desktop */}
        <nav aria-label={header.navAriaLabel} className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-6">
            {header.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative py-2 font-sans text-[15px] font-normal transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-gold-gradient focus-visible:after:scale-x-100 after:transition-transform after:duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light-surface ${
                      isActive
                        ? 'text-black-matte after:scale-x-100'
                        : 'text-black-matte/75 after:scale-x-0 hover:text-black-matte hover:after:scale-x-100'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label={details.language} className="flex shrink-0">
            {([["pt-BR", "PT", "Português"], ["en", "EN", "English"]] as const).map(([locale, label, name]) => (
              <button key={locale} type="button" lang={locale} aria-label={`${label} — ${name}`} aria-pressed={language === locale}
                onClick={() => changeLanguage(locale)}
                className="min-h-11 min-w-11 rounded-sm text-xs font-bold text-black-matte hover:bg-black-matte/5 aria-pressed:bg-black-matte aria-pressed:text-white">
                {label}
              </button>
            ))}
          </div>
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ctaClass} hidden h-12 px-3 text-[13px] lg:inline-flex xl:px-6`}
        >
          {header.cta.label}
        </a>

        {/* Mobile */}
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? header.closeMenu : header.openMenu}
          aria-expanded={open}
          aria-controls={DRAWER_ID}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-sm text-black-matte focus-visible:outline-2 focus-visible:outline-gold-light-surface lg:hidden"
        >
          <GoldIcon icon={Menu} className="h-7 w-7" strokeWidth={1.75} />
        </button>
        </div>
      </div>

      {/* Drawer mobile */}
      <div
        className={`lg:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
        {...{ inert: open ? undefined : '' }}
      >
        <div
          ref={drawerRef}
          id={DRAWER_ID}
          role="dialog"
          aria-modal="true"
          aria-label={header.menuTitle}
          onKeyDown={onDrawerKeyDown}
          className={`fixed inset-0 z-50 flex flex-col bg-white duration-300 ease-out motion-reduce:transition-none ${
            // Abrindo: visível já no 1º frame (para receber foco). Fechando: some só ao fim do slide.
            open ? 'visible translate-x-0 transition-transform' : 'invisible translate-x-full transition-[transform,visibility]'
          }`}
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-black-matte/10 px-5">
            <Logo />
            <button
              type="button"
              aria-label={header.closeMenu}
              onClick={() => close()}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-sm text-black-matte focus-visible:outline-2 focus-visible:outline-gold-light-surface"
            >
              <GoldIcon icon={X} className="h-7 w-7" strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label={header.navAriaLabel} className="flex-1 overflow-y-auto px-5 py-4">
            <ul>
              {header.nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id} className="border-b border-black-matte/10">
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => close(false)}
                      className={`relative flex items-center gap-3 py-4 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-gold-gradient after:transition-transform focus-visible:after:scale-x-100 font-sans text-[17px] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light-surface ${
                        isActive ? 'text-black-matte after:scale-x-100' : 'text-black-matte/75 after:scale-x-0 hover:after:scale-x-100'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-5 w-0.5 bg-gold-gradient transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}
                      />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 border-t border-black-matte/10 p-5">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => close()}
              className={`${ctaClass} flex h-12 w-full text-[15px]`}
            >
              {header.cta.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
