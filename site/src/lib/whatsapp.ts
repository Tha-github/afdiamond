import { company } from '../content/company.ts';

export const WHATSAPP_MESSAGE = 'Olá! Gostaria de saber mais sobre consultoria e intermediação de commodities e derivados de petróleo.';

export function whatsappLink(): string {
  return 'https://wa.me/' + company.whatsapp.e164 + '?text=' + encodeURIComponent(WHATSAPP_MESSAGE);
}
