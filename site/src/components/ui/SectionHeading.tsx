interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'center' | 'left';
}

/** Eyebrow dourado em caixa-alta + título serifado + linha de apoio. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'center',
}: SectionHeadingProps) {
  const onDark = tone === 'dark';
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-[720px] text-center' : 'max-w-[560px]'}>
      <p
        className={`font-sans text-[11px] font-normal uppercase tracking-[0.24em] md:text-[12px] ${
          onDark ? 'eyebrow-dark' : 'eyebrow'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 text-balance font-sans text-[30px] font-bold leading-[1.15] md:text-[40px] ${
          onDark ? 'text-white' : 'text-black-matte'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 font-sans text-[16px] leading-relaxed md:text-[17px] ${
            onDark ? 'text-white/80' : 'text-black-surface/75'
          } ${centered ? 'mx-auto max-w-[560px]' : ''}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
