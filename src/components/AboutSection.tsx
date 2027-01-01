import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Globe2,
  HeartHandshake,
  Leaf,
  RefreshCw,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const PILLAR_ICONS = [Globe2, RefreshCw, Leaf, Award];

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'mission' | 'csr'>('mission');

  const tabs = [
    { id: 'mission' as const, icon: Compass, ...t.about.tabs.mission },
    { id: 'csr' as const, icon: HeartHandshake, ...t.about.tabs.csr },
  ];
  const current = tabs.find((tab) => tab.id === activeTab)!;

  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-soft">
                <img
                  src="/images/egypt-garlic-harvest.webp"
                  alt="Freshly cured Egyptian red and white garlic bulbs in wooden crate"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {/* Floating Origin Badge */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
                <div className="rounded-2xl border border-[#101A56]/10 bg-white/95 p-3.5 shadow-card backdrop-blur-sm">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C6A764]">
                    {t.about.origin1Tag}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#101A56]">
                    {t.about.origin1Title}
                  </div>
                  <div className="text-xs text-[#101A56]/65">
                    {t.about.origin1Sub}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#6B0F7C]/15 bg-white/95 p-3.5 shadow-card backdrop-blur-sm">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B0F7C]">
                    {t.about.origin2Tag}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#101A56]">
                    {t.about.origin2Title}
                  </div>
                  <div className="text-xs text-[#101A56]/65">
                    {t.about.origin2Sub}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 lg:ps-6">
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A764]">
              {t.about.eyebrow}
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#101A56] sm:text-4xl">
              {t.about.titlePrefix}{' '}
              <span className="text-[#6B0F7C]">{t.about.titleHighlight}</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#101A56]/75">
              {t.about.bodyStart} <em>{t.about.bodyQuote}</em>
              {t.about.bodyEnd}
            </p>

            {/* Interactive Tab Switcher */}
            <div className="mt-7 inline-flex rounded-full bg-[#F1F2F6] p-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                      active
                        ? 'bg-[#101A56] text-white shadow-sm'
                        : 'text-[#101A56]/70 hover:text-[#101A56]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[#101A56]/10 bg-[#FAFAF8] p-5 sm:p-6">
              <h3 className="text-base font-bold text-[#101A56]">
                {current.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#101A56]/75">
                {current.body}
              </p>
              <ul className="mt-4 space-y-2.5">
                {current.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm text-[#101A56]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A764]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div className="mt-16 grid gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Award;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-[#101A56]/10 bg-[#FAFAF8] p-6 transition-all hover:-translate-y-1 hover:border-[#C6A764]/60 hover:bg-white hover:shadow-card"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#101A56] text-[#C6A764] transition-colors group-hover:bg-[#6B0F7C] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#101A56]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#101A56]/70">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
