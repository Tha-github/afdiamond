import { useLanguage } from '../lib/language.tsx';

const organizations = [
  ['Banco do Brasil', 'banco-do-brasil.jpg'],
  ['CIB', 'cib.png'],
  ['Emirates NBD', 'emirates-nbd.png'],
  ['Alfa-Bank', 'alfa-bank.webp'],
  ['NovaBank', 'novabank.png'],
  ['FDB Treyler', 'fdb-treyler.png'],
  ['Alexandria Power', 'alexandria-power.png'],
  ['Barakah', 'barakah.png'],
  ['SpecMar', 'specmar.png'],
  ['ABCE-IC', 'abce-ic.png'],
  [null, 'blue-green-emblem.png'],
  [null, 'blue-linear-emblem.png'],
  ['M+W Group', 'mw-group.jpg'],
  ['Makinsan', 'makinsan.png'],
  ['Dreem', 'dreem.png'],
  ['Uncomtech', 'uncomtech.png'],
  ['Novo Potok', 'novo-potok.jpg'],
  ['Zagorsky Pipe Plant', 'zagorsky.png'],
  ['JSW Steel', 'jsw-steel.png'],
  ['Attijariwafa Bank', 'attijariwafa-bank.png'],
  ['Ecobank', 'ecobank.jpg'],
  ['Sberbank', 'sberbank.avif'],
  ['Bank of America', 'bank-of-america.png'],
  ['MASS Group Holding', 'mass-group.png'],
  ['Arab African International Bank', 'arab-african-international-bank.webp'],
  ['Stanbic Bank', 'stanbic-bank.jpg'],
  ['Rayvag', 'rayvag.png'],
  ['Westly House Partners', 'westly-house-partners.png'],
  ['Volgabus', 'volgabus.png'],
  ['Eurogen', 'eurogen.jpg'],
  ['RTP', 'rtp.png'],
  ['Panther', 'panther.webp'],
  ['HSBC', 'hsbc.png'],
] as const;

export function Connections() {
  const { details } = useLanguage();
  return (
    <section id="conexoes" aria-labelledby="connections-title" className="bg-white px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1200px] px-2 py-8 sm:px-8 sm:py-10">
        <h2 id="connections-title" className="text-center text-balance text-[28px] font-bold text-black-matte md:text-[38px]">{details.connections}</h2>
        <ul className="mt-8 grid grid-cols-7 gap-2 sm:gap-3 lg:grid-cols-11">
          {organizations.map(([name, file]) => (
            <li key={file} className="grid h-12 min-w-0 place-items-center sm:h-16 lg:h-24 lg:px-1">
              <img src={`${import.meta.env.BASE_URL}images/connections/${file}`}
                alt={name ?? details.connectionSymbols[file === 'blue-green-emblem.png' ? 'circular' : 'geometric']}
                loading="lazy" decoding="async" className="h-full min-w-0 w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
