import type { Copy } from './copy.ts';
import { company } from './company.ts';

const team = { label: 'Talk to our team' };

export const en: Copy = {
  skipLink: 'Skip to content',
  header: {
    navAriaLabel: 'Main navigation',
    nav: [
      { label: 'Home', id: 'inicio' },
      { label: 'Services', id: 'atuacao' },
      { label: 'Petroleum', id: 'petroleo' },
      { label: 'Commodities', id: 'commodities' },
      { label: 'Gallery', id: 'galeria' },
      { label: 'Contact', id: 'contato' },
    ],
    cta: team,
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menuTitle: 'Menu',
  },
  hero: {
    eyebrow: 'Global trade, lasting relationships',
    titleLead: 'Consulting and brokerage in',
    titleHighlight: 'commodities and petroleum products',
    description: 'We represent exporters and connect buyers and suppliers across Brazil, Latin America and international markets.',
    cta: team,
    badge: 'Products that move the world',
  },
  services: {
    eyebrow: 'Our services',
    title: 'Solutions for international trade',
    description: 'We help businesses structure and negotiate cross-border transactions.',
    items: [
      { key: 'consulting', title: 'Consulting', text: 'Guidance on structuring cross-border transactions and defining their contractual terms.' },
      { key: 'representation', title: 'Representation', text: 'We represent exporters in negotiations with buyers in Brazil and overseas.' },
      { key: 'brokerage', title: 'Trade brokerage', text: 'We connect buyers and sellers and help them negotiate commercial terms.' },
    ],
    safeguards: {
      heading: 'Transaction safeguards',
      items: [
        { key: 'contracts', label: 'Formal contracts and legal review' },
        { key: 'kyc', label: 'Counterparty qualification (KYC/AML)' },
        { key: 'sanctions', label: 'International sanctions screening' },
      ],
    },
  },
  petroleum: {
    eyebrow: 'Petroleum products',
    title: 'Energy for industry and transport',
    description: 'We advise on and broker transactions in fuels, petrochemical feedstocks and other petroleum fractions, with attention to specifications and transaction documentation.',
    cta: { label: 'Discuss petroleum products' },
    cards: [
      { key: 'diesel', caption: 'Fuels' },
      { key: 'derivatives', caption: 'Gases and feedstocks' },
      { key: 'markets', caption: 'Industrial derivatives' },
    ],
    highlights: [
      { key: 'markets', label: 'International markets' },
      { key: 'relationships', label: 'Long-term relationships' },
      { key: 'opportunities', label: 'New trade opportunities' },
      { key: 'global', label: 'Global reach' },
    ],
  },
  commodities: {
    eyebrow: 'Agricultural commodities',
    title: 'From producers to global markets',
    description: 'We broker agricultural commodity transactions, connecting producers and exporters with international buyers and supporting lasting commercial relationships.',
    cta: { label: 'Discuss agricultural commodities' },
    cards: [
      { key: 'sugar', caption: 'ICUMSA 45 — White Refined Sugar' },
      { key: 'brownSugar', caption: 'Raw Brown Cane Sugar — Grade E, ICUMSA 600–1200' },
      { key: 'icumsa150', caption: 'ICUMSA 150 — Cane Sugar' },
      { key: 'soy', caption: 'Soybeans' },
      { key: 'corn', caption: 'Corn' },
      { key: 'coffee', caption: 'Coffee' },
    ],
  },
  gold: {
    eyebrow: 'Precious metals and gemstones',
    title: 'Gold, diamonds and gemstones',
    description: 'We advise on and broker international transactions involving gold, diamonds and gemstones, with attention to provenance and documentation.',
    cta: { label: 'Discuss precious metals and stones' },
  },
  leadership: {
    eyebrow: 'Leadership',
    name: company.representative.name,
    role: 'Lawyer | International commercial contracts',
    bio: [
      'Ahmed Farouk is an Egyptian lawyer who works on international commercial contracts and oversees negotiations led by A.F diamond.',
      'He assists with the preparation and review of commercial contracts.',
    ],
    cta: { label: 'Talk to us on WhatsApp' },
  },
  finalCta: {
    eyebrow: 'Markets without borders',
    title: 'Let’s discuss your next transaction',
    description: 'We draw on our trade experience and international network to connect businesses with new opportunities.',
    cta: team,
    badge: 'International trade relationships',
  },
  footer: {
    statement: 'International trade creates new opportunities',
    desktopStatement: 'International trade creates new opportunities',
    legalHeading: 'Company information',
    copyright: '© 2026 A.F diamond. All rights reserved.',
    emailLabel: 'Email',
  },
  whatsappFloat: { ariaLabel: 'Chat on WhatsApp' },
};
