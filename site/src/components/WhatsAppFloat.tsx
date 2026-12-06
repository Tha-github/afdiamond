import { useLanguage } from '../lib/language.tsx';
import { whatsappLink } from '../lib/whatsapp.ts';

export function WhatsAppFloat() {
  const { copy } = useLanguage();
  const { ariaLabel } = copy.whatsappFloat;
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      title={ariaLabel}
      className="whatsapp-gradient-border fixed right-4 bottom-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full text-gold-solid shadow-[0_6px_20px_color-mix(in_srgb,var(--black-deep)_28%,transparent)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-light-surface motion-reduce:transition-none sm:right-6 sm:bottom-6"
    >
      {/* Bootstrap Icons — WhatsApp (MIT) */}
      <svg aria-hidden="true" className="size-7" viewBox="0 0 16 16" fill="currentColor">
        <path d="M13.601 2.326A7.85 7.85 0 0 0 7.999 0C3.635 0 .08 3.554.08 7.918c0 1.396.365 2.76 1.057 3.965L.013 16l4.21-1.104a7.9 7.9 0 0 0 3.777.962h.004c4.363 0 7.918-3.554 7.918-7.918a7.87 7.87 0 0 0-2.32-5.614zM8 14.521a6.57 6.57 0 0 1-3.35-.917l-.24-.143-2.5.655.667-2.436-.156-.25a6.58 6.58 0 0 1-1.007-3.512A6.587 6.587 0 0 1 8.002 1.33a6.54 6.54 0 0 1 4.66 1.933 6.54 6.54 0 0 1 1.927 4.67A6.59 6.59 0 0 1 8 14.52z" />
        <path d="M11.616 9.574c-.198-.099-1.17-.577-1.351-.643-.181-.067-.313-.099-.445.1-.132.197-.51.642-.626.774-.115.133-.23.149-.428.05-.198-.1-.836-.308-1.593-.983-.589-.525-.987-1.174-1.102-1.372-.116-.198-.012-.305.087-.404.09-.089.198-.23.297-.346.1-.115.133-.198.2-.33.065-.132.032-.247-.017-.346-.05-.099-.445-1.073-.61-1.469-.16-.385-.324-.333-.445-.339l-.379-.007a.73.73 0 0 0-.527.248c-.181.198-.692.676-.692 1.65 0 .973.71 1.913.808 2.045.099.133 1.396 2.13 3.382 2.988.473.204.841.326 1.129.417.474.15.906.129 1.246.078.38-.057 1.17-.479 1.335-.941.165-.462.165-.858.115-.941-.049-.082-.18-.132-.378-.23z" />
      </svg>
    </a>
  );
}
