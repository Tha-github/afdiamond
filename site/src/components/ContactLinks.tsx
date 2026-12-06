import { company } from '../content/company.ts';
import { useLanguage } from '../lib/language.tsx';
import { whatsappLink } from '../lib/whatsapp.ts';

export function ContactLinks() {
  const { copy, details } = useLanguage();
  const channels = [
    { label: details.landline, links: [{ value: company.landline.display, href: `tel:${company.landline.e164}` }] },
    { label: 'WhatsApp', links: [{ value: company.whatsapp.display, href: whatsappLink() }] },
    {
      label: copy.footer.emailLabel,
      links: [company.email, company.personalEmail].map((email) => ({ value: email, href: `mailto:${email}` })),
    },
  ];
  return (
    <dl className="grid gap-y-3 text-sm">
      {channels.map(({ label, links }) => (
        <div key={label} className="min-w-0">
          <dt className="font-semibold">{label}</dt>
          {links.map(({ value, href }) => (
            <dd key={href}>
              <a
                href={href}
                className="inline-flex min-h-11 items-center break-all underline underline-offset-4"
                {...(label === 'WhatsApp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {value}
              </a>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}
