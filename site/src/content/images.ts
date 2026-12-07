import type { CommodityKey } from './copy.ts';

/**
 * Imagens do site. `src: null` = ainda sem imagem própria/licenciada (ver docs/image-todo.md);
 * os componentes exibem o `fallback` (gradiente CSS) enquanto isso.
 */

export interface ImageAsset {
  /** Caminho da imagem em /public, ou null enquanto pendente */
  src: string | null;
  /** srcset com larguras geradas (ex.: '/images/x-400.webp 400w, /images/x-800.webp 800w') */
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  /** Gradiente CSS usado como placeholder enquanto `src` é null */
  fallback: string;
}

export interface SiteImages {
  hero: Pick<ImageAsset, 'alt' | 'width' | 'height'> & { src: string };
  petroleum: Record<'diesel' | 'derivatives' | 'markets', ImageAsset>;
  commodities: Record<CommodityKey, ImageAsset>;
  gold: ImageAsset;
  finalCta: ImageAsset;
  ceo: ImageAsset;
  internationalFlags: ImageAsset;
}

export const images: SiteImages = {
  hero: {
    src: import.meta.env.BASE_URL + 'images/hero/banneroriginal.png',
    alt: '',
    width: 1823,
    height: 863,
  },
  petroleum: {
    diesel: {
      src: import.meta.env.BASE_URL + 'images/petroleum/diesel.webp',
      alt: 'Combustível âmbar sendo despejado em um recipiente',
      width: 450,
      height: 650,
      fallback: 'var(--gold-gradient)',
    },
    derivatives: {
      src: import.meta.env.BASE_URL + 'images/petroleum/derivados.webp',
      alt: 'Tanques metálicos de armazenamento industrial',
      width: 690,
      height: 1000,
      fallback: 'linear-gradient(160deg, var(--black-surface), #505052 52%, var(--black-deep))',
    },
    markets: {
      src: import.meta.env.BASE_URL + 'images/petroleum/mercados.webp',
      alt: 'Plataforma de petróleo em mar aberto',
      width: 1000,
      height: 667,
      fallback: 'linear-gradient(160deg, var(--black-surface), #505052 52%, var(--black-deep))',
    },
  },
  commodities: {
    sugar: {
      src: import.meta.env.BASE_URL + 'images/commodities/icumsa-45.png',
      alt: '',
      width: 1825,
      height: 862,
      fallback: 'linear-gradient(160deg, #f4efe4 0%, #e3d8c2 50%, #c9b896 100%)',
    },
    brownSugar: {
      src: import.meta.env.BASE_URL + 'images/commodities/raw-cane-sugar.webp',
      alt: '',
      width: 800,
      height: 600,
      fallback: 'var(--gold-gradient)',
    },
    icumsa150: {
      src: import.meta.env.BASE_URL + 'images/commodities/icumsa-150.png',
      alt: '',
      width: 1673,
      height: 887,
      fallback: 'var(--gold-gradient)',
    },
    soy: {
      src: import.meta.env.BASE_URL + 'images/commodities/soybeans.jpg',
      alt: 'Grãos de soja dourados em close',
      width: 552,
      height: 800,
      fallback: 'var(--gold-gradient)',
    },
    corn: {
      src: import.meta.env.BASE_URL + 'images/commodities/corn.jpg',
      alt: 'Grãos de milho dourado em close',
      width: 531,
      height: 800,
      fallback: 'var(--gold-gradient)',
    },
    coffee: {
      src: import.meta.env.BASE_URL + 'images/commodities/coffee.jpg',
      alt: 'Grãos de café torrados em close',
      width: 533,
      height: 800,
      fallback: 'linear-gradient(160deg, var(--black-surface), #505052 52%, var(--black-deep))',
    },
  },
  gold: {
    src: import.meta.env.BASE_URL + 'images/precious/gold.jpg',
    alt: 'Barras de ouro empilhadas com reflexos dourados',
    width: 960,
    height: 480,
    fallback:
      'radial-gradient(ellipse 60% 70% at 70% 50%, color-mix(in srgb, var(--gold-highlight) 55%, transparent) 0%, color-mix(in srgb, var(--gold-solid) 35%, transparent) 35%, transparent 75%), var(--black-surface)',
  },
  finalCta: {
    src: import.meta.env.BASE_URL + 'navio-de-carga-a-navegar-no-oceano_23-2152005505.avif',
    alt: 'Navio de carga navegando em mar aberto',
    width: 740,
    height: 404,
    fallback:
      'linear-gradient(170deg, var(--black-surface), #414143 52%, var(--black-deep) 100%)',
  },
  ceo: {
    src: import.meta.env.BASE_URL + 'images/leadership/responsavel1.png',
    alt: 'Ahmed Farouk',
    width: 1669,
    height: 942,
    fallback: 'var(--black-surface)',
  },
  internationalFlags: {
    src: import.meta.env.BASE_URL + 'images/leadership/responsavel2.png',
    alt: '',
    width: 1536,
    height: 1024,
    fallback: 'var(--black-surface)',
  },
};
