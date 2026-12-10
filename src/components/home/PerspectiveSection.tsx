import { LENSES, OPERATING_PRINCIPLES } from '../../data/cvData';
import type { Lens } from '../../data/types';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';

const LENS_OPTIONS: Lens[] = ['all', 'architect', 'leadership'];

function formatPrincipleTitle(badge: string): { index: string; label: string } {
  const parts = badge.split('·');
  if (parts.length < 2) {
    return { index: '', label: badge };
  }
  const indexMatch = parts[0].match(/\d+/);
  const index = indexMatch ? indexMatch[0] : '';
  const rawLabel = parts.slice(1).join('·').trim().toLowerCase();
  const label = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);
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
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-2"
    >
      {/* Left: Executive Perspective & Lens Switcher */}
      <div className="lg:col-span-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule-hairline)] pb-3">
          <h2
            id="perspective-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]"
          >
            {t.landing.perspectiveHeading}
          </h2>

          <div
            role="group"
            aria-label={t.landing.perspectiveHeading}
            className="inline-flex items-center rounded p-0.5 border border-[var(--rule-hairline)] bg-[var(--surface-subtle)]"
          >
            {LENS_OPTIONS.map((lensKey) => {
              const selected = lens === lensKey;
              return (
                <button
                  key={lensKey}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setLens(lensKey)}
                  className={`min-h-8 px-3 py-1 rounded-sm font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                    selected
                      ? 'bg-[var(--surface-elevated)] text-[var(--accent-ink)] shadow-2xs border border-[var(--rule-hairline)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border border-transparent'
                  }`}
                >
                  {LENSES[lensKey].shortLabel[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-lg text-[var(--accent-ink)]">
            {activeLens.headline[locale]}
          </h3>
          <p className="font-body text-body-lg text-[var(--ink-muted)] max-w-[60ch] text-pretty">
            {activeLens.summary[locale]}
          </p>
        </div>
      </div>

      {/* Right: Operating Principles */}
      <div className="lg:col-span-6 flex flex-col gap-5">
        <div className="border-b border-[var(--rule-hairline)] pb-3 flex items-baseline justify-between gap-3">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]">
            {t.landing.principlesHeading}
          </h2>
        </div>

        <ol className="divide-y divide-[var(--rule-hairline)] border-b border-[var(--rule-hairline)]">
          {OPERATING_PRINCIPLES.map((principle, idx) => {
            const { index, label } = formatPrincipleTitle(principle.badge[locale]);
            return (
              <li key={idx} className="py-4 first:pt-1 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                <div className="sm:col-span-5 flex items-baseline gap-2.5">
                  {index && (
                    <span className="font-mono text-mono-sm text-[var(--accent-signal)] tabular-nums">
                      {index}
                    </span>
                  )}
                  <span className="font-title text-title-md text-[var(--ink-primary)]">
                    {label}
                  </span>
                </div>
                <p className="sm:col-span-7 font-body text-body-md text-[var(--ink-muted)] text-pretty">
                  {principle.body[locale]}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
