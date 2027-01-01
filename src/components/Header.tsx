import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../data/tomnaData';
import { TomnaLogo } from './TomnaLogo';

interface HeaderProps {
  onOpenRfq: (productName?: string) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Seasonal Calendar', href: '#calendar' },
  { label: 'Quality & Packhouse', href: '#facilities' },
  { label: 'Export Map', href: '#export-map' },
  { label: 'FAQ', href: '#faq' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenRfq }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white border-b border-[#101A56]/12 shadow-sm py-3'
          : 'bg-white border-b border-[#101A56]/8 py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="shrink-0 focus:outline-none">
          <TomnaLogo variant="dark" />
        </a>

        {/* Desktop navigation — single crisp row, no wrapping */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13.5px] font-semibold text-[#101A56]/85 transition-colors hover:text-[#6B0F7C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3.5 py-2 text-[13px] font-semibold text-[#128C7E] transition-all hover:bg-[#25D366] hover:text-white"
            title={`WhatsApp ${CONTACT.salesName} (${CONTACT.whatsappDisplay})`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenRfq()}
            className="inline-flex items-center whitespace-nowrap rounded-full bg-[#101A56] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-[#6B0F7C] cursor-pointer shadow-sm"
          >
            Request Quote
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex xl:hidden items-center justify-center rounded-lg border border-[#101A56]/15 p-2 text-[#101A56] hover:bg-[#F1F2F6] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#101A56]/10 bg-white px-5 pb-6 pt-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#101A56] hover:bg-[#F1F2F6] hover:text-[#6B0F7C]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#101A56]/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRfq();
              }}
              className="w-full rounded-full bg-[#101A56] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6B0F7C]"
            >
              Request Export Quote (RFQ)
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1EBD5A]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {CONTACT.salesName} ({CONTACT.whatsappRaw})
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
