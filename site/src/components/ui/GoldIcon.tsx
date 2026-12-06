import type { LucideIcon, LucideProps } from 'lucide-react';

export function GoldIcon({ icon: Icon, className = '', ...props }: LucideProps & { icon: LucideIcon }) {
  return <Icon {...props} aria-hidden="true" className={['stroke-gold-gradient', className].join(' ')} />;
}

export function GoldIconGradient() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="gold-grad" gradientUnits="userSpaceOnUse" x2="24" y2="24">
          <stop offset="0%" stopColor="var(--gold-start)" />
          <stop offset="25%" stopColor="var(--gold-solid)" />
          <stop offset="50%" stopColor="var(--gold-highlight)" />
          <stop offset="75%" stopColor="var(--gold-solid)" />
          <stop offset="100%" stopColor="var(--gold-start)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
