import { GoldIconGradient } from './components/ui/GoldIcon.tsx';
import { Commodities } from './components/Commodities.tsx';
import { FinalCta } from './components/FinalCta.tsx';
import { Footer } from './components/Footer.tsx';
import { Gold } from './components/Gold.tsx';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { Leadership } from './components/Leadership.tsx';
import { Petroleum } from './components/Petroleum.tsx';
import { Services } from './components/Services.tsx';
import { WhatsAppFloat } from './components/WhatsAppFloat.tsx';
import { useLanguage } from './lib/language.tsx';
import { Gallery } from './components/Gallery.tsx';
import { Connections } from './components/Connections.tsx';

export default function App() {
  const { copy } = useLanguage();
  return (
    <>
      <GoldIconGradient />
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-[3px] bg-black-matte px-5 py-3 font-sans text-[15px] font-normal text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light-surface"
      >
        {copy.skipLink}
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="pt-[var(--header-h)] focus:outline-none">
        <Hero />
        <Services />
        <Petroleum />
        <Commodities />
        <Gold />
        <Leadership />
        <Gallery />
        <Connections />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
