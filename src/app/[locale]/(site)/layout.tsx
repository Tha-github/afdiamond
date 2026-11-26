import type { ReactNode } from 'react';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MAIN_CONTENT_ID, SkipLink } from '@/components/layout/SkipLink';
import { getServerEmails } from '@/lib/env.server';

export default function SiteLayout({ children }: { children: ReactNode }) {
  const { contact } = getServerEmails();

  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer contactEmail={contact} />
      <FloatingWhatsApp />
    </div>
  );
}
