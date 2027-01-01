import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT, PRODUCTS } from '../data/tomnaData';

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
  const [product, setProduct] = useState(initialProduct || 'Cured Red Garlic (Egypt)');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [volume, setVolume] = useState('1 × 40ft Reefer FCL');
  const [packaging, setPackaging] = useState('Telescopic Cartons (10 / 13.6 kg)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      if (initialProduct) setProduct(initialProduct);
      setSubmitted(false);
    }
  }, [open, initialProduct]);

  if (!open) return null;

  const formattedMessage = [
    `Hello ${CONTACT.salesName}, I'd like an export quote from Tomna:`,
    `• Product: ${product}`,
    company ? `• Company: ${company}` : null,
    name ? `• Name: ${name}` : null,
    email ? `• Email: ${email}` : null,
    destination ? `• Destination Port / Country: ${destination}` : null,
    `• Estimated Volume: ${volume}`,
    `• Packaging: ${packaging}`,
    notes ? `• Notes: ${notes}` : null,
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
      aria-label="Request Export Quote"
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
              B2B Request for Quote
            </div>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#101A56]">
              Get Export Pricing &amp; Availability
            </h3>
            <p className="mt-1 text-xs text-[#101A56]/65">
              Handled directly by {CONTACT.salesName} ({CONTACT.whatsappDisplay})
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
              Your RFQ is Ready to Send!
            </h4>
            <p className="mt-1.5 text-sm text-[#101A56]/75">
              For the fastest response, send your structured inquiry directly to{' '}
              <strong>{CONTACT.salesName}</strong> on WhatsApp or via email:
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={buildWhatsAppUrl(formattedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1EBD5A]"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>
              <a
                href={mailtoHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#101A56] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#6B0F7C]"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 text-xs font-semibold text-[#101A56]/65 underline cursor-pointer"
            >
              Edit inquiry details
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                Product / Variety *
              </label>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
                className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
              >
                {PRODUCTS.map((p) => {
                  const label = `${p.name} (${p.origin})`;
                  return (
                    <option key={p.id} value={label}>
                      {label}
                    </option>
                  );
                })}
                <option value="Mixed Produce / Custom Program">
                  Mixed Produce / Custom Program
                </option>
                <option value="New Destination / Export Inquiry">
                  New Destination / Export Inquiry
                </option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  Company Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Importer / Retailer"
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="buyer@company.com"
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  Destination Country / Port *
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., Rotterdam, NL"
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  Estimated Volume
                </label>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                >
                  <option>Trial Shipment / LCL</option>
                  <option>1 × 40ft Reefer FCL</option>
                  <option>2–5 Containers</option>
                  <option>Annual Supply Contract</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                  Preferred Packaging
                </label>
                <select
                  value={packaging}
                  onChange={(e) => setPackaging(e.target.value)}
                  className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
                >
                  <option>Telescopic Cartons (10 / 13.6 kg)</option>
                  <option>Mesh Bags (5 / 10 / 20 kg)</option>
                  <option>Retail Barcoded Mesh Sleeves</option>
                  <option>Open-Top Wooden / Plastic / Carton</option>
                  <option>Punnets / IQF Bulk (10 / 25 kg)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#101A56]">
                Caliber, Target Delivery &amp; Notes
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Preferred size (e.g., 50–60 mm), Incoterms (FOB/CIF), target ETD..."
                className="w-full rounded-xl border border-[#101A56]/15 bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#101A56] focus:border-[#6B0F7C] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-full bg-[#101A56] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#6B0F7C] cursor-pointer"
              >
                Prepare Quote Inquiry
              </button>
              <a
                href={buildWhatsAppUrl(formattedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1EBD5A]"
              >
                <MessageCircle className="h-4 w-4" />
                Direct WhatsApp
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
