import { company, type Address } from '../content/company.ts';
import { useLanguage } from '../lib/language.tsx';
import { ContactLinks } from './ContactLinks.tsx';
import { Logo } from './Logo.tsx';


function formatAddress(a: Address): string {
  const street = [a.street, a.complement].filter(Boolean).join(', ');
  const place = [a.district, `${a.city}/${a.state}`].filter(Boolean).join(', ');
  return street ? `${street} — ${place}` : place;
}

export function Footer() {
  const { copy, details, language } = useLanguage();
  const { footer } = copy;
  return (
    <footer className="bg-black-matte text-white">
      <div className="mx-auto grid max-w-[1280px] px-5 sm:px-8 md:grid-cols-3 md:gap-x-6 md:pt-12 md:pb-8 lg:px-10">
        <div className="flex flex-col items-center gap-8 pt-[60px] pb-4 text-center md:gap-4 md:p-0 xl:items-start xl:text-left">
          <a href="#inicio" className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light-surface">
            <Logo large transparent />
          </a>

          <p className="max-w-[300px] font-sans text-[16px] leading-snug italic">
            <span className="md:hidden">{footer.statement}</span>
            <span className="hidden md:inline">{footer.desktopStatement}</span>
          </p>
          <p className="hidden text-[13px] leading-relaxed md:block">
            {footer.copyright}
          </p>
        </div>

        <div aria-hidden="true" className="mb-8 border-t border-white/25 md:order-first md:col-span-full" />

        <div className="grid gap-y-8 md:col-span-2 md:grid-cols-2 md:gap-x-10 lg:gap-x-16 xl:gap-x-20">
          <h2 className="sr-only">{footer.legalHeading}</h2>
          <dl className="grid content-start gap-6 text-center font-sans text-[13px] leading-relaxed md:text-left">
            {[company.headquarters, company.branch].map((address, index) => (
              <div key={address.label}>
                <dt className="mb-1 font-semibold">{details.offices[index]}</dt>
                <dd>
                  {formatAddress(address)}
                  {address.mapEmbedUrl && (
                    <iframe
                      title={`${details.map} ${address.city} — ${details.offices[index]}`}
                      src={`${address.mapEmbedUrl}&hl=${language}`}
                      className="mt-2 h-40 w-full rounded-sm border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="min-w-0 text-center md:text-left">
            <h3 className="mb-3 font-semibold">{details.contacts}</h3>
            <ContactLinks />
          </div>
          <p className="mb-8 text-center text-[13px] leading-relaxed md:hidden">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
