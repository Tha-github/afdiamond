import { MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { whatsappLink } from '@/content/company';
import { trackAttrs } from '@/lib/analytics';

/** Botão flutuante de WhatsApp com mensagem pré-preenchida no idioma atual. */
export function FloatingWhatsApp() {
  const t = useTranslations('WhatsApp');

  return (
    <a
      href={whatsappLink(t('prefill'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('floatingLabel')}
      title={t('floatingLabel')}
      {...trackAttrs('click_whatsapp', 'floating_button')}
      className="fixed end-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center rounded-pill bg-gold-500 text-navy-950 shadow-elevated ring-4 ring-white/70 transition-[background-color,transform,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-gold md:end-8 md:bottom-8"
    >
      <MessageCircle aria-hidden="true" strokeWidth={1.75} className="size-6" />
    </a>
  );
}
