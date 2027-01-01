import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT, PRODUCTS } from '../data/tomnaData';
import { useLanguage } from '../i18n/LanguageContext';

interface RfqModalProps {
  open: boolean;
  initialProduct?: string;
  onClose: () => void;
}

export const RfqModal: React.FC<RfqModalProps> = ({
  open,
  initialProduct = '',
  onClose,
}) => {
  const { t } = useLanguage();
  const [product, setProduct] = useState(
    initialProduct || 'Cured Red Garlic (Egypt)',
  );
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [volume, setVolume] = useState(t.rfq.volumes[1]);
  const [packaging, setPackaging] = useState(t.rfq.packagingOptions[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setVolume(t.rfq.volumes[1]);
    setPackaging(t.rfq.packagingOptions[0]);
  }, [t]);

  useEffect(() => {
    if (open) {
      if (initialProduct) setProduct(initialProduct);
      setSubmitted(false);
    }
  }, [open, initialProduct]);

  if (!open) return null;

  const formattedMessage = [
    t.rfq.messageHeader,
    `• ${t.rfq.msgFields.product}: ${product}`,
    company ? `• ${t.rfq.msgFields.company}: ${company}` : null,
    name ? `• ${t.rfq.msgFields.name}: ${name}` : null,
    email ? `• ${t.rfq.msgFields.email}: ${email}` : null,
    destination ? `• ${t.rfq.msgFields.destination}: ${destination}` : null,
    `• ${t.rfq.msgFields.volume}: ${volume}`,
    `• ${t.rfq.msgFields.packaging}: ${packaging}`,
    notes ? `• ${t.rfq.msgFields.notes}: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `RFQ: ${product}${destination ? ` — ${destination}` : ''}`,
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.rfq.eyebrow}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B123C]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A764]">
              {t.rfq.eyebrow}
            </div>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#101A56]">
              {t.rfq.title}
            </h3>
            <p className="mt-1 text-xs text-[#101A56]/65">
              {t.rfq.handledBy} {CONTACT.salesName} (
              <span dir="ltr">{CONTACT.whatsappDisplay}</span>)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote dialog"
            className="rounded-full border border-[#101A56]/15 p-1.5 text-[#101A56] hover:bg-[#F1F2F6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/8 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#128C7E]" />
            <h4 className="mt-3 text-lg font-bold text-[#101A56]">
              {t.rfq.readyTitle}
            </h4>
            <p className="mt-1.5 text-sm text-[#101A56]/75">
              {t.rfq.readyDescStart} <strong>{CONTACT.salesName}</strong>{' '}
              {t.rfq.readyDescEnd}
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={buildWhatsAppUrl(formattedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1EBD5A]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.rfq.sendWhatsapp}
              </a>
              <a
                href={mailtoHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#101A56] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#6B0F7C]"
              >
                <Mail className="h-4 w-4" />
                {t.rfq.sendEmail}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 text-xs font-semibold text-[#101A56]/65 underline cursor-pointer"
            >
              {t.rfq.editDetails}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                {t.rfq.productLabel}
              </label>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
                className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
              >
                {PRODUCTS.map((p) => {
                  const value = `${p.name} (${p.origin})`;
                  const loc = t.catalog.products[p.id];
                  const label = `${loc?.name || p.name} (${t.catalog.origins[p.origin]})`;
                  return (
                    <option key={p.id} value={value}>
                      {label}
                    </option>
                  );
                })}
                <option value="Mixed Produce / Custom Program">
                  {t.rfq.mixedOption}
                </option>
                <option value="New Destination / Export Inquiry">
                  {t.rfq.newDestOption}
                </option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  {t.rfq.fullNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.rfq.fullNamePlaceholder}
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  {t.rfq.companyLabel}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.rfq.companyPlaceholder}
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  {t.rfq.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.rfq.emailPlaceholder}
                  dir="ltr"
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  {t.rfq.destinationLabel}
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={t.rfq.destinationPlaceholder}
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  {t.rfq.volumeLabel}
                </label>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                >
                  {t.rfq.volumes.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  {t.rfq.packagingLabel}
                </label>
                <select
                  value={packaging}
                  onChange={(e) => setPackaging(e.target.value)}
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                >
                  {t.rfq.packagingOptions.map((pack) => (
                    <option key={pack} value={pack}>
                      {pack}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                {t.rfq.notesLabel}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.rfq.notesPlaceholder}
                className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-full bg-[#101A56] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#6B0F7C] cursor-pointer"
              >
                {t.rfq.submitBtn}
              </button>
              <a
                href={buildWhatsAppUrl(formattedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1EBD5A]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.rfq.directWhatsapp}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
