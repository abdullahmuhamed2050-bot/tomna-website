import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  MapPin,
  MessageCircle,
  Package,
  Ruler,
  Snowflake,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  type ProductCategory,
  type ProductItem,
  type ProductOrigin,
  PRODUCTS,
} from '../data/tomnaData';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductCatalogProps {
  onOpenRfq: (productName?: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onOpenRfq }) => {
  const { t } = useLanguage();
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [origin, setOrigin] = useState<'all' | ProductOrigin>('all');
  const [selected, setSelected] = useState<ProductItem | null>(null);

  const categories: { id: 'all' | ProductCategory; label: string }[] = [
    { id: 'all', label: t.catalog.categories.all },
    { id: 'garlic', label: t.catalog.categories.garlic },
    { id: 'fresh', label: t.catalog.categories.fresh },
    { id: 'frozen', label: t.catalog.categories.frozen },
  ];

  const origins: { id: 'all' | ProductOrigin; label: string }[] = [
    { id: 'all', label: t.catalog.origins.all },
    { id: 'Egypt', label: t.catalog.origins.Egypt },
    { id: 'Chile', label: t.catalog.origins.Chile },
  ];

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (origin !== 'all' && p.origin !== origin) return false;
      return true;
    });
  }, [category, origin]);

  const getLocalized = (p: ProductItem) => {
    const loc = t.catalog.products[p.id];
    return {
      name: loc?.name || p.name,
      badge: loc?.badge || p.badge,
      description: loc?.description || p.description,
      availabilityText: loc?.availabilityText || p.availabilityText,
      grade: loc?.grade || p.grade,
      shelfLife: loc?.shelfLife || p.shelfLife,
      originLabel: t.catalog.origins[p.origin],
    };
  };

  return (
    <section id="products" className="bg-[#F1F2F6]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A765]">
            {t.catalog.eyebrow}
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[#101A56] sm:text-4xl">
            {t.catalog.titlePrefix}{' '}
            <span className="text-[#6B0F7C]">{t.catalog.titleHighlight}</span>
          </h2>
          <p className="mt-3 text-[15px] text-[#101A56]/75">
            {t.catalog.subtitle}
          </p>
        </div>

        {/* Unified, balanced filter toolbar */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#101A56]/10 bg-white p-3 shadow-card lg:flex-row lg:items-center lg:justify-between lg:px-4">
          {/* Category Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((c) => {
              const count = PRODUCTS.filter(
                (p) =>
                  (c.id === 'all' || p.category === c.id) &&
                  (origin === 'all' || p.origin === origin),
              ).length;
              const isActive = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#101A56] text-white shadow-sm'
                      : 'bg-transparent text-[#101A56]/70 hover:bg-[#F1F2F6] hover:text-[#101A56]'
                  }`}
                >
                  <span>{c.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                      isActive
                        ? 'bg-white/20 text-[#E9D7AA]'
                        : 'bg-[#101A56]/7 text-[#101A56]/60'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle divider */}
          <div className="hidden h-7 w-px bg-[#101A56]/12 lg:block" />
          <div className="h-px w-full bg-[#101A56]/10 lg:hidden" />

          {/* Origin Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="me-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#101A56]/45">
              {t.catalog.originLabel}
            </span>
            {origins.map((o) => {
              const isActive = origin === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setOrigin(o.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-[13px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#C6A765] bg-[#C6A765]/15 text-[#101A56]'
                      : 'border-[#101A56]/12 bg-white text-[#101A56]/65 hover:border-[#101A56]/30 hover:text-[#101A56]'
                  }`}
                >
                  {o.id !== 'all' && (
                    <span
                      className={`h-2 w-2 rounded-full ${
                        o.id === 'Chile' ? 'bg-[#6B0F7C]' : 'bg-[#101A56]'
                      }`}
                    />
                  )}
                  <span>{o.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#101A56]/25 bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#101A56]">
              {t.catalog.noMatch}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setOrigin('all');
              }}
              className="mt-4 rounded-full bg-[#101A56] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => {
              const loc = getLocalized(product);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#101A56]/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
                >
                  {/* Photo */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#101A56]/5">
                    <img
                      src={product.image}
                      alt={`${loc.name} — ${loc.originLabel}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute start-3.5 top-3.5 flex flex-wrap gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm ${
                          product.origin === 'Chile'
                            ? 'bg-[#6B0F7C]'
                            : 'bg-[#101A56]'
                        }`}
                      >
                        <MapPin className="h-3 w-3" />
                        {loc.originLabel}
                      </span>
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#101A56] shadow-sm">
                        {loc.badge}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-[#101A56]">
                      {loc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#101A56]/70">
                      {loc.description}
                    </p>

                    {/* Clean tabular spec rows */}
                    <div className="mt-5 space-y-2.5 border-t border-[#101A56]/10 pt-4 text-xs">
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#101A56]/60">
                          <Calendar className="h-3.5 w-3.5 text-[#C6A764]" />
                          {t.catalog.season}
                        </span>
                        <span className="text-end font-bold text-[#101A56]">
                          {loc.availabilityText}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#101A56]/60">
                          <Ruler className="h-3.5 w-3.5 text-[#C6A764]" />
                          {t.catalog.calibers}
                        </span>
                        <span className="text-end font-medium text-[#101A56]">
                          {product.sizes.slice(0, 3).join(' · ')}
                          {product.sizes.length > 3 ? ' ...' : ''}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#101A56]/60">
                          {product.shelfLife ? (
                            <Snowflake className="h-3.5 w-3.5 text-[#C6A764]" />
                          ) : (
                            <Package className="h-3.5 w-3.5 text-[#C6A764]" />
                          )}
                          {product.shelfLife
                            ? t.catalog.shelfLifeLabel
                            : t.catalog.packagingLabel}
                        </span>
                        <span className="text-end font-medium text-[#101A56]">
                          {loc.shelfLife
                            ? loc.shelfLife
                            : t.catalog.exportOptions(product.packaging.length)}
                        </span>
                      </div>
                    </div>

                    {/* Card Footer CTAs */}
                    <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenRfq(`${product.name} (${product.origin})`)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#101A56] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#6B0F7C] cursor-pointer"
                      >
                        <span>{t.catalog.requestQuote}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelected(product)}
                        className="rounded-full border border-[#101A56]/20 px-4 py-2.5 text-xs font-bold text-[#101A56] transition-colors hover:bg-[#F1F2F6] cursor-pointer"
                      >
                        {t.catalog.specs}
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          t.catalog.whatsappCardMsg(loc.name, loc.originLabel),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp inquiry for ${loc.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/10 text-[#128C7E] transition-colors hover:bg-[#25D366] hover:text-white"
                        title={t.catalog.whatsappSales}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Spec Sheet Modal */}
      {selected && (() => {
        const loc = getLocalized(selected);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${loc.name} Specifications`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B123C]/65 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white ${
                      selected.origin === 'Chile' ? 'bg-[#6B0F7C]' : 'bg-[#101A56]'
                    }`}
                  >
                    {loc.originLabel} · {loc.badge}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#101A56] sm:text-3xl">
                    {loc.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-[#101A56]/15 px-3 py-1 text-xs font-bold text-[#101A56] hover:bg-[#F1F2F6] cursor-pointer"
                >
                  {t.catalog.close}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#101A56]/75">
                {loc.description}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#101A56]/8 bg-[#FAFAF8] p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C6A764]">
                    {t.catalog.availabilityWindow}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#101A56]">
                    {loc.availabilityText}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#101A56]/8 bg-[#FAFAF8] p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C6A764]">
                    {t.catalog.gradeProcessing}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#101A56]">
                    {loc.grade}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#101A56]/60">
                  {t.catalog.sizesHeading}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.sizes.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#101A56]/15 bg-white px-3 py-1 text-xs font-semibold text-[#101A56]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {selected.varieties && (
                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#101A56]/60">
                    {t.catalog.cultivarsHeading}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.varieties.map((v) => (
                      <span
                        key={v}
                        className="rounded-full bg-[#6B0F7C]/10 px-3 py-1 text-xs font-semibold text-[#6B0F7C]"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#101A56]/60">
                  {t.catalog.packagingHeading}
                </h4>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {selected.packaging.map((pack) => (
                    <li
                      key={pack}
                      className="flex items-center gap-2 rounded-xl border border-[#101A56]/10 bg-[#FAFAF8] px-3.5 py-2.5 text-xs font-semibold text-[#101A56]"
                    >
                      <Package className="h-3.5 w-3.5 shrink-0 text-[#C6A764]" />
                      {pack}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#101A56]/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const name = `${selected.name} (${selected.origin})`;
                    setSelected(null);
                    onOpenRfq(name);
                  }}
                  className="flex-1 rounded-full bg-[#101A56] px-6 py-3 text-sm font-bold text-white hover:bg-[#6B0F7C] cursor-pointer"
                >
                  {t.catalog.requestQuoteProduct}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    t.catalog.whatsappSpecMsg(loc.name, loc.originLabel),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:bg-[#1EBD5A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.catalog.whatsappSales}
                </a>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
