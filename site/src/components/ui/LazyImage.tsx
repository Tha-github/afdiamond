import type { ImageAsset } from '../../content/images.ts';

interface LazyImageProps {
  image: ImageAsset;
  /** Atributo `sizes` (largura exibida por breakpoint), usado com `image.srcSet` */
  sizes: string;
  className?: string;
}

/**
 * <img> webp abaixo da dobra: lazy-load, decodificação assíncrona, width/height (sem CLS) e srcset/sizes.
 * Enquanto não houver arquivo (`src: null`), mostra o gradiente placeholder.
 */
export function LazyImage({ image, sizes, className = '' }: LazyImageProps) {
  if (image.src) {
    return (
      <img
        src={image.src}
        {...(image.srcSet ? { srcSet: image.srcSet, sizes } : {})}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`h-full w-full ${className}`}
      style={{ background: image.fallback }}
    />
  );
}
