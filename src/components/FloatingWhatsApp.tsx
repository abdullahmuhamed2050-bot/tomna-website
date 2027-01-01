import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT } from '../data/tomnaData';
import { useLanguage } from '../i18n/LanguageContext';

export const FloatingWhatsApp: React.FC = () => {
  const { t, isRtl } = useLanguage();

  return (
    <a
      href={buildWhatsAppUrl(t.floatingWhatsapp.defaultMsg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${CONTACT.salesName} (${CONTACT.whatsappDisplay})`}
      className={`group fixed bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl shadow-[#0B123C]/25 transition-all hover:scale-105 hover:bg-[#1EBD5A] sm:bottom-6 ${
        isRtl ? 'left-5 sm:left-6' : 'right-5 sm:right-6'
      }`}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-white/60" />
        <MessageCircle className="relative h-5 w-5 fill-white/15" />
      </span>
      <span className="hidden text-xs font-bold leading-tight sm:block">
        <span className="block">{t.floatingWhatsapp.title}</span>
        <span className="block text-[10.5px] font-medium text-white/90">
          {CONTACT.salesName}
        </span>
      </span>
    </a>
  );
};
