import { Link } from 'react-router-dom';
import { LENSES, OPERATING_PRINCIPLES } from '../../data/cvData';
import type { Lens } from '../../data/types';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';
import { ArrowIcon } from '../Icons';

const LENS_OPTIONS: Lens[] = ['all', 'architect', 'leadership'];

function formatPrincipleTitle(badge: string): { index: string; label: string } {
  const parts = badge.split('·');
  if (parts.length < 2) {
    return { index: '', label: badge };
  }
  const indexMatch = parts[0].match(/\d+/);
  const index = indexMatch ? indexMatch[0] : '';
  const label = parts.slice(1).join('·').trim();
  return { index, label };
}

export function PerspectiveSection() {
  const { locale, t } = useLanguage();
  const { lens, setLens } = useLens();
  const activeLens = LENSES[lens];

  return (
    <section
      id="perspective"
      aria-labelledby="perspective-heading"
      className="fm-section-pad py-20 md:py-28 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-[0.35fr_1fr] gap-10 lg:gap-16"
    >
      <div>
        <p className="fm-tag">01 / {t.landing.perspectiveHeading}</p>
      </div>

      <div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="perspective-heading"
            className="text-[clamp(34px,4vw,60px)] leading-[1.08] tracking-[-0.055em] font-medium text-[var(--ink)]"
          >
            {t.landing.perspectiveHeading}
          </h2>

          {/* Role Lens Switcher */}
          <div
            role="group"
            aria-label={t.landing.perspectiveHeading}
            className="inline-flex items-center border border-[var(--line)] bg-[var(--card)]"
          >
            {LENS_OPTIONS.map((lensKey) => {
              const selected = lens === lensKey;
              return (
                <button
                  key={lensKey}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setLens(lensKey)}
                  className={`h-9 px-3.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                    selected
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

        <h3 className="mt-8 text-[19px] md:text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
          {activeLens.headline[locale]}
        </h3>

        <p className="max-w-[780px] mt-4 mb-14 text-[var(--muted)] text-[17px] md:text-[19px] leading-[1.7] text-pretty">
          {activeLens.summary[locale]}
        </p>

        {/* Operating Principles List */}
        <div className="border-t border-[var(--line)]">
          {OPERATING_PRINCIPLES.map((principle, idx) => {
            const { index, label } = formatPrincipleTitle(principle.badge[locale]);
            return (
              <article
                key={idx}
                className="grid grid-cols-[44px_1fr] sm:grid-cols-[60px_1fr] gap-4 py-7 border-b border-[var(--line)]"
              >
                <span className="text-[var(--accent)] font-mono text-[11px] font-medium pt-1">
                  {index || `0${idx + 1}`}
                </span>
                <div>
                  <h4 className="mb-2 text-[17px] font-semibold text-[var(--ink)]">
                    {label}
                  </h4>
                  <p className="max-w-[620px] m-0 text-[var(--muted)] text-[14px] leading-[1.65] text-pretty">
                    {principle.body[locale]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            to="/about"
            className="inline-flex items-center gap-3 pb-1.5 border-b border-current text-[var(--ink)] hover:text-[var(--accent)] text-[13px] font-bold transition-colors no-underline"
          >
            <span>{t.actions.aboutMeCta}</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
