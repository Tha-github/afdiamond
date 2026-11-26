import type { ComponentProps } from 'react';
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);

/** Href interno tipado (apenas caminhos declarados em routing.pathnames). */
export type AppHref = ComponentProps<typeof Link>['href'];
