import 'server-only';
import { COMPANY_DOMAIN } from '@/content/company';

/** Destinatários do formulário. Só pode ser importado em código de servidor. */
export function getServerEmails(): { contact: string; ceo: string } {
  return {
    contact: process.env.CONTACT_EMAIL ?? `contato@${COMPANY_DOMAIN}`,
    ceo: process.env.CEO_EMAIL ?? `ceo@${COMPANY_DOMAIN}`,
  };
}

export function getResendApiKey(): string | undefined {
  return process.env.RESEND_API_KEY || undefined;
}
