import { useTranslations } from 'next-intl';

export const MAIN_CONTENT_ID = 'conteudo';

/** Primeiro elemento focável da página: pula direto para o <main>. */
export function SkipLink() {
  const t = useTranslations('Common');

  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      className="sr-only rounded-sm bg-navy-900 px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
    >
      {t('skipToContent')}
    </a>
  );
}
