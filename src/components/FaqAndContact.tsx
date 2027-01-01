import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../data/tomnaData';
import { useLanguage } from '../i18n/LanguageContext';

interface FaqAndContactProps {
  onOpenRfq: (productName?: string) => void;
}

export const FaqAndContact: React.FC<FaqAndContactProps> = ({ onOpenRfq }) => {
  const { t, isRtl } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* FAQ Column */}
          <div className="lg:col-span-7">
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A764]">
              {t.faqContact.faqEyebrow}
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#101A56] sm:text-4xl">
              {t.faqContact.faqTitlePrefix}{' '}
              <span className="text-[#6B0F7C]">
                {t.faqContact.faqTitleHighlight}
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-[#101A56]/75">
              {t.faqContact.faqSubtitle}
            </p>

            <div className="mt-8 space-y-3">
              {t.faqContact.faqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-[#6B0F7C]/35 bg-[#FAFAF8]'
                        : 'border-[#101A56]/10 bg-white hover:border-[#101A56]/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start cursor-pointer"
                    >
                      <span className="text-sm font-bold text-[#101A56] sm:text-[15px]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#6B0F7C] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-[#101A56]/75">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direct Contact Card */}
          <div id="contact" className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl bg-[#101A56] p-6 text-white shadow-soft sm:p-8">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A764]">
                {t.faqContact.deskEyebrow}
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                {t.faqContact.deskTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                {t.faqContact.deskSubtitle}
              </p>

              {/* Featured Sales Contact: Mariam Edward */}
              <div className="mt-6 rounded-2xl border border-[#C6A764]/40 bg-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C6A764] text-[#0B123C]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#DAC084]">
                      {t.faqContact.salesRole}
                    </div>
                    <div className="text-base font-bold text-white">
                      {CONTACT.salesName}
                    </div>
                  </div>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <a
                    href={buildWhatsAppUrl(t.floatingWhatsapp.defaultMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1EBD5A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span dir="ltr">
                      {t.faqContact.whatsappBtn} {CONTACT.whatsappRaw}
                    </span>
                  </a>
                  <a
                    href={`tel:${CONTACT.whatsappDisplay.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {t.faqContact.callBtn}
                  </a>
                </div>
              </div>

              {/* Additional Channels */}
              <div className="mt-6 space-y-3.5 text-sm">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 text-white/85 transition-colors hover:text-[#DAC084]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C6A764]" />
                  <span dir="ltr">{CONTACT.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT.officePhone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-white/85 transition-colors hover:text-[#DAC084]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C6A764]" />
                  <span>
                    {t.faqContact.officeLabel}:{' '}
                    <span dir="ltr">{CONTACT.officePhone}</span>
                  </span>
                </a>
                <a
                  href={CONTACT.egyptMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/85 transition-colors hover:text-[#DAC084]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A764]" />
                  <span>
                    <strong className="text-white">
                      {t.faqContact.egyptHqLabel}
                    </strong>{' '}
                    {CONTACT.egyptAddress}
                  </span>
                </a>
                <div className="flex items-start gap-3 text-white/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D07EE8]" />
                  <span>
                    <strong className="text-white">
                      {t.faqContact.chileOfficeLabel}
                    </strong>{' '}
                    {CONTACT.chileAddress}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenRfq()}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A764] px-6 py-3.5 text-sm font-bold text-[#0B123C] transition-colors hover:bg-[#DAC084] cursor-pointer"
              >
                <span>{t.faqContact.openRfqBtn}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
