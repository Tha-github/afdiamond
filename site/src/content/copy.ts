import { company } from './company.ts';

/**
 * Todos os textos do site (PT-BR). Fonte da verdade: imagens em /reference.
 * Os campos serão preenchidos à medida que cada seção for implementada.
 */

export type SectionId = 'inicio' | 'atuacao' | 'petroleo' | 'commodities' | 'ouro' | 'galeria' | 'contato';

export interface Cta {
  label: string;
}

export interface NavItem {
  label: string;
  id: SectionId;
}

export interface Copy {
  skipLink: string;
  header: {
    navAriaLabel: string;
    nav: NavItem[];
    cta: Cta;
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
  };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleHighlight: string;
    description: string;
    cta: Cta;
    badge: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: { key: 'consulting' | 'representation' | 'brokerage'; title: string; text: string }[];
    safeguards: {
      heading: string;
      items: { key: 'contracts' | 'kyc' | 'sanctions'; label: string }[];
    };
  };
  petroleum: {
    eyebrow: string;
    title: string;
    description: string;
    cta: Cta;
    cards: { key: 'diesel' | 'derivatives' | 'markets'; caption: string }[];
    highlights: { key: 'markets' | 'relationships' | 'opportunities' | 'global'; label: string }[];
  };
  commodities: {
    eyebrow: string;
    title: string;
    description: string;
    cta: Cta;
    cards: { key: CommodityKey; caption: string }[];
  };
  gold: {
    eyebrow: string;
    title: string;
    description: string;
    cta: Cta;
  };
  leadership: {
    eyebrow: string;
    name: string;
    role: string;
    bio: string[];
    cta: Cta;
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    cta: Cta;
    badge: string;
  };
  footer: {
    statement: string;
    desktopStatement: string;
    legalHeading: string;
    copyright: string;
    emailLabel: string;
  };
  whatsappFloat: {
    ariaLabel: string;
  };
}

export type CommodityKey = 'sugar' | 'brownSugar' | 'icumsa150' | 'soy' | 'corn' | 'coffee';

export const pt: Copy = {
  skipLink: 'Pular para o conteúdo',
  header: {
    navAriaLabel: 'Navegação principal',
    nav: [
      { label: 'Início', id: 'inicio' },
      { label: 'Atuação', id: 'atuacao' },
      { label: 'Petróleo', id: 'petroleo' },
      { label: 'Commodities', id: 'commodities' },
      { label: 'Galeria', id: 'galeria' },
      { label: 'Contato', id: 'contato' },
    ],
    cta: {
      label: 'Fale com nossa equipe',
    },
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    menuTitle: 'Menu',
  },
  hero: {
    eyebrow: 'Comércio global, relações sólidas',
    titleLead: 'Consultoria e intermediação em',
    titleHighlight: 'commodities e derivados de petróleo',
    description:
      'Representamos exportadoras e conectamos mercados para viabilizar negócios no Brasil, América Latina e em diversos países.',
    cta: {
      label: 'Fale com nossa equipe',
    },
    badge: 'Produtos que movem o mundo',
  },
  services: {
    eyebrow: 'Nossos serviços',
    title: 'Soluções para negócios internacionais',
    description:
      'Apoiamos empresas na estruturação e na negociação de operações internacionais.',
    items: [
      {
        key: 'consulting',
        title: 'Consultoria',
        text: 'Orientação para estruturar operações de comércio exterior e definir termos contratuais.',
      },
      {
        key: 'representation',
        title: 'Representação',
        text: 'Representamos exportadoras em negociações com compradores no Brasil e no exterior.',
      },
      {
        key: 'brokerage',
        title: 'Intermediação de negócios',
        text: 'Conectamos compradores e vendedores e apoiamos a negociação dos termos comerciais.',
      },
    ],
    safeguards: {
      heading: 'Cuidados na negociação',
      items: [
        { key: 'contracts', label: 'Contratos formais e revisão jurídica' },
        { key: 'kyc', label: 'Qualificação de contrapartes (KYC/AML)' },
        { key: 'sanctions', label: 'Análise de sanções internacionais' },
      ],
    },
  },
  petroleum: {
    eyebrow: 'Derivados de petróleo',
    title: 'Energia que impulsiona o desenvolvimento',
    description:
      'Prestamos consultoria e intermediamos a negociação de combustíveis, matérias-primas petroquímicas e outras frações do petróleo, com atenção às especificações e à documentação de cada operação.',
    cta: {
      label: 'Saiba mais sobre petróleo',
    },
    cards: [
      { key: 'diesel', caption: 'Combustíveis' },
      { key: 'derivatives', caption: 'Gases e matérias-primas' },
      { key: 'markets', caption: 'Derivados industriais' },
    ],
    highlights: [
      { key: 'markets', label: 'Mercados internacionais' },
      { key: 'relationships', label: 'Relações de longo prazo' },
      { key: 'opportunities', label: 'Foco em oportunidades' },
      { key: 'global', label: 'Atuação global' },
    ],
  },
  commodities: {
    eyebrow: 'Commodities alimentícias',
    title: 'Do campo para o mundo',
    description:
      'Intermediamos negócios em commodities alimentícias, conectando produtores e exportadores a mercados internacionais, com foco em qualidade e relações comerciais sólidas.',
    cta: {
      label: 'Conheça nossas commodities',
    },
    cards: [
      { key: 'sugar', caption: 'ICUMSA 45 — Açúcar branco refinado' },
      { key: 'brownSugar', caption: 'Açúcar bruto de cana — Grau E, ICUMSA 600–1200' },
      { key: 'icumsa150', caption: 'Açúcar de Cana ICUMSA 150' },
      { key: 'soy', caption: 'Soja' },
      { key: 'corn', caption: 'Milho' },
      { key: 'coffee', caption: 'Café' },
    ],
  },
  gold: {
    eyebrow: 'Metais e pedras preciosas',
    title: 'Ouro, diamantes e pedras preciosas',
    description:
      'Prestamos consultoria e intermediamos negociações internacionais em ouro, diamantes e pedras preciosas, com atenção à procedência e à documentação.',
    cta: {
      label: 'Saiba mais',
    },
  },
  leadership: {
    eyebrow: 'Responsável',
    name: company.representative.name,
    role: 'Advogado | Contratos comerciais internacionais',
    bio: [
      'Advogado egípcio com atuação em contratos comerciais internacionais, acompanha as negociações conduzidas pela A.F diamond.',
      'Acompanha a preparação e a revisão dos contratos comerciais.',
    ],
    cta: {
      label: 'Converse pelo WhatsApp',
    },
  },
  finalCta: {
    eyebrow: 'Mercados sem fronteiras',
    title: 'Conectando oportunidades a um futuro mais próspero',
    description:
      'Com experiência e rede internacional, aproximamos mercados e criamos caminhos para novos negócios.',
    cta: {
      label: 'Fale com nossa equipe',
    },
    badge: 'Parcerias que constroem novos horizontes',
  },
  footer: {
    statement: 'Comércio Internacional: mais oportunidades para um mundo em movimento',
    desktopStatement: 'Comércio Internacional, mais oportunidades para o mundo em movimento',
    legalHeading: 'Dados da empresa',
    copyright: '© 2026 A.F diamond. Todos os direitos reservados.',
    emailLabel: 'E-mail',
  },
  whatsappFloat: {
    ariaLabel: 'Conversar no WhatsApp',
  },
};
