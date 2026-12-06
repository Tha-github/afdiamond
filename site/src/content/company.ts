export interface Address {
  label: string;
  street: string | null;
  complement: string | null;
  district: string | null;
  city: string;
  state: string;
  mapEmbedUrl?: string;
}

export interface Company {
  legalName: string;
  brand: string;
  tagline: string;
  cnpj: string;
  representative: {
    name: string;
    role: string;
  };
  headquarters: Address;
  branch: Address;
  landline: {
    display: string;
    e164: string;
  };
  whatsapp: {
    display: string;
    /** Somente dígitos, formato internacional (usado em wa.me) */
    e164: string;
  };
  email: string;
  personalEmail: string;
}

export const company: Company = {
  legalName: 'A.F Diamond International Petroleum & Commodities LTDA',
  brand: 'A.F diamond',
  tagline: 'Conexões que geram oportunidades',
  cnpj: '68.673.627/0001-47',
  representative: {
    name: 'Ahmed Farouk',
    role: 'Advogado egípcio, especialista em contratos comerciais internacionais',
  },
  headquarters: {
    label: 'Sede',
    street: null,
    complement: null,
    district: null,
    city: 'Assis',
    state: 'SP',
  },
  branch: {
    label: 'Filial',
    street: 'Rua Domingos Paiva, 152',
    complement: 'Apto 1604, Bloco A',
    district: 'Brás',
    city: 'São Paulo',
    state: 'SP',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.64226703935!2d-46.62008422459075!3d-23.545365661005153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce591c27e57e85%3A0x8353c03e454b0976!2sR.%20Domingos%20Paiva%2C%20152%20-%201604%20a%20-%20Br%C3%A1s%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2003043-070!5e0!3m2!1spt-BR!2sbr!4v1795915802296!5m2!1spt-BR!2sbr',
  },
  landline: {
    display: '+55 11 3207-4428',
    e164: '+551132074428',
  },
  whatsapp: {
    display: '+55 11 94329-0617',
    e164: '5511943290617',
  },
  email: 'ceo@afdiamondinternational.com.br',
  personalEmail: 'ahmedfarouk_lawyer@hotmail.com',
};
