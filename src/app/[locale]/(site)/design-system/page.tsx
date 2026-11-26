/**
 * Página TEMPORÁRIA de validação visual do design system.
 * noindex/nofollow — remover antes do lançamento (ver docs/decisions.md).
 */
import type { Metadata } from 'next';
import type { Locale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Coins, Droplets, MessageCircle, ShieldCheck, Wheat } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardIcon,
  CardTitle,
  Container,
  Eyebrow,
  SectionTitle,
} from '@/components/ui';
import { company, whatsappLink } from '@/content/company';
import { cn } from '@/lib/utils';

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('designSystemTitle'),
    robots: { index: false, follow: false, nocache: true },
  };
}

const swatches = [
  { key: 'navy900', className: 'bg-navy-900', hex: '#0B1F3A', dark: true },
  { key: 'navy950', className: 'bg-navy-950', hex: '#071428', dark: true },
  { key: 'gold500', className: 'bg-gold-500', hex: '#B8892D', dark: false },
  { key: 'gold700', className: 'bg-gold-700', hex: '#7F5C1C', dark: true },
  { key: 'white', className: 'bg-white', hex: '#FFFFFF', dark: false },
  { key: 'offwhite', className: 'bg-offwhite', hex: '#F6F4EF', dark: false },
  { key: 'forest900', className: 'bg-forest-900', hex: '#14532D', dark: true },
  { key: 'graphite900', className: 'bg-graphite-900', hex: '#1A1A1A', dark: true },
] as const;

const radii = [
  { token: '--radius-xs', className: 'rounded-xs' },
  { token: '--radius-sm', className: 'rounded-sm' },
  { token: '--radius-card', className: 'rounded-card' },
  { token: '--radius-pill', className: 'rounded-pill' },
] as const;

const shadows = [
  { token: '--shadow-soft', className: 'shadow-soft' },
  { token: '--shadow-card', className: 'shadow-card' },
  { token: '--shadow-elevated', className: 'shadow-elevated' },
  { token: '--shadow-gold', className: 'shadow-gold' },
] as const;

function Block({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('border-t border-sand py-14', className)}>
      <Container className="flex flex-col gap-8">
        <h2 className="font-serif text-2xl font-medium">{title}</h2>
        {children}
      </Container>
    </section>
  );
}

export default async function DesignSystemPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('DesignSystem');
  const tc = await getTranslations('Common');
  const tCompany = await getTranslations('Company');

  return (
    <div className="bg-white">
      {/* Cabeçalho */}
      <div className="bg-navy-950 py-section">
        <Container className="flex flex-col gap-6">
          <SectionTitle
            as="h1"
            size="display"
            surface="dark"
            eyebrow={t('eyebrow')}
            title={t('title')}
            description={t('description')}
          />
          <p className="text-sm text-muted-inverse">
            {company.brandName} — {tCompany('tagline')}
          </p>
        </Container>
      </div>

      {/* Cores */}
      <Block title={t('sections.colors')}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map((s) => (
            <li key={s.key} className="overflow-hidden rounded-card border border-sand">
              <div
                className={cn(
                  'flex h-24 items-end p-3 font-mono text-xs',
                  s.className,
                  s.dark ? 'text-white' : 'text-navy-950',
                )}
              >
                {s.hex}
              </div>
              <p className="p-3 text-sm text-muted">{t(`colors.${s.key}`)}</p>
            </li>
          ))}
        </ul>
      </Block>

      {/* Tipografia */}
      <Block title={t('sections.typography')}>
        <div className="flex flex-col gap-6">
          <p className="font-serif text-display font-medium text-navy-900">
            {t('typography.display')}
          </p>
          <p className="font-serif text-heading font-medium text-navy-900">
            {t('typography.heading')}
          </p>
          <p className="max-w-prose text-lg leading-relaxed text-muted">{t('typography.body')}</p>
          <p className="text-sm text-muted">{t('typography.small')}</p>
        </div>
      </Block>

      {/* Botões */}
      <Block title={t('sections.buttons')}>
        <div className="flex flex-col gap-3">
          <Eyebrow line={false}>{t('buttons.onLight')}</Eyebrow>
          <div className="flex flex-wrap gap-4">
            <Button variant="gold">{tc('ctaQuote')}</Button>
            <Button variant="outline">{t('buttons.outline')}</Button>
            <Button variant="dark">{t('buttons.dark')}</Button>
            <Button variant="gold" arrow={false}>
              {t('buttons.noArrow')}
            </Button>
            <Button variant="gold" disabled>
              {tc('ctaQuote')}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-card bg-navy-900 p-6 md:p-8">
          <Eyebrow line={false} surface="dark">
            {t('buttons.onDark')}
          </Eyebrow>
          <div className="flex flex-wrap gap-4">
            <Button
              href={whatsappLink()}
              variant="gold"
              surface="dark"
              icon={<MessageCircle strokeWidth={1.75} />}
            >
              {tc('ctaWhatsapp')}
            </Button>
            <Button variant="outline" surface="dark">
              {t('buttons.outline')}
            </Button>
            <Button variant="dark" surface="dark">
              {t('buttons.dark')}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Eyebrow line={false}>{t('buttons.sizes')}</Eyebrow>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">{t('buttons.small')}</Button>
            <Button size="md">{t('buttons.medium')}</Button>
            <Button size="lg">{t('buttons.large')}</Button>
          </div>
        </div>
      </Block>

      {/* Eyebrows */}
      <Block title={t('sections.eyebrows')}>
        <div className="flex flex-col gap-4">
          <Eyebrow>{t('titles.eyebrow')}</Eyebrow>
          <Eyebrow line={false}>{t('titles.eyebrow')}</Eyebrow>
        </div>
        <div className="flex flex-col gap-4 rounded-card bg-navy-950 p-6">
          <Eyebrow surface="dark">{t('titles.eyebrow')}</Eyebrow>
          <Eyebrow surface="dark" line={false}>
            {t('titles.eyebrow')}
          </Eyebrow>
        </div>
      </Block>

      {/* Títulos de seção */}
      <Block title={t('sections.titles')}>
        <SectionTitle
          eyebrow={t('titles.eyebrow')}
          title={t('titles.title')}
          description={t('titles.description')}
        />
        <div className="rounded-card bg-offwhite px-6 py-12">
          <SectionTitle
            align="center"
            eyebrow={t('titles.eyebrow')}
            title={t('titles.title')}
            description={t('titles.description')}
          />
        </div>
        <div className="rounded-card bg-navy-900 px-6 py-12">
          <SectionTitle
            surface="dark"
            eyebrow={t('titles.eyebrow')}
            title={t('titles.title')}
            description={t('titles.description')}
          />
        </div>
      </Block>

      {/* Cards */}
      <Block title={t('sections.cards')}>
        <div className="grid gap-6 md:grid-cols-3">
          <Card interactive>
            <CardIcon>
              <Droplets strokeWidth={1.5} />
            </CardIcon>
            <CardTitle className="text-navy-900">{t('cards.petroleum.title')}</CardTitle>
            <p className="leading-relaxed text-muted">{t('cards.petroleum.body')}</p>
            <Badge className="self-start">{t('badges.onRequest')}</Badge>
          </Card>
          <Card variant="forest" interactive>
            <CardIcon>
              <Wheat strokeWidth={1.5} />
            </CardIcon>
            <CardTitle>{t('cards.food.title')}</CardTitle>
            <p className="leading-relaxed text-white/80">{t('cards.food.body')}</p>
          </Card>
          <Card variant="graphite" interactive>
            <CardIcon>
              <Coins strokeWidth={1.5} />
            </CardIcon>
            <CardTitle>{t('cards.gold.title')}</CardTitle>
            <p className="leading-relaxed text-white/80">{t('cards.gold.body')}</p>
          </Card>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card variant="offwhite">
            <CardTitle className="text-navy-900">{t('cards.petroleum.title')}</CardTitle>
            <p className="leading-relaxed text-muted">{tc('compliance')}</p>
          </Card>
          <Card variant="dark">
            <CardIcon>
              <ShieldCheck strokeWidth={1.5} />
            </CardIcon>
            <p className="leading-relaxed text-muted-inverse">{tc('compliance')}</p>
          </Card>
        </div>
      </Block>

      {/* Badges */}
      <Block title={t('sections.badges')}>
        <div className="flex flex-wrap items-center gap-3">
          <Badge icon={<ShieldCheck strokeWidth={1.75} />}>{t('badges.kyc')}</Badge>
          <Badge variant="navy">{t('badges.sanctions')}</Badge>
          <Badge variant="outline" className="text-navy-900">
            {t('badges.onRequest')}
          </Badge>
          <Badge variant="forest">{t('badges.food')}</Badge>
          <Badge variant="graphite">{t('badges.gold')}</Badge>
        </div>
      </Block>

      {/* Raios e sombras */}
      <Block title={t('sections.tokens')} className="pb-section">
        <div className="grid gap-6 sm:grid-cols-4">
          {radii.map((r) => (
            <div key={r.token} className="flex flex-col gap-2">
              <div className={cn('h-20 border border-gold-500 bg-offwhite', r.className)} />
              <code className="text-xs text-muted">
                {t('tokens.radius')} {r.token}
              </code>
            </div>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-4">
          {shadows.map((s) => (
            <div key={s.token} className="flex flex-col gap-2">
              <div className={cn('h-20 rounded-card bg-white', s.className)} />
              <code className="text-xs text-muted">
                {t('tokens.shadow')} {s.token}
              </code>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}
