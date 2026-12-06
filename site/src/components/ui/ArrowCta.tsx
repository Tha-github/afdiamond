import { ArrowRight } from 'lucide-react';
import type { Cta } from '../../content/copy.ts';
import { whatsappLink } from '../../lib/whatsapp.ts';

interface ArrowCtaProps {
  cta: Cta;
  /** Classe de estilo do botão (ex.: goldButton) */
  variant: string;
  className?: string;
}

/** Botão com seta que abre o WhatsApp com a mensagem do CTA. */
export function ArrowCta({ cta, variant, className = '' }: ArrowCtaProps) {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variant} group inline-flex min-h-[52px] px-4 text-center text-[15px] md:min-h-14 md:px-8 ${className}`}
    >
      {cta.label}
      <ArrowRight
        aria-hidden="true"
        className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
        strokeWidth={2}
      />
    </a>
  );
}
