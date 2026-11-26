/**
 * Fonte única dos dados institucionais da A.F Diamond International.
 *
 * Textos traduzíveis (tagline, descrição do CEO etc.) vivem em /src/messages;
 * aqui ficam apenas dados factuais e chaves de tradução.
 *
 * E-mails: lidos de variáveis de ambiente. O e-mail pessoal do CEO NUNCA entra
 * neste arquivo nem no front-end. O e-mail do CEO (corporativo) só é exposto por
 * `getServerEmails()`, que é server-only.
 */

export const COMPANY_DOMAIN = 'afdiamondinternational.com.br'; // TODO: confirmar domínio com o cliente

export type Address = {
  /** Chave i18n do rótulo (ex.: "Sede", "Filial"). */
  labelKey: 'headquarters' | 'branch';
  street?: string;
  number?: string;
  complement?: string;
  district?: string;
  city: string;
  state: string;
  stateCode: string;
  country: string;
  countryCode: 'BR';
};

export type Company = {
  legalName: string;
  brandName: string;
  /** Chave i18n da tagline em messages: Company.tagline */
  taglineKey: 'tagline';
  cnpj: string;
  domain: string;
  siteUrl: string;
  ceo: {
    name: string;
    /** Chave i18n da descrição (cargo/bio curta) em messages: Company.ceo */
    roleKey: 'role';
    nationality: 'EG';
  };
  addresses: {
    headquarters: Address;
    branch: Address;
  };
  whatsapp: {
    display: string;
    e164: string;
    url: `https://wa.me/${string}`;
  };
  publicEmail: string;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${COMPANY_DOMAIN}`;

export const company: Company = {
  legalName: 'A.F Diamond International Petroleum & Commodities LTDA',
  brandName: 'A.F diamond',
  taglineKey: 'tagline',
  cnpj: '68.673.627/0001-47',
  domain: COMPANY_DOMAIN,
  siteUrl,
  ceo: {
    name: 'Ahmed Farouk Abdelkarim Khattab',
    roleKey: 'role',
    nationality: 'EG',
  },
  addresses: {
    headquarters: {
      labelKey: 'headquarters',
      city: 'Assis',
      state: 'São Paulo',
      stateCode: 'SP',
      country: 'Brasil',
      countryCode: 'BR',
    },
    branch: {
      labelKey: 'branch',
      street: 'Rua Domingos Paiva',
      number: '152',
      complement: 'Apto 1604, Bloco A',
      district: 'Brás',
      city: 'São Paulo',
      state: 'São Paulo',
      stateCode: 'SP',
      country: 'Brasil',
      countryCode: 'BR',
    },
  },
  whatsapp: {
    display: '+55 11 94329-0617',
    e164: '+5511943290617',
    url: 'https://wa.me/5511943290617',
  },
  /** E-mail público de contato (corporativo). Disponível no client via fallback do domínio. */
  publicEmail: `contato@${COMPANY_DOMAIN}`,
};

/** Formata um endereço em uma linha: "Rua X, 152 — Apto 1604, Bloco A — Brás, São Paulo (SP)". */
export function formatAddress(address: Address): string {
  const streetLine = [address.street, address.number].filter(Boolean).join(', ');
  const parts = [streetLine, address.complement, address.district].filter(Boolean);
  const cityLine = `${address.city} (${address.stateCode})`;
  return [...parts, cityLine].join(' — ');
}

/** Link do WhatsApp com mensagem pré-preenchida opcional. */
export function whatsappLink(message?: string): `https://wa.me/${string}` {
  if (!message) return company.whatsapp.url;
  return `${company.whatsapp.url}?text=${encodeURIComponent(message)}`;
}
