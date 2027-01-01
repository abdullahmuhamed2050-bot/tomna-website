import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/tomnaData';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onOpenRfq: (productName?: string) => void;
}

const STAT_ICONS = [CalendarDays, Globe2, ShieldCheck, Sprout];

export const Hero: React.FC<HeroProps> = ({ onOpenRfq }) => {
  const { t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#0B123C] pt-[84px]"
    >
      {/* Background image (fast, crisp, zero heavy .mov video lag) */}
      <img
        src="/images/hero-garlic-field.webp"
        alt="Aerial view of sunlit garlic farmland rows in Egypt"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Directional gradient overlay so text side always has crisp contrast */}
      <div
        className={`absolute inset-0 ${
          isRtl
            ? 'bg-gradient-to-l from-[#0B123C]/95 via-[#101A56]/78 to-[#101A56]/35'
            : 'bg-gradient-to-r from-[#0B123C]/95 via-[#101A56]/78 to-[#101A56]/35'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B123C]/85 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-3xl">
          {/* Brand Emblem + Eyebrow */}
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C6A765]/50 bg-[#0B123C]/75 p-2.5 shadow-lg shadow-black/25 backdrop-blur-md">
              <img
                src="/images/tomna-emblem-gold.svg"
                alt="Tomna gold garlic emblem"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A765]/45 bg-[#101A56]/65 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#C6A765]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E9D7AA]">
                {t.hero.eyebrow}
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[62px]">
            {t.hero.titlePrefix}{' '}
            <span className="italic text-[#DAC084]">{t.hero.titleHighlight}</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {t.hero.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenRfq()}
              className="group inline-flex items-center gap-2 rounded-full bg-[#C6A764] px-7 py-3.5 text-sm font-bold text-[#0B123C] transition-all hover:bg-[#DAC084] cursor-pointer shadow-lg shadow-black/20"
            >
              <span>{t.hero.ctaQuote}</span>
              <ArrowIcon
                className={`h-4 w-4 transition-transform ${
                  isRtl ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
                }`}
              />
            </button>

            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              {t.hero.ctaCatalog}
            </a>

            <a
              href={buildWhatsAppUrl(t.floatingWhatsapp.defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/15 px-5 py-3.5 text-sm font-semibold text-[#A7F3C2] backdrop-blur-sm transition-all hover:bg-[#25D366] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>
          </div>
        </div>

        {/* Key Trust Metrics Bar */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:mt-16 lg:grid-cols-4">
          {t.hero.stats.map((stat, idx) => {
            const Icon = STAT_ICONS[idx] || Sprout;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-[#0B123C]/55 p-4 backdrop-blur-md sm:p-5"
              >
                <Icon className="mb-2.5 h-5 w-5 text-[#C6A764]" />
                <div className="text-xl font-bold text-white sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-white/90 sm:text-sm">
                  {stat.label}
                </div>
                <div className="mt-1 text-[11.5px] text-white/65">{stat.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
