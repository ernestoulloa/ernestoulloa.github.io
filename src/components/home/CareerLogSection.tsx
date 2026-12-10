import { useState } from 'react';
import { EXPERIENCE, LENSES } from '../../data/cvData';
import type { DomainFilter, Lens } from '../../data/types';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';

const FILTER_OPTIONS: DomainFilter[] = ['all', 'ai', 'cloud', 'leadership'];
const LENS_OPTIONS: Lens[] = ['all', 'architect', 'leadership'];

const ROLE_ACCENTS: Record<
  string,
  { dot: string; periodText: string; badgeBg: string }
> = {
  'bmw-subpo': {
    dot: 'bg-[var(--accent-signal)]',
    periodText: 'text-[var(--accent-signal)]',
    badgeBg: 'var(--accent-signal-soft)',
  },
  'bmw-fto': {
    dot: 'bg-[var(--accent-ink)]',
    periodText: 'text-[var(--accent-ink)]',
    badgeBg: 'var(--accent-ink-soft)',
  },
  'eqs-em': {
    dot: 'bg-[var(--accent-teal)]',
    periodText: 'text-[var(--accent-teal)]',
    badgeBg: 'var(--accent-teal-soft)',
  },
  'eqs-sfe': {
    dot: 'bg-[var(--accent-teal)]',
    periodText: 'text-[var(--accent-teal)]',
    badgeBg: 'var(--accent-teal-soft)',
  },
  elearnio: {
    dot: 'bg-[var(--accent-ochre)]',
    periodText: 'text-[var(--accent-ochre)]',
    badgeBg: 'var(--accent-ochre-soft)',
  },
  tcs: {
    dot: 'bg-[var(--accent-ink)]',
    periodText: 'text-[var(--accent-ink)]',
    badgeBg: 'var(--accent-ink-soft)',
  },
  etecsa: {
    dot: 'bg-[var(--ink-subtle)]',
    periodText: 'text-[var(--ink-muted)]',
    badgeBg: 'var(--surface-subtle)',
  },
};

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
    <section id="career-log" aria-label={t.career.heading} className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--rule-hairline)] pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-[var(--accent-signal)]">
            {t.career.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]">
            {t.career.heading}
          </h2>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2.5">
          {/* Domain Filter Chips */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.career.heading}>
            {FILTER_OPTIONS.map((filterKey) => {
              const isSelected = activeFilter === filterKey;
              return (
                <button
                  key={filterKey}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filterKey)}
                  className={`min-h-8 px-3.5 py-1 rounded-full border whitespace-nowrap font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'bg-tertiary text-on-tertiary border-tertiary dark:bg-primary dark:text-on-primary dark:border-primary'
                      : 'bg-[var(--surface-elevated)] text-[var(--ink-muted)] border-[var(--rule-hairline)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-ink)]'
                  }`}
                >
                  {t.career.filters[filterKey]}
                </button>
              );
            })}
          </div>

          {/* Role Lens Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-sm text-[var(--ink-muted)]">
              {t.career.lensLabel}:
            </span>
            <div
              role="group"
              aria-label={t.career.lensLabel}
              className="inline-flex items-center rounded p-0.5 border border-[var(--rule-hairline)] bg-[var(--surface-subtle)]"
            >
              {LENS_OPTIONS.map((lensKey) => {
                const isSelected = lens === lensKey;
                return (
                  <button
                    key={lensKey}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setLens(lensKey)}
                    className={`min-h-7 px-2.5 py-0.5 rounded-sm font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                      isSelected
                        ? 'bg-secondary text-on-secondary border border-secondary'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border border-transparent'
                    }`}
                  >
                    {LENSES[lensKey].shortLabel[locale]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Color-Coded Chronological Timeline */}
      <div className="relative pl-6 md:pl-8 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-[var(--rule-hairline)] flex flex-col gap-4">
        {filteredRoles.map((role) => {
          const isExpanded = Boolean(expandedRoles[role.id]);
          const accent = ROLE_ACCENTS[role.id] || {
            dot: 'bg-[var(--accent-ink)]',
            periodText: 'text-[var(--accent-ink)]',
            badgeBg: 'var(--accent-ink-soft)',
          };

          const sortedBullets = [...role.bullets].sort((a, b) => {
            if (lens === 'all') return 0;
            const aMatch = a.tags.includes(lens) ? 0 : 1;
            const bMatch = b.tags.includes(lens) ? 0 : 1;
            return aMatch - bMatch;
          });

          return (
            <article
              key={role.id}
              className="relative rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              {/* Timeline Marker Dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[24px] md:-left-[32px] top-6 w-3.5 h-3.5 rounded-full ring-4 ring-[var(--surface-page)] ${accent.dot}`}
              />

              {/* Left 3 Cols: Chronology & Location */}
              <div className="md:col-span-3 flex flex-col gap-1.5 items-start">
                <span
                  className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full tabular-nums ${accent.periodText}`}
                  style={{ backgroundColor: accent.badgeBg }}
                >
                  {role.period[locale]}
                </span>
                <span className="font-label text-label-sm text-[var(--ink-muted)]">
                  {role.shortLocation[locale]}
                </span>
              </div>

              {/* Right 9 Cols: Role Scope & Expandable Achievements */}
              <div className="md:col-span-9 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display text-headline-md text-[var(--ink-primary)]">
                    {role.role[locale]}
                  </h3>

                  {role.bullets.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleRole(role.id)}
                      aria-expanded={isExpanded}
                      className={`min-h-8 inline-flex items-center gap-1 self-start sm:self-auto font-label text-label-sm hover:underline cursor-pointer shrink-0 ${accent.periodText}`}
                    >
                      <span>{isExpanded ? t.actions.hideBullets : t.actions.showBullets}</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        {isExpanded ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                  )}
                </div>

                <p className="font-body text-body-md text-[var(--ink-muted)] max-w-[65ch] text-pretty">
                  {role.cardSummary[locale]}
                </p>

                {role.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {role.highlights.map((chip, idx) => (
                      <span
                        key={idx}
                        className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-sm ${accent.periodText}`}
                        style={{ backgroundColor: accent.badgeBg }}
                      >
                        {chip[locale]}
                      </span>
                    ))}
                  </div>
                )}

                {isExpanded && role.bullets.length > 0 && (
                  <div className="pt-3 mt-1 border-t border-[var(--rule-hairline)]">
                    <ul className="list-disc pl-5 flex flex-col gap-2 max-w-[68ch]">
                      {sortedBullets.map((bullet, bIdx) => {
                        const isLensMatch = lens === 'all' || bullet.tags.includes(lens);
                        return (
                          <li
                            key={bIdx}
                            className={`font-body text-body-md ${
                              isLensMatch ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-subtle)]'
                            }`}
                          >
                            <span>{bullet.text[locale]}</span>
                            {bullet.metric && (
                              <span className="ml-2 font-mono text-mono-sm tabular-nums text-[var(--accent-signal)]">
                                [{bullet.metric[locale]}]
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
