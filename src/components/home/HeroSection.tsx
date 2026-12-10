import { Link } from 'react-router-dom';
import { HERO_METRICS, PROFILE } from '../../data/cvData';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowIcon } from '../Icons';

function splitHeadlineAccent(headline: string): { lead: string; accent: string } {
  const lastComma = headline.lastIndexOf(',');
  if (lastComma === -1) {
    return { lead: headline, accent: '' };
  }
  return {
    lead: headline.slice(0, lastComma + 1),
    accent: headline.slice(lastComma + 1).trim(),
  };
}

export function HeroSection() {
  const { locale, t } = useLanguage();
  const { lead, accent } = splitHeadlineAccent(t.hero.headline);

  return (
    <section
      aria-label="Hero"
      className="fm-hero-orbit fm-section-pad relative overflow-hidden pt-16 md:pt-24 pb-16 grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-y-12 lg:gap-x-[8vw] items-center"
    >
      {/* Left: Editorial Copy */}
      <div className="max-w-[820px] z-[1]">
        <div className="inline-flex items-center gap-2.5 mb-8 md:mb-11 text-[var(--muted)] font-mono text-[10px] font-medium tracking-[0.09em] uppercase">
          <i className="fm-status-dot" aria-hidden="true" />
          <span>{PROFILE.currentRole[locale]}</span>
        </div>

        <p className="fm-eyebrow mb-4">{PROFILE.roleTagline[locale]}</p>

        <h1 className="mb-7 text-[clamp(44px,5.6vw,84px)] leading-[0.98] tracking-[-0.06em] font-semibold text-[var(--ink)] text-balance">
          {lead}
          {accent && (
            <>
              {' '}
              <em
                className="text-[var(--accent)] font-normal not-italic italic"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {accent}
              </em>
            </>
          )}
        </h1>

        <p className="max-w-[690px] text-[var(--muted)] text-[clamp(16px,1.35vw,20px)] leading-[1.65] text-pretty">
          {t.hero.bio}
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-5 mt-10">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-4 px-[22px] py-4 bg-[var(--accent)] hover:bg-[var(--color-primary-container)] text-white text-[13px] font-bold transition-colors no-underline"
          >
            <span>{t.actions.sayHello}</span>
            <ArrowIcon diagonal />
          </a>

          <a
            href="#stories"
            className="inline-flex items-center gap-4 pb-[7px] border-b border-current text-[var(--ink)] hover:text-[var(--accent)] text-[13px] font-bold transition-colors no-underline"
          >
            <span>{t.landing.exploreStories}</span>
            <ArrowIcon />
          </a>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 pb-[7px] border-b border-transparent hover:border-current text-[var(--muted)] hover:text-[var(--ink)] text-[13px] font-semibold transition-colors no-underline"
          >
            <span>{t.actions.aboutMeCta}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Right: Cuban Cobalt Geometric Portrait Tile */}
      <div className="fm-portrait z-[1]" aria-hidden="true">
        <div className="fm-portrait-grid" />
        <div className="fm-portrait-orb" />
        <div className="fm-portrait-arc" />
        <b className="fm-portrait-monogram">{PROFILE.initials}</b>
        <small className="absolute left-6 bottom-6 z-[2] font-mono text-[9px] uppercase tracking-[0.1em] text-current">
          {PROFILE.coordinatesLabel} · {PROFILE.location[locale].split(',')[1]?.trim() || 'DE'}
        </small>
      </div>

      {/* Bottom: 3-Column Metrics Strip */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 border-t border-[var(--line)] z-[1]">
        {HERO_METRICS.map((metric, idx) => (
          <div
            key={idx}
            className={`flex items-baseline gap-3.5 pt-6 sm:pt-7 pb-5 sm:pb-0 ${
              idx > 0
                ? 'border-t sm:border-t-0 sm:border-l border-[var(--line)] sm:pl-10'
                : ''
            }`}
          >
            <strong className="text-[34px] font-bold tracking-[-0.05em] tabular-nums text-[var(--ink)]">
              {metric.value}
            </strong>
            <span className="max-w-[140px] text-[var(--muted)] font-mono text-[10px] leading-[1.4] uppercase">
              {metric.label[locale]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
