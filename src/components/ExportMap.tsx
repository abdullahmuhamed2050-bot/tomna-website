import React, { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ArrowLeft, ArrowRight, Globe2, MapPin } from 'lucide-react';
import { EXPORT_HUBS, EXPORT_MARKETS, type ExportMarket } from '../data/tomnaData';
import { useLanguage } from '../i18n/LanguageContext';

interface ExportMapProps {
  onOpenRfq: (productName?: string) => void;
}

const REGIONS = [
  'All Regions',
  'Americas',
  'Europe',
  'Middle East & Eurasia',
  'Asia-Pacific',
] as const;

export const ExportMap: React.FC<ExportMapProps> = ({ onOpenRfq }) => {
  const { t, isRtl } = useLanguage();
  const [activeRegion, setActiveRegion] = useState<string>('All Regions');
  const [hovered, setHovered] = useState<ExportMarket | null>(null);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const width = 960;
  const height = 470;

  const { countries, projection, pathGenerator } = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const fc = feature(topo, topo.objects.countries);
    const proj = geoNaturalEarth1().fitExtent(
      [
        [18, 18],
        [width - 18, height - 18],
      ],
      fc,
    );
    return {
      countries: fc.features,
      projection: proj,
      pathGenerator: geoPath(proj),
    };
  }, []);

  const visibleMarkets = EXPORT_MARKETS.filter(
    (m) => activeRegion === 'All Regions' || m.region === activeRegion,
  );

  const getOrigin = (dest: ExportMarket) =>
    dest.region === 'Americas' ? EXPORT_HUBS[1] : EXPORT_HUBS[0];

  const getDisplayName = (m: ExportMarket) => {
    if (m.hub) {
      return m.name.includes('Chile') ? t.map.chileOriginName : t.map.egyptOriginName;
    }
    return t.map.countryNames[m.name] || m.name;
  };

  const getDisplayOriginNote = (m: ExportMarket) => {
    if (m.hub) {
      return m.name.includes('Chile') ? t.map.chileOriginNote : t.map.egyptOriginNote;
    }
    const orig = getOrigin(m);
    const origName = orig.name.includes('Chile')
      ? t.catalog.origins.Chile
      : t.catalog.origins.Egypt;
    return `${t.map.primaryOrigin}: ${origName}`;
  };

  return (
    <section
      id="export-map"
      className="relative overflow-hidden bg-[#0B123C] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A764]">
              <Globe2 className="h-4 w-4" />
              {t.map.eyebrow}
            </div>
            <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
              {t.map.titlePrefix}{' '}
              <span className="italic text-[#DAC084]">{t.map.titleHighlight}</span>
            </h2>
            <p className="mt-3 text-[15px] text-white/75">
              {t.map.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setActiveRegion(region)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeRegion === region
                    ? 'bg-[#C6A764] text-[#0B123C]'
                    : 'border border-white/20 bg-white/5 text-white/80 hover:bg-white/15'
                }`}
              >
                {t.map.regions[region] || region}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive SVG Map */}
          <div
            className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#101A56]/70 p-3 sm:p-5 lg:col-span-8"
            dir="ltr"
          >
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label="Global export map showing Egypt and Chile origin hubs and 12 destination countries"
            >
              {/* Land masses */}
              <g>
                {countries.map((c, idx) => (
                  <path
                    key={c.id ?? idx}
                    d={pathGenerator(c) || ''}
                    fill="#1D2A6E"
                    stroke="#0B123C"
                    strokeWidth="0.6"
                  />
                ))}
              </g>

              {/* Trade route arcs */}
              <g>
                {visibleMarkets.map((dest) => {
                  const orig = getOrigin(dest);
                  const p1 = projection(orig.coordinates);
                  const p2 = projection(dest.coordinates);
                  if (!p1 || !p2) return null;
                  const mx = (p1[0] + p2[0]) / 2;
                  const my =
                    (p1[1] + p2[1]) / 2 -
                    Math.min(90, Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.22);
                  const isActive = hovered?.name === dest.name;
                  return (
                    <path
                      key={dest.name}
                      d={`M ${p1[0]} ${p1[1]} Q ${mx} ${my} ${p2[0]} ${p2[1]}`}
                      fill="none"
                      stroke={
                        isActive
                          ? '#DAC084'
                          : orig.name.includes('Chile')
                            ? '#B35FD0'
                            : '#C6A764'
                      }
                      strokeWidth={isActive ? 2.4 : 1.15}
                      strokeDasharray={isActive ? 'none' : '4 4'}
                      opacity={isActive ? 1 : 0.55}
                    />
                  );
                })}
              </g>

              {/* Destination pins */}
              <g>
                {visibleMarkets.map((dest) => {
                  const p = projection(dest.coordinates);
                  if (!p) return null;
                  const isActive = hovered?.name === dest.name;
                  return (
                    <g
                      key={dest.name}
                      transform={`translate(${p[0]}, ${p[1]})`}
                      onMouseEnter={() => setHovered(dest)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => setHovered(dest)}
                      className="cursor-pointer"
                    >
                      <circle
                        r={isActive ? 11 : 7}
                        fill="#DAC084"
                        opacity={isActive ? 0.35 : 0.18}
                      />
                      <circle
                        r={isActive ? 5.5 : 4}
                        fill={isActive ? '#FFFFFF' : '#DAC084'}
                        stroke="#0B123C"
                        strokeWidth="1.4"
                      />
                    </g>
                  );
                })}
              </g>

              {/* Origin Hubs (Egypt & Chile) */}
              <g>
                {EXPORT_HUBS.map((hub) => {
                  const p = projection(hub.coordinates);
                  if (!p) return null;
                  const isChile = hub.name.includes('Chile');
                  const color = isChile ? '#D07EE8' : '#C6A764';
                  return (
                    <g
                      key={hub.name}
                      transform={`translate(${p[0]}, ${p[1]})`}
                      onMouseEnter={() => setHovered(hub)}
                      onMouseLeave={() => setHovered(null)}
                      className="cursor-pointer"
                    >
                      <circle r="16" fill={color} opacity="0.22" />
                      <circle
                        r="8"
                        fill={color}
                        stroke="#FFFFFF"
                        strokeWidth="2.2"
                      />
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Hover Tooltip Banner inside Map */}
            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className="mt-3 flex min-h-[48px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0B123C]/80 px-4 py-2.5 text-xs sm:text-sm"
            >
              {hovered ? (
                <>
                  <div className="flex items-center gap-2 font-bold text-white">
                    <MapPin className="h-4 w-4 text-[#C6A764]" />
                    <span>{getDisplayName(hovered)}</span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/80">
                      {t.map.regions[hovered.region] || hovered.region}
                    </span>
                  </div>
                  <span className="text-xs text-[#DAC084]">
                    {getDisplayOriginNote(hovered)}
                  </span>
                </>
              ) : (
                <span className="text-white/65">{t.map.defaultHint}</span>
              )}
            </div>
          </div>

          {/* Visible Country List Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-white/5 p-5 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#DAC084]">
                  {t.map.activeDestinations}
                </h3>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-bold text-white">
                  {visibleMarkets.length}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {visibleMarkets.map((market) => {
                  const isActive = hovered?.name === market.name;
                  return (
                    <button
                      key={market.name}
                      type="button"
                      onMouseEnter={() => setHovered(market)}
                      onFocus={() => setHovered(market)}
                      onClick={() => setHovered(market)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-start text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#C6A764] bg-[#C6A764]/20 text-white'
                          : 'border-white/10 bg-white/5 text-white/85 hover:border-white/30'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A764]" />
                      <span className="truncate">{getDisplayName(market)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-xs text-white/75">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#C6A764] ring-2 ring-white/50" />
                  <span>
                    <strong className="text-white">{t.map.egyptHubLabel}</strong>{' '}
                    {t.map.egyptHubDesc}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#D07EE8] ring-2 ring-white/50" />
                  <span>
                    <strong className="text-white">{t.map.chileHubLabel}</strong>{' '}
                    {t.map.chileHubDesc}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenRfq(t.map.ctaProductValue)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A764] px-5 py-3 text-sm font-bold text-[#0B123C] transition-colors hover:bg-[#DAC084] cursor-pointer"
            >
              <span>{t.map.ctaPort}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
