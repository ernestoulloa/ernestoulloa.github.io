import { useState } from 'react';
import { EXPERIENCE, LENSES } from '../../data/cvData';
import type { DomainFilter, Lens } from '../../data/types';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';

const FILTER_OPTIONS: DomainFilter[] = ['all', 'ai', 'cloud', 'leadership'];
const LENS_OPTIONS: Lens[] = ['all', 'architect', 'leadership'];

export function CareerLogSection() {
  const { locale, t } = useLanguage();
  const { lens, setLens } = useLens();
  const [activeFilter, setActiveFilter] = useState<DomainFilter>('all');
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({});

  const filteredRoles = EXPERIENCE.filter((role) =>
    activeFilter === 'all' ? true : role.filterTags.includes(activeFilter)
  );

  const toggleRole = (id: string) => {
    setExpandedRoles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="career-log"
      aria-label={t.career.heading}
      className="fm-section-pad py-20 md:py-28 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-[0.35fr_1fr] gap-10 lg:gap-16"
    >
      <div>
        <p className="fm-tag">03 / {t.career.eyebrow}</p>
      </div>

      <div>
        <h2 className="text-[clamp(34px,4vw,60px)] leading-[1.08] tracking-[-0.055em] font-medium text-[var(--ink)]">
          {t.career.heading}
        </h2>

        {/* Filter Controls & Role Lens */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.career.heading}>
            {FILTER_OPTIONS.map((filterKey) => {
              const isSelected = activeFilter === filterKey;
              return (
                <button
                  key={filterKey}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filterKey)}
                  className={`px-3.5 py-2 rounded-full border font-mono text-[10px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                      : 'bg-transparent text-[var(--muted)] border-[var(--line)] hover:text-[var(--ink)] hover:border-[var(--ink)]'
                  }`}
                >
                  {t.career.filters[filterKey]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
              {t.career.lensLabel}:
            </span>
            <div
              role="group"
              aria-label={t.career.lensLabel}
              className="inline-flex items-center border border-[var(--line)] bg-[var(--card)]"
            >
              {LENS_OPTIONS.map((lensKey) => {
                const isSelected = lens === lensKey;
                return (
                  <button
                    key={lensKey}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setLens(lensKey)}
                    className={`h-8 px-2.5 font-mono text-[10px] uppercase tracking-[0.05em] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {LENSES[lensKey].shortLabel[locale]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hairline Numbered Timeline */}
        <div className="mt-12 border-t border-[var(--line)]">
          {filteredRoles.map((role, idx) => {
            const isExpanded = Boolean(expandedRoles[role.id]);
            const sortedBullets = [...role.bullets].sort((a, b) => {
              if (lens === 'all') return 0;
              const aMatch = a.tags.includes(lens) ? 0 : 1;
              const bMatch = b.tags.includes(lens) ? 0 : 1;
              return aMatch - bMatch;
            });

            return (
              <article
                key={role.id}
                className="grid grid-cols-[32px_1fr] md:grid-cols-[38px_130px_0.8fr_1fr] gap-x-5 gap-y-2 py-7 border-b border-[var(--line)] items-start"
              >
                <span className="w-[23px] h-[23px] grid place-items-center text-[var(--muted)] border border-[var(--line)] rounded-full font-mono text-[9px] mt-0.5">
                  {idx + 1}
                </span>

                <time className="pt-1 text-[var(--muted)] font-mono text-[10px] tabular-nums col-start-2 md:col-auto">
                  {role.period[locale]}
                </time>

                <div className="col-start-2 md:col-auto">
                  <h3 className="mb-1 text-[16px] font-semibold text-[var(--ink)]">
                    {role.role[locale]}
                  </h3>
                  <b className="block text-[var(--accent)] text-[12px] font-semibold">
                    {role.company}
                  </b>
                  <span className="block text-[var(--muted)] font-mono text-[10px] mt-0.5">
                    {role.location[locale]}
                  </span>
                </div>

                <div className="col-start-2 md:col-auto flex flex-col gap-3">
                  <p className="m-0 text-[var(--muted)] text-[13.5px] leading-[1.7] text-pretty">
                    {role.cardSummary[locale]}
                  </p>

                  {role.highlights.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {role.highlights.map((chip, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2.5 py-1 rounded-full border border-[var(--line)] text-[var(--muted)] font-mono text-[10px]"
                        >
                          {chip[locale]}
                        </span>
                      ))}
                    </div>
                  )}

                  {role.bullets.length > 0 && (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleRole(role.id)}
                        aria-expanded={isExpanded}
                        className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent)] hover:underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer"
                      >
                        {isExpanded ? `− ${t.actions.hideBullets}` : `+ ${t.actions.showBullets}`}
                      </button>

                      {isExpanded && (
                        <ul className="mt-4 pt-3 border-t border-[var(--line)] list-disc pl-5 flex flex-col gap-2">
                          {sortedBullets.map((bullet, bIdx) => {
                            const isLensMatch = lens === 'all' || bullet.tags.includes(lens);
                            return (
                              <li
                                key={bIdx}
                                className={`text-[13.5px] leading-[1.65] ${
                                  isLensMatch ? 'text-[var(--ink)]' : 'text-[var(--muted)] opacity-70'
                                }`}
                              >
                                <span>{bullet.text[locale]}</span>
                                {bullet.metric && (
                                  <span className="ml-2 font-mono text-[10px] tabular-nums text-[var(--accent)]">
                                    [{bullet.metric[locale]}]
                                  </span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
