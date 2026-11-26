/**
 * Catálogo de produtos representados. Dados factuais e chaves aqui; textos (nome,
 * especificação, atributos, alt) em messages: Products.items.<slug>.
 *
 * Regras (CLAUDE.md): nada de preço, volume, prazo ou "garantia bancária".
 * Todo produto é "sob consulta, mediante qualificação".
 */
import type { SiteImage } from './images';

/* ------------------------------------------------------------------ */
/* Slugs                                                               */
/* ------------------------------------------------------------------ */

export const PETROLEUM_PRODUCT_SLUGS = [
  'diesel-en590',
  'jet-a1',
  'gasoil-d2',
  'urea-46',
  'sulphur',
] as const;

export const FOOD_PRODUCT_SLUGS = [
  'sugar-icumsa-45',
  'sugar-vhp',
  'soybean',
  'corn',
  'coffee-arabica',
  'coffee-conilon',
  'cotton',
  'beef',
  'poultry',
] as const;

export const PRECIOUS_METAL_SLUGS = ['gold'] as const;

export type PetroleumProductSlug = (typeof PETROLEUM_PRODUCT_SLUGS)[number];
export type FoodProductSlug = (typeof FOOD_PRODUCT_SLUGS)[number];
export type PreciousMetalSlug = (typeof PRECIOUS_METAL_SLUGS)[number];

/** Produtos exibidos como card (têm imagem, norma e 3 atributos nas mensagens). */
export type CardProductSlug = PetroleumProductSlug | FoodProductSlug;
/** Todos os slugs aceitos pelo RFQ. */
export type ProductSlug = CardProductSlug | PreciousMetalSlug;

const ALL_SLUGS: readonly string[] = [
  ...PETROLEUM_PRODUCT_SLUGS,
  ...FOOD_PRODUCT_SLUGS,
  ...PRECIOUS_METAL_SLUGS,
];

export function isProductSlug(value: unknown): value is ProductSlug {
  return typeof value === 'string' && ALL_SLUGS.includes(value);
}

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type ProductLine = 'petroleum' | 'food' | 'preciousMetals';
export type ProductCategory =
  | 'fuels'
  | 'fertilizers'
  | 'industrial'
  | 'sugar'
  | 'grains'
  | 'coffee'
  | 'cotton'
  | 'beef'
  | 'poultry';

/** Sub-seções/abas da página /commodities (também usadas como âncora: /commodities#sugar). */
export const COMMODITY_GROUPS = ['sugar', 'grains', 'coffee', 'cotton', 'meat', 'gold'] as const;
export type CommodityGroup = (typeof COMMODITY_GROUPS)[number];

export type CardProduct = {
  slug: CardProductSlug;
  line: Exclude<ProductLine, 'preciousMetals'>;
  category: ProductCategory;
  image: SiteImage;
};

export type FoodProduct = CardProduct & {
  slug: FoodProductSlug;
  line: 'food';
  group: Exclude<CommodityGroup, 'gold'>;
};

/** Atributos exibidos em cada card (sempre 3). Textos em Products.items.<slug>.attributes.<key>. */
export const PRODUCT_ATTRIBUTE_KEYS = ['a1', 'a2', 'a3'] as const;

/** Query params lidos pelo formulário RFQ para pré-selecionar produto (e corte, para carne bovina). */
export const RFQ_PRODUCT_PARAM = 'product';
export const RFQ_CUT_PARAM = 'cut';

/* ------------------------------------------------------------------ */
/* Imagens — TODO: substituir por imagens licenciadas (docs/image-todo.md) */
/* ------------------------------------------------------------------ */

const BLUR: Record<CardProductSlug, `data:image/${string}`> = {
  'diesel-en590':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGBABAQEBAQAAAAAAAAAAAAAAAgADETL/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABYRAQEBAAAAAAAAAAAAAAAAAAEAIf/aAAwDAQACEQMRAD8Ax+bJ9VLUdkqpsBv/2Q==',
  'jet-a1':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAEG/8QAGBAAAwEBAAAAAAAAAAAAAAAAAAECAxL/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABYRAQEBAAAAAAAAAAAAAAAAAAEAIf/aAAwDAQACEQMRAD8AyGVxLfZa1hsAqmwG/9k=',
  'gasoil-d2':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGBABAQEBAQAAAAAAAAAAAAAAAgADETL/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABYRAQEBAAAAAAAAAAAAAAAAAAEAIf/aAAwDAQACEQMRAD8Ax+TJ9VLUdkqpsBv/2Q==',
  'urea-46':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGhAAAgIDAAAAAAAAAAAAAAAAAAIBAxEhMf/EABUBAQEAAAAAAAAAAAAAAAAAAAED/8QAFxEBAAMAAAAAAAAAAAAAAAAAAAIRMf/aAAwDAQACEQMRAD8AyVTKvS5dM6gAZalb/9k=',
  sulphur:
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGhAAAgIDAAAAAAAAAAAAAAAAAAIBAxEhIv/EABQBAQAAAAAAAAAAAAAAAAAAAAL/xAAXEQADAQAAAAAAAAAAAAAAAAAAAQIR/9oADAMBAAIRAxEAPwDI0skT0WzpnQA1KBp//9k=',
  'sugar-icumsa-45':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGRAAAgMBAAAAAAAAAAAAAAAAAAIBAxES/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAXEQEBAQEAAAAAAAAAAAAAAAABAAIx/9oADAMBAAIRAxEAPwDNLaq71GkNcsyAIyUDl//Z',
  'sugar-vhp':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGRAAAgMBAAAAAAAAAAAAAAAAAAECAxEx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAWEQEBAQAAAAAAAAAAAAAAAAABAAL/2gAMAwEAAhEDEQA/AMyrUukyujoAzJQL/9k=',
  soybean:
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAMG/8QAGRAAAgMBAAAAAAAAAAAAAAAAAAIBAxES/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAXEQADAQAAAAAAAAAAAAAAAAAAAQIx/9oADAMBAAIRAxEAPwDNpakb0Ta5epwAUwiCw//Z',
  corn: 'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGBAAAwEBAAAAAAAAAAAAAAAAAAECAxH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABcRAQEBAQAAAAAAAAAAAAAAAAEAAjH/2gAMAwEAAhEDEQA/AM1OsrvSK2lsARkoHL//2Q==',
  'coffee-arabica':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGhAAAgIDAAAAAAAAAAAAAAAAAAIBAxIhMv/EABUBAQEAAAAAAAAAAAAAAAAAAAID/8QAFxEBAQEBAAAAAAAAAAAAAAAAAQACMf/aAAwDAQACEQMRAD8AzS2pHRDXLloARgoHL//Z',
  'coffee-conilon':
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAMG/8QAGRAAAgMBAAAAAAAAAAAAAAAAAAIBAyEy/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAXEQEBAQEAAAAAAAAAAAAAAAABAAIx/9oADAMBAAIRAxEAPwDNpakdE2uWWwARgoHL/9k=',
  cotton:
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGBAAAwEBAAAAAAAAAAAAAAAAAAECAzH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABcRAQEBAQAAAAAAAAAAAAAAAAEAAjH/2gAMAwEAAhEDEQA/AMzOqXSa2lsAZkoHL//Z',
  beef: 'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGBAAAwEBAAAAAAAAAAAAAAAAAAECAzH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABYRAQEBAAAAAAAAAAAAAAAAAAEAAv/aAAwDAQACEQMRAD8AzM6pdJraWwBmSgX/2Q==',
  poultry:
    'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAGBAAAwEBAAAAAAAAAAAAAAAAAAECAzH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABYRAQEBAAAAAAAAAAAAAAAAAAEAAv/aAAwDAQACEQMRAD8AzM6pdJraWwBmSgX/2Q==',
};

/** Placeholder padrão de produto: /images/products/<slug>-placeholder.jpg (1200×800). */
function placeholderImage(slug: CardProductSlug): SiteImage {
  return {
    src: `/images/products/${slug}-placeholder.jpg`,
    width: 1200,
    height: 800,
    blurDataURL: BLUR[slug],
    placeholder: true,
  };
}

/* ------------------------------------------------------------------ */
/* Catálogos                                                           */
/* ------------------------------------------------------------------ */

const petroleum = (slug: PetroleumProductSlug, category: ProductCategory): CardProduct => ({
  slug,
  line: 'petroleum',
  category,
  image: placeholderImage(slug),
});

export const petroleumProducts: readonly CardProduct[] = [
  petroleum('diesel-en590', 'fuels'),
  petroleum('jet-a1', 'fuels'),
  petroleum('gasoil-d2', 'fuels'),
  petroleum('urea-46', 'fertilizers'),
  petroleum('sulphur', 'industrial'),
];

const food = (
  slug: FoodProductSlug,
  category: ProductCategory,
  group: FoodProduct['group'],
): FoodProduct => ({ slug, line: 'food', category, group, image: placeholderImage(slug) });

export const foodProducts: readonly FoodProduct[] = [
  food('sugar-icumsa-45', 'sugar', 'sugar'),
  food('sugar-vhp', 'sugar', 'sugar'),
  food('soybean', 'grains', 'grains'),
  food('corn', 'grains', 'grains'),
  food('coffee-arabica', 'coffee', 'coffee'),
  food('coffee-conilon', 'coffee', 'coffee'),
  food('cotton', 'cotton', 'cotton'),
  food('beef', 'beef', 'meat'),
  food('poultry', 'poultry', 'meat'),
];

export function foodProductsByGroup(group: FoodProduct['group']): readonly FoodProduct[] {
  return foodProducts.filter((p) => p.group === group);
}

export function getFoodProduct(slug: FoodProductSlug): FoodProduct {
  const product = foodProducts.find((p) => p.slug === slug);
  if (!product) throw new Error(`Produto não encontrado: ${slug}`);
  return product;
}

/* ------------------------------------------------------------------ */
/* Carnes — cortes                                                     */
/* ------------------------------------------------------------------ */

/** Grupos do mapa de cortes bovinos (nomenclatura brasileira). */
export type BeefCutGroup = 'forequarter' | 'plate' | 'hindquarter';

export const BEEF_CUTS = [
  { key: 'pescoco', group: 'forequarter' },
  { key: 'cupim', group: 'forequarter' },
  { key: 'acem', group: 'forequarter' },
  { key: 'paleta', group: 'forequarter' },
  { key: 'peito', group: 'forequarter' },
  { key: 'musculoDianteiro', group: 'forequarter' },
  { key: 'costela', group: 'plate' },
  { key: 'fraldinha', group: 'plate' },
  { key: 'contrafile', group: 'hindquarter' },
  { key: 'fileMignon', group: 'hindquarter' },
  { key: 'alcatra', group: 'hindquarter' },
  { key: 'picanha', group: 'hindquarter' },
  { key: 'patinho', group: 'hindquarter' },
  { key: 'coxaoMole', group: 'hindquarter' },
  { key: 'coxaoDuro', group: 'hindquarter' },
  { key: 'lagarto', group: 'hindquarter' },
  { key: 'musculoTraseiro', group: 'hindquarter' },
] as const satisfies readonly { key: string; group: BeefCutGroup }[];

export type BeefCutKey = (typeof BEEF_CUTS)[number]['key'];

export const POULTRY_CUTS = [
  'whole',
  'breast',
  'breastFillet',
  'wholeWing',
  'drumette',
  'midJoint',
  'drumstick',
  'thigh',
  'legQuarter',
  'paws',
] as const;
export type PoultryCutKey = (typeof POULTRY_CUTS)[number];
