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

const PILLARS = [
  {
    icon: Globe2,
    title: 'Global Cold-Chain Reach',
    desc: 'Direct sea and air freight lanes delivering fresh garlic and produce to 12 countries across four continents.',
  },
  {
    icon: RefreshCw,
    title: 'Year-Round Continuity',
    desc: 'Counter-seasonal programs in Egypt (Feb–Nov) and Chile (Nov–Mar) eliminate off-season supply gaps.',
  },
  {
    icon: Leaf,
    title: 'Ethical & Sustainable',
    desc: 'Minimal fertilizer protocols, monitored water reservoirs, crop rotation, and GRASP-certified worker welfare.',
  },
  {
    icon: Award,
    title: 'Export-Grade Precision',
    desc: 'Spanish optical grading, hand or machine-brushed cleaning, and pre-/post-harvest lab testing.',
  },
];

const TABS = [
  {
    id: 'mission',
    label: 'Mission & Vision',
    icon: Compass,
    heading: 'Connecting fertile lands with global tables reliably.',
    body: 'Tomna for Agricultural Investment is an Egyptian joint-stock company built around vertical integration — from seed selection and in-house cultivation to grading, sorting, retail packaging, and international export logistics.',
    points: [
      'Uncompromising commitment to food safety and GS1 traceability',
      'Long-term partnerships with international wholesalers and supermarket chains',
      'Continuous investment in Spanish sorting machinery and cold-chain efficiency',
    ],
  },
  {
    id: 'csr',
    label: 'Sustainability & CSR',
    icon: HeartHandshake,
    heading: 'Responsible agriculture that strengthens rural communities.',
    body: 'Every harvest season supports local farming families while safeguarding soil fertility and clean groundwater across our cultivation zones.',
    points: [
      'Education: Ongoing agricultural training, hygiene workshops, and food-safety certification for staff',
      'Environment: Optimized drip irrigation, reservoir water testing, and strict crop-rotation histories',
      'Livelihood: Fair employment standards verified under GRASP social practice assessment',
    ],
  },
];

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mission' | 'csr'>('mission');
  const current = TABS.find((t) => t.id === activeTab)!;

  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-soft">
                <img
                  src="/images/egypt-garlic-harvest.jpg"
                  alt="Freshly cured Egyptian red and white garlic bulbs in wooden crate"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {/* Floating Origin Badge */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
                <div className="rounded-2xl border border-[#101A56]/10 bg-white/95 p-3.5 shadow-card backdrop-blur-sm">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#C6A764]">
                    Origin 01 · North Africa
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#101A56]">
                    Central Egypt
                  </div>
                  <div className="text-xs text-[#101A56]/65">
                    Feb – Nov Harvest Window
                  </div>
                </div>
                <div className="rounded-2xl border border-[#6B0F7C]/15 bg-white/95 p-3.5 shadow-card backdrop-blur-sm">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B0F7C]">
                    Origin 02 · South America
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-[#101A56]">
                    Chile (Counter-Season)
                  </div>
                  <div className="text-xs text-[#101A56]/65">
                    Nov – Mar Harvest Window
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A764]">
              Our Brand Story
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#101A56] sm:text-4xl">
              From Egyptian &amp; Chilean soil to{' '}
              <span className="text-[#6B0F7C]">global shelves</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#101A56]/75">
              Named after the Egyptian Arabic phrase for <em>“our garlic”</em>,
              Tomna is a vertically integrated grower and agri-food exporter
              controlling every stage — farming, harvesting, grading, sorting,
              retail packaging, and international cold-chain logistics.
            </p>

            {/* Interactive Tab Switcher */}
            <div className="mt-7 inline-flex rounded-full bg-[#F1F2F6] p-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as 'mission' | 'csr')}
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
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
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
