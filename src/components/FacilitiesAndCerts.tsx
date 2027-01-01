import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  ShieldCheck,
  ThermometerSnowflake,
  Wrench,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/tomnaData';

const FACILITIES = [
  {
    image: '/images/packhouse-sorting.jpg',
    icon: Wrench,
    tag: 'Spanish Engineering',
    title: 'Optical Sorting & Brushing Lines',
    desc: 'Specialized garlic cleaning, brushing, grading, and sizing machinery imported directly from Spain for consistent caliber accuracy and clean export presentation.',
  },
  {
    image: '/images/quality-lab.jpg',
    icon: FlaskConical,
    tag: 'Microbiological QA',
    title: 'Field-to-Lab Safety Testing',
    desc: 'Pre- and post-harvest crop analyses, monitored irrigation reservoirs, minimal fertilizer regimes, and strict GS1 lot traceability across every shipment.',
  },
  {
    image: '/images/cold-chain-export.jpg',
    icon: ThermometerSnowflake,
    tag: 'Reefer Ready',
    title: 'Cold Storage & Container Loading',
    desc: 'Temperature-controlled staging and palletized loading directly into clean reefer containers — preserving crunch, skin integrity, and shelf life.',
  },
];

export const FacilitiesAndCerts: React.FC = () => {
  return (
    <section id="facilities" className="bg-[#FAFAF8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Packhouse Header */}
        <div className="max-w-2xl">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A764]">
            Infrastructure &amp; Food Safety
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[#101A56] sm:text-4xl">
            Built for International{' '}
            <span className="text-[#6B0F7C]">Compliance &amp; Scale</span>
          </h2>
          <p className="mt-3 text-[15px] text-[#101A56]/75">
            From Spanish packhouse lines to laboratory verification and reefer
            loading docks, every step meets demanding supermarket and importer
            audits.
          </p>
        </div>

        {/* 3 Facility Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {FACILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="overflow-hidden rounded-3xl border border-[#101A56]/10 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#101A56]/90 px-3 py-1 text-[11px] font-bold text-[#E9D7AA] backdrop-blur-sm">
                    <Icon className="h-3.5 w-3.5" />
                    {item.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#101A56]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#101A56]/72">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Certifications Strip */}
        <div className="mt-16 rounded-3xl border border-[#101A56]/10 bg-white p-6 shadow-card sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#101A56]/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C6A764]">
                <ShieldCheck className="h-4 w-4" />
                Verified Standards
              </div>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#101A56] sm:text-3xl">
                Food Safety &amp; Quality Certifications
              </h3>
            </div>
            <p className="text-xs text-[#101A56]/65 sm:text-right">
              Direct PDF certificates available for buyer compliance files.
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-2xl border border-[#101A56]/10 bg-[#FAFAF8] p-5 transition-colors hover:border-[#C6A764]"
              >
                <div>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#101A56]/8 text-[#101A56]">
                    <CheckCircle2 className="h-5 w-5 text-[#C6A764]" />
                  </div>
                  <h4 className="text-base font-bold text-[#101A56]">
                    {cert.title}
                  </h4>
                  <div className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-[#6B0F7C]">
                    {cert.code}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#101A56]/72">
                    {cert.description}
                  </p>
                </div>

                {cert.pdfUrl ? (
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#101A56] transition-colors hover:text-[#6B0F7C]"
                  >
                    <span>Download Certificate PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#101A56]/50">
                    Registered Member
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
