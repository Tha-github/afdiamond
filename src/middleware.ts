import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Ignora API, arquivos internos do Next/Vercel e qualquer arquivo com extensão.
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
