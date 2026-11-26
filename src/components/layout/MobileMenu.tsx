'use client';

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { trackAttrs } from '@/lib/analytics';
import { LocaleSwitcher } from './LocaleSwitcher';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';

type MobileMenuProps = {
  whatsappHref: `https://wa.me/${string}`;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Menu mobile em drawer lateral, usando <dialog> nativo (showModal):
 * - conteúdo atrás fica inerte; foco preso no drawer (Tab/Shift+Tab circulam);
 * - ESC fecha (evento nativo `cancel`); clique no fundo fecha;
 * - foco volta para o botão que abriu; scroll do body travado enquanto aberto.
 */
export function MobileMenu({ whatsappHref }: MobileMenuProps) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const dialogId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Garante que o scroll seja liberado se o componente desmontar aberto.
  useEffect(() => () => void (document.documentElement.style.overflow = ''), []);

  function handleClose() {
    document.documentElement.style.overflow = '';
    setOpen(false);
    toggleRef.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return;
    const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (!focusables || focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="inline-flex size-11 items-center justify-center rounded-sm text-navy-900 transition-colors hover:bg-offwhite"
      >
        <Menu aria-hidden="true" strokeWidth={1.5} className="size-6" />
        <span className="sr-only">{t('Navigation.openMenu')}</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        // Clique no backdrop: o alvo é o próprio <dialog> (o conteúdo ocupa todo o painel).
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="fixed inset-y-0 start-auto end-0 m-0 h-dvh max-h-none w-[min(24rem,88vw)] max-w-none translate-x-0 bg-white p-0 text-ink shadow-elevated transition-transform duration-300 ease-out-soft backdrop:bg-navy-950/60 rtl:start-0 rtl:end-auto starting:open:translate-x-full rtl:starting:open:-translate-x-full"
      >
        <div
          className="flex h-full flex-col gap-8 overflow-y-auto px-6 pt-5 pb-8"
          // Fecha ao navegar por qualquer link dentro do drawer.
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a')) close();
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <Logo />
            <button
              type="button"
              onClick={close}
              className="inline-flex size-11 items-center justify-center rounded-sm text-navy-900 transition-colors hover:bg-offwhite"
            >
              <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
              <span className="sr-only">{t('Navigation.closeMenu')}</span>
            </button>
          </div>

          <h2 id={titleId} className="sr-only">
            {t('Navigation.menuTitle')}
          </h2>

          <nav aria-label={t('Navigation.label')}>
            <NavLinks orientation="vertical" />
          </nav>

          <div className="mt-auto flex flex-col gap-6">
            <LocaleSwitcher className="-ms-1" />
            <Button
              href={whatsappHref}
              fullWidth
              icon={<MessageCircle strokeWidth={1.75} />}
              {...trackAttrs('click_whatsapp', 'mobile_menu')}
            >
              {t('Common.ctaWhatsapp')}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
