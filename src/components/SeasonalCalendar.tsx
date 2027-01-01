import React, { useState } from 'react';
import { CALENDAR_ROWS, type ProductCategory } from '../data/tomnaData';
import { useLanguage } from '../i18n/LanguageContext';

export const SeasonalCalendar: React.FC = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | ProductCategory>('all');
  const currentMonth = new Date().getMonth() + 1; // 1-12

  const rows = CALENDAR_ROWS.map((row, idx) => ({
    ...row,
    label: t.calendar.rows[idx]?.label || row.label,
    note: t.calendar.rows[idx]?.note || row.note,
    originLabel: t.catalog.origins[row.origin],
  })).filter((r) => filter === 'all' || r.category === filter);

  return (
    <section id="calendar" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A764]">
              {t.calendar.eyebrow}
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#101A56] sm:text-4xl">
              {t.calendar.titlePrefix}{' '}
              <span className="text-[#6B0F7C]">{t.calendar.titleHighlight}</span>
            </h2>
            <p className="mt-3 text-[15px] text-[#101A56]/75">
              {t.calendar.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: t.calendar.filters.all },
                { id: 'garlic', label: t.calendar.filters.garlic },
                { id: 'fresh', label: t.calendar.filters.fresh },
                { id: 'frozen', label: t.calendar.filters.frozen },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  filter === btn.id
                    ? 'bg-[#101A56] text-white'
                    : 'bg-[#F1F2F6] text-[#101A56]/75 hover:bg-[#101A56]/10'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#101A56]/75">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-6 rounded-full bg-[#101A56]" />
            {t.calendar.legendEgypt}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-6 rounded-full bg-[#6B0F7C]" />
            {t.calendar.legendChile}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-6 rounded-full bg-[#C6A764]" />
            {t.calendar.legendFrozen}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm border-2 border-[#C6A764] bg-[#C6A764]/20" />
            {t.calendar.legendCurrent} ({t.calendar.months[currentMonth - 1]})
          </span>
        </div>

        {/* Scrollable Matrix */}
        <div className="slim-scroll mt-5 overflow-x-auto rounded-3xl border border-[#101A56]/10 bg-[#FAFAF8] shadow-card">
          <table className="w-full min-w-[760px] border-collapse text-start">
            <thead>
              <tr className="border-b border-[#101A56]/10 bg-white">
                <th className="w-[240px] px-5 py-4 text-start text-xs font-bold uppercase tracking-wider text-[#101A56]">
                  {t.calendar.colProduct}
                </th>
                {t.calendar.months.map((m, idx) => {
                  const isNow = idx + 1 === currentMonth;
                  return (
                    <th
                      key={m}
                      className={`px-2 py-4 text-center text-xs font-bold uppercase tracking-wide ${
                        isNow
                          ? 'bg-[#C6A764]/15 text-[#101A56]'
                          : 'text-[#101A56]/65'
                      }`}
                    >
                      {m}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101A56]/8">
              {rows.map((row) => (
                <tr
                  key={`${row.origin}-${row.label}`}
                  className="transition-colors hover:bg-white"
                >
                  <td className="px-5 py-3.5 text-start">
                    <div className="text-sm font-bold text-[#101A56]">
                      {row.label}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#101A56]/60">
                      <span
                        className={`font-bold ${
                          row.origin === 'Chile'
                            ? 'text-[#6B0F7C]'
                            : 'text-[#101A56]'
                        }`}
                      >
                        {row.originLabel}
                      </span>
                      <span>·</span>
                      <span>{row.note}</span>
                    </div>
                  </td>
                  {t.calendar.months.map((m, idx) => {
                    const monthNum = idx + 1;
                    const active = row.months.includes(monthNum);
                    const isNow = monthNum === currentMonth;
                    const barColor =
                      row.category === 'frozen'
                        ? 'bg-[#C6A764]'
                        : row.origin === 'Chile'
                          ? 'bg-[#6B0F7C]'
                          : 'bg-[#101A56]';

                    return (
                      <td
                        key={m}
                        className={`px-1 py-3.5 text-center ${
                          isNow ? 'bg-[#C6A764]/10' : ''
                        }`}
                      >
                        {active ? (
                          <div
                            title={t.calendar.availableTooltip(
                              row.label,
                              row.originLabel,
                              m,
                            )}
                            className={`mx-auto h-3.5 w-full max-w-[44px] rounded-full ${barColor} shadow-xs transition-transform hover:scale-110`}
                          />
                        ) : (
                          <div className="mx-auto h-1 w-2 rounded-full bg-[#101A56]/10" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
