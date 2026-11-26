/**
 * Registro das imagens do site. Toda imagem marcada com `placeholder: true`
 * é provisória (TODO: substituir) e está listada em docs/image-todo.md.
 */
export type SiteImage = {
  src: `/images/${string}`;
  width: number;
  height: number;
  /** Miniatura em base64 para o efeito de blur durante o carregamento. */
  blurDataURL: `data:image/${string}`;
  placeholder: boolean;
};

export const images = {
  // TODO: substituir — foto real de navio-tanque/terminal (licenciada ou do cliente).
  hero: {
    src: '/images/hero/hero-terminal-placeholder.jpg',
    width: 2400,
    height: 1350,
    blurDataURL:
      'data:image/jpeg;base64,/9j/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAJABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAIFBv/EAB0QAQACAgIDAAAAAAAAAAAAAAEAEQIEA9ESUWH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABURAQEAAAAAAAAAAAAAAAAAAACB/9oADAMBAAIRAxEAPwDLOOtVjk/KO43jpOJTyD7Q7k+EpQf/2Q==',
    placeholder: true,
  },
} as const satisfies Record<string, SiteImage>;
