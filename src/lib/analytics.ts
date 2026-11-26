/**
 * Eventos de analytics do site. O GA4 só é carregado após consentimento (LGPD);
 * antes disso `window.gtag` não existe e `trackEvent` não faz nada.
 */
export const ANALYTICS_EVENTS = [
  'click_whatsapp',
  'submit_rfq',
  'click_email',
  'view_product',
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];
export type AnalyticsParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: 'event', name: string, params?: AnalyticsParams) => void;
  }
}

export function isAnalyticsEvent(value: unknown): value is AnalyticsEvent {
  return typeof value === 'string' && (ANALYTICS_EVENTS as readonly string[]).includes(value);
}

export function trackEvent(name: AnalyticsEvent, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', name, params);
}

/**
 * Atributos para rastrear cliques de forma declarativa em qualquer elemento
 * (inclusive em server components). Lidos por <AnalyticsClickTracker />.
 */
export function trackAttrs(
  event: AnalyticsEvent,
  location: string,
): { 'data-track': AnalyticsEvent; 'data-track-location': string } {
  return { 'data-track': event, 'data-track-location': location };
}
