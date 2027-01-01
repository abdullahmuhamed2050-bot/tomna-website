import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../data/tomnaData';
import { TomnaLogo } from './TomnaLogo';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B123C] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <TomnaLogo variant="light" />
            <p className="mt-4 text-xs leading-relaxed text-white/70">
              Vertically integrated grower and exporter of fresh &amp; cured
              garlic, seasonal produce, and IQF frozen goods from Egypt and
              Chile to 12 global markets.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={CONTACT.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tomna on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#C6A764] hover:text-[#DAC084]"
              >
                in
              </a>
              <a
                href={CONTACT.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tomna on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#C6A764] hover:text-[#DAC084]"
              >
                IG
              </a>
              <a
                href={CONTACT.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tomna on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#C6A764] hover:text-[#DAC084]"
              >
                f
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A764]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Tomna
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-white transition-colors"
                >
                  Product Catalog
                </a>
              </li>
              <li>
                <a
                  href="#calendar"
                  className="hover:text-white transition-colors"
                >
                  Seasonal Calendar
                </a>
              </li>
              <li>
                <a
                  href="#facilities"
                  className="hover:text-white transition-colors"
                >
                  Packhouse &amp; Certifications
                </a>
              </li>
              <li>
                <a
                  href="#export-map"
                  className="hover:text-white transition-colors"
                >
                  Export Map
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A764]">
              Global Offices
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A764]" />
                <a
                  href={CONTACT.egyptMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  <strong className="text-white block">Egypt HQ</strong>
                  {CONTACT.egyptAddress}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D07EE8]" />
                <div>
                  <strong className="text-white block">Chile Operations</strong>
                  {CONTACT.chileAddress}
                </div>
              </li>
            </ul>
          </div>

          {/* Sales Desk */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A764]">
              Export Sales
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <div className="font-bold text-white">{CONTACT.salesName}</div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-[#6EE7A0] hover:text-[#A7F3C2] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: {CONTACT.whatsappRaw}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.officePhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C6A764]" />
                  {CONTACT.officePhone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#C6A764]" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {year} Tomna for Agricultural Investment. All rights reserved.
          </p>
          <p>GlobalG.A.P. · GRASP · ISO 9001:2015 Certified Exporter</p>
        </div>
      </div>
    </footer>
  );
};
