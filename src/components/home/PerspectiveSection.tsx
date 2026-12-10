import { LENSES, OPERATING_PRINCIPLES } from '../../data/cvData';
import type { Lens } from '../../data/types';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';

const LENS_OPTIONS: Lens[] = ['all', 'architect', 'leadership'];

const LENS_ACCENTS: Record<Lens, string> = {
  all: 'bg-tertiary text-on-tertiary border-tertiary',
  architect: 'bg-secondary text-on-secondary border-secondary',
  leadership: 'bg-primary text-on-primary border-primary',
};

const PRINCIPLE_ACCENTS = [
  {
    text: 'text-[var(--accent-signal)]',
    bg: 'var(--accent-signal-soft)',
    border: 'border-l-[var(--accent-signal)]',
  },
  {
    text: 'text-[var(--accent-teal)]',
    bg: 'var(--accent-teal-soft)',
    border: 'border-l-[var(--accent-teal)]',
  },
  {
    text: 'text-[var(--accent-ink)]',
    bg: 'var(--accent-ink-soft)',
    border: 'border-l-[var(--accent-ink)]',
  },
];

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
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-2"
    >
      {/* Left: Role Perspective & Lens Switcher */}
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
                  className={`min-h-8 px-3 py-1 rounded-sm font-label text-label-sm transition-colors duration-state-change cursor-pointer border ${
                    selected
                      ? LENS_ACCENTS[lensKey]
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border-transparent'
                  }`}
                >
                  {LENSES[lensKey].shortLabel[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] p-6 flex flex-col gap-3">
          <span className="font-mono text-mono-sm text-[var(--accent-teal)]">
            {activeLens.subtitle[locale]}
          </span>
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

        <ol className="flex flex-col gap-3">
          {OPERATING_PRINCIPLES.map((principle, idx) => {
            const { index, label } = formatPrincipleTitle(principle.badge[locale]);
            const accent = PRINCIPLE_ACCENTS[idx % PRINCIPLE_ACCENTS.length];
            return (
              <li
                key={idx}
                className={`rounded-md border border-[var(--rule-hairline)] border-l-4 ${accent.border} bg-[var(--surface-elevated)] p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline`}
              >
                <div className="sm:col-span-5 flex items-center gap-2.5">
                  {index && (
                    <span
                      className={`font-mono text-mono-sm px-2 py-0.5 rounded-sm tabular-nums ${accent.text}`}
                      style={{ backgroundColor: accent.bg }}
                    >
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
