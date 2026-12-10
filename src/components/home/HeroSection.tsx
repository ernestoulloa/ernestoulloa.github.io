import { Link } from 'react-router-dom';
import { HERO_METRICS, PROFILE } from '../../data/cvData';
import { useLanguage } from '../../context/LanguageContext';

const METRIC_ACCENTS = [
  {
    text: 'text-[var(--accent-signal)]',
    bg: 'bg-[var(--accent-signal-soft)]',
  },
  {
    text: 'text-[var(--accent-teal)]',
    bg: 'bg-[var(--accent-teal-soft)]',
  },
  {
    text: 'text-[var(--accent-ink)]',
    bg: 'bg-[var(--accent-ink-soft)]',
  },
];

export function HeroSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      aria-label="Hero"
      className="border-b border-[var(--rule-hairline)] bg-[var(--surface-page)] hero-atmosphere"
    >
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-12 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Positioning & Career Focus */}
        <div className="lg:col-span-7 flex flex-col gap-6 hero-enter">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-label text-label-sm border border-[var(--rule-hairline)] text-[var(--accent-ink)]"
              style={{ backgroundColor: 'var(--accent-ink-soft)' }}
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent-teal)]" aria-hidden="true" />
              <span>{PROFILE.currentRole[locale]}</span>
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-mono-sm border border-[var(--rule-hairline)] text-[var(--accent-teal)]"
              style={{ backgroundColor: 'var(--accent-teal-soft)' }}
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                location_on
              </span>
              <span>{PROFILE.location[locale]}</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-[var(--ink-primary)] text-balance max-w-[19ch]">
            {t.hero.headline}
          </h1>

          <p className="font-body text-body-lg text-[var(--ink-muted)] max-w-[58ch] text-pretty">
            {t.hero.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="min-h-10 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change font-label text-label-lg"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
              <span>{t.actions.sayHello}</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)] transition-colors duration-state-change font-label text-label-lg cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[var(--accent-teal)]" aria-hidden="true">
                print
              </span>
              <span>{t.actions.exportPdf}</span>
            </button>

            <Link
              to="/about"
              className="min-h-10 inline-flex items-center gap-1.5 px-3 py-2 rounded font-label text-label-lg text-[var(--accent-ink)] hover:underline underline-offset-4"
            >
              <span>{t.actions.aboutMeCta}</span>
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>

        {/* Right: Risograph Monograph Plate */}
        <div className="lg:col-span-5 hero-enter" style={{ animationDelay: '80ms' }}>
          <figure
            className="rounded-md overflow-hidden border border-[var(--rule-hairline)] bg-[var(--surface-elevated)]"
            style={{ boxShadow: 'var(--hero-band-shadow)' }}
          >
            <div className="riso-spectrum-bar w-full" aria-hidden="true" />
            <div className="px-4 py-2.5 border-b border-[var(--rule-hairline)] flex flex-wrap items-center justify-between gap-x-3 gap-y-1 bg-[var(--surface-subtle)]">
              <span className="font-mono text-mono-sm text-[var(--accent-ink)] whitespace-nowrap">
                {PROFILE.coordinatesLabel}
              </span>
              <span className="font-mono text-mono-sm text-[var(--accent-signal)] whitespace-nowrap">
                {PROFILE.leadershipScope[locale]}
              </span>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden bg-inverse-surface">
              <img
                src="/images/hero_bitacora.jpg"
                alt="Editorial risograph illustration of an engineering leader field journal with compass and AI workflow nodes"
                className="w-full h-full object-cover"
              />
            </div>

            <figcaption className="border-t border-[var(--rule-hairline)] grid grid-cols-3 divide-x divide-[var(--rule-hairline)]">
              {HERO_METRICS.map((metric, idx) => {
                const accent = METRIC_ACCENTS[idx % METRIC_ACCENTS.length];
                return (
                  <div key={idx} className={`p-4 flex flex-col gap-1 ${accent.bg}`}>
                    <span className={`font-display text-headline-lg-mobile md:text-headline-md tabular-nums ${accent.text}`}>
                      {metric.value}
                    </span>
                    <span className="font-label text-label-sm text-[var(--ink-muted)] leading-snug">
                      {metric.label[locale]}
                    </span>
                  </div>
                );
              })}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
