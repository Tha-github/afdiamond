interface SideBadgeProps {
  text: string;
  className?: string;
  desktopRuleOnly?: boolean;
}

/** Selo em caixa-alta com traço dourado abaixo. */
export function SideBadge({ text, className = '', desktopRuleOnly = false }: SideBadgeProps) {
  return (
    <div className={className}>
      <div className="flex flex-col justify-between gap-3 py-1">
        <p className="max-w-[170px] font-sans text-[11px] font-normal uppercase leading-[1.6] tracking-[0.24em] text-white">
          {text}
        </p>
        <span aria-hidden="true" className={`h-0.5 w-8 bg-gold-gradient ${desktopRuleOnly ? 'hidden lg:block' : ''}`} />
      </div>
    </div>
  );
}
