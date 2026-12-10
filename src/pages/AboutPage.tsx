import { useState } from 'react';
import { CopyEmailButton } from '../components/CopyEmailButton';
import {
  ABOUT_METRICS,
  ABOUT_NARRATIVE,
  JOURNEY_CHAPTERS,
  OPERATING_PRINCIPLES,
  PROFILE,
} from '../data/cvData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const LABEL_OFFSETS: Record<string, { dx: number; dy: number }> = {
  havana: { dx: -68, dy: -18 },
  montevideo: { dx: 16, dy: 4 },
  berlin: { dx: 16, dy: -14 },
  munich: { dx: 16, dy: 22 },
};

const ABOUT_METRIC_ACCENTS = [
  'text-[var(--accent-signal)]',
  'text-[var(--accent-teal)]',
  'text-[var(--accent-ink)]',
];

const CHAPTER_ACCENTS: Record<
  string,
  { borderTop: string; text: string; bg: string }
> = {
  munich: {
    borderTop: 'border-t-[var(--accent-signal)]',
    text: 'text-[var(--accent-signal)]',
    bg: 'var(--accent-signal-soft)',
  },
  berlin: {
    borderTop: 'border-t-[var(--accent-ochre)]',
    text: 'text-[var(--accent-ochre)]',
    bg: 'var(--accent-ochre-soft)',
  },
  montevideo: {
    borderTop: 'border-t-[var(--accent-teal)]',
    text: 'text-[var(--accent-teal)]',
    bg: 'var(--accent-teal-soft)',
  },
  havana: {
    borderTop: 'border-t-[var(--accent-ink)]',
    text: 'text-[var(--accent-ink)]',
    bg: 'var(--accent-ink-soft)',
  },
};

export function AboutPage() {
  const { locale, t } = useLanguage();
  const { theme } = useTheme();
  const [activeCityId, setActiveCityId] = useState<string>('munich');

  const isDark = theme === 'dark';
  const activeChapter =
    JOURNEY_CHAPTERS.find((c) => c.id === activeCityId) || JOURNEY_CHAPTERS[0];

  return (
    <>
      {/* About Me Hero */}
      <section
        id="about"
        aria-label={t.nav.aboutMe}
        className="border-b border-[var(--rule-hairline)] bg-[var(--surface-page)] hero-atmosphere"
      >
        <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-mono text-mono-sm text-[var(--accent-signal)] border border-[var(--rule-hairline)] whitespace-nowrap"
                style={{ backgroundColor: 'var(--accent-signal-soft)' }}
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  person
                </span>
                <span>{t.about.eyebrow}</span>
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-label text-label-sm text-[var(--accent-teal)] border border-[var(--rule-hairline)] whitespace-nowrap"
                style={{ backgroundColor: 'var(--accent-teal-soft)' }}
              >
                {t.about.rolePill}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-[var(--ink-primary)] text-balance">
              {t.about.headline}
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-[var(--ink-muted)] max-w-prose text-pretty">
              {t.about.intro}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--rule-hairline)]">
              {ABOUT_METRICS.map((metric, idx) => (
                <div key={idx} className="flex flex-col">
                  <span
                    className={`font-display text-headline-lg-mobile md:text-headline-lg tabular-nums ${
                      ABOUT_METRIC_ACCENTS[idx % ABOUT_METRIC_ACCENTS.length]
                    }`}
                  >
                    {metric.value}
                  </span>
                  <span className="font-label text-label-sm text-[var(--ink-muted)]">
                    {metric.label[locale]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <figure
              className="rounded-md overflow-hidden border border-[var(--rule-hairline)] bg-[var(--surface-elevated)]"
              style={{ boxShadow: 'var(--hero-band-shadow)' }}
            >
              <div className="riso-spectrum-bar w-full" aria-hidden="true" />
              <div className="bg-[#FAF6EE]">
                <img
                  src="/images/story_team_craft.jpg"
                  alt="Editorial risograph illustration of modular engineering craft and collaborative product leadership"
                  className="w-full h-56 md:h-80 object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-[var(--surface-subtle)] border-t border-[var(--rule-hairline)] flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-[var(--accent-ink)]">
                  {t.about.routeCaption}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main
        id="main-content"
        className="flex-1 max-w-[1180px] w-full mx-auto px-4 md:px-8 py-12 md:py-16 flex flex-col gap-16"
      >
        {/* Section 1: Narrative + Operating Principles */}
        <section aria-label={t.about.storyHeading} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-1 border-b border-[var(--rule-hairline)] pb-4">
              <span className="font-mono text-mono-sm text-[var(--accent-teal)]">
                {t.about.storyEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]">
                {t.about.storyHeading}
              </h2>
            </div>

            <p className="font-body text-body-lg text-[var(--ink-primary)] text-pretty">
              {ABOUT_NARRATIVE.p1[locale]}
            </p>

            <p className="font-body text-body-lg text-[var(--ink-muted)] text-pretty">
              {ABOUT_NARRATIVE.p2[locale]}
            </p>

            <blockquote className="p-6 rounded-md border border-[var(--rule-hairline)] border-l-4 border-l-[var(--accent-signal)] bg-[var(--surface-elevated)] flex flex-col gap-2">
              <p className="font-headline text-headline-md text-[var(--ink-primary)] text-pretty">
                {ABOUT_NARRATIVE.quote[locale]}
              </p>
              <span className="font-mono text-mono-sm text-[var(--accent-signal)]">
                ERNESTO ULLOA GÓMEZ · MUNICH
              </span>
            </blockquote>
          </div>

          <aside
            aria-label={t.about.principlesHeading}
            className="lg:col-span-5 rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] overflow-hidden"
          >
            <div className="h-1 w-full bg-[var(--accent-teal)]" aria-hidden="true" />
            <div className="p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1 border-b border-[var(--rule-hairline)] pb-4">
                <span className="font-mono text-mono-sm text-[var(--accent-teal)]">
                  {t.about.principlesEyebrow}
                </span>
                <h3 className="font-headline text-headline-md text-[var(--ink-primary)]">
                  {t.about.principlesHeading}
                </h3>
              </div>

              {OPERATING_PRINCIPLES.map((principle, idx) => {
                const isLast = idx === OPERATING_PRINCIPLES.length - 1;
                const badgeTone =
                  idx === 0
                    ? 'text-[var(--accent-signal)]'
                    : idx === 1
                    ? 'text-[var(--accent-teal)]'
                    : 'text-[var(--accent-ink)]';
                return (
                  <div
                    key={idx}
                    className={`flex flex-col gap-1.5 ${
                      isLast ? '' : 'border-b border-[var(--rule-hairline)] pb-4'
                    }`}
                  >
                    <span className={`font-mono text-mono-sm ${badgeTone}`}>
                      {principle.badge[locale]}
                    </span>
                    <p className="font-body text-body-md text-[var(--ink-muted)] text-pretty">
                      {principle.body[locale]}
                    </p>
                  </div>
                );
              })}
            </div>
          </aside>
        </section>

        {/* Section 2: Interactive 4-City Route Map + Four Chapters */}
        <section aria-label={t.about.chaptersHeading} className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4 border-b border-[var(--rule-hairline)] pb-4 flex-wrap">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-[var(--accent-ink)]">
                {t.about.chaptersEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]">
                {t.about.chaptersHeading}
              </h2>
            </div>
            <span className="font-body text-body-md text-[var(--ink-muted)]">
              {t.about.chaptersSubtitle}
            </span>
          </div>

          {/* Interactive 4-City Route SVG */}
          <div className="rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] p-4 md:p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 overflow-x-auto">
              <svg
                className="w-full min-w-[440px] h-auto block"
                viewBox="0 0 700 370"
                role="img"
                aria-label={t.about.routeCaption}
              >
                {[90, 180, 270].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1={20}
                    y1={y}
                    x2={680}
                    y2={y}
                    stroke={isDark ? 'rgba(132,152,174,0.22)' : '#DDD5C7'}
                    strokeWidth={0.75}
                    strokeDasharray="3 5"
                  />
                ))}
                {[140, 280, 420, 560].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1={20}
                    x2={x}
                    y2={350}
                    stroke={isDark ? 'rgba(132,152,174,0.22)' : '#DDD5C7'}
                    strokeWidth={0.75}
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Stylized geographic mass anchors */}
                <path
                  d="M 95 160 L 210 155 L 225 225 L 145 235 L 95 200 Z"
                  fill={isDark ? '#151F2B' : '#F1ECE1'}
                  stroke={isDark ? 'rgba(132,152,174,0.38)' : '#D0C6B6'}
                  strokeWidth={1}
                />
                <path
                  d="M 220 245 L 325 245 L 340 335 L 245 345 L 215 290 Z"
                  fill={isDark ? '#151F2B' : '#F1ECE1'}
                  stroke={isDark ? 'rgba(132,152,174,0.38)' : '#D0C6B6'}
                  strokeWidth={1}
                />
                <path
                  d="M 445 75 L 635 75 L 645 190 L 455 195 L 435 130 Z"
                  fill={isDark ? '#151F2B' : '#F1ECE1'}
                  stroke={isDark ? 'rgba(132,152,174,0.38)' : '#D0C6B6'}
                  strokeWidth={1}
                />

                {/* Route curve: Havana -> Montevideo -> Berlin -> Munich */}
                <path
                  d="M 185 205 Q 260 245 295 315 Q 375 180 515 120 Q 535 130 545 145"
                  fill="none"
                  stroke={isDark ? '#5CD6C8' : '#0D6E64'}
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />

                {[...JOURNEY_CHAPTERS].reverse().map((chapter) => {
                  const isActive = chapter.id === activeCityId;
                  const offset = LABEL_OFFSETS[chapter.id] || { dx: 14, dy: 0 };

                  return (
                    <g
                      key={chapter.id}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isActive}
                      aria-label={`${chapter.city}, ${chapter.countryLabel[locale]} (${chapter.period[locale]})`}
                      onClick={() => setActiveCityId(chapter.id)}
                      onKeyDown={(ev) => {
                        if (ev.key === 'Enter' || ev.key === ' ') {
                          ev.preventDefault();
                          setActiveCityId(chapter.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle
                        cx={chapter.coords.x}
                        cy={chapter.coords.y}
                        r={isActive ? 10 : 7}
                        fill={
                          isActive
                            ? isDark
                              ? '#FF876C'
                              : '#C93B1E'
                            : isDark
                            ? '#0D141C'
                            : '#FFFFFF'
                        }
                        stroke={isDark ? '#7AB8F0' : '#164A7A'}
                        strokeWidth={2.5}
                      />
                      <text
                        x={chapter.coords.x + offset.dx}
                        y={chapter.coords.y + offset.dy}
                        fill={isDark ? '#F4F0E6' : '#14191F'}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '13px',
                          fontWeight: isActive ? 700 : 500,
                        }}
                      >
                        {chapter.city}
                      </text>
                      <text
                        x={chapter.coords.x + offset.dx}
                        y={chapter.coords.y + offset.dy + 15}
                        fill={isDark ? '#5CD6C8' : '#46505C'}
                        style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}
                      >
                        {chapter.period[locale]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.about.chaptersHeading}>
                {JOURNEY_CHAPTERS.map((chapter) => {
                  const isActive = chapter.id === activeCityId;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCityId(chapter.id)}
                      className={`px-3 py-1 rounded-full font-mono text-mono-sm border transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] border-[var(--rule-hairline)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {chapter.city}
                    </button>
                  );
                })}
              </div>

              <div className="rounded border border-[var(--rule-hairline)] bg-[var(--surface-subtle)] p-4 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-[var(--accent-signal)]">
                    {activeChapter.countryCode}
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums text-[var(--accent-teal)]">
                    {activeChapter.period[locale]}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-[var(--ink-primary)]">
                  {activeChapter.organization}
                </h3>
                <p className="font-label text-label-sm text-[var(--accent-ink)]">
                  {activeChapter.role[locale]}
                </p>
                <p className="font-body text-body-md text-[var(--ink-muted)] pt-1">
                  {activeChapter.summary[locale]}
                </p>
              </div>
              <p className="font-label text-label-sm text-[var(--ink-subtle)]">
                {t.about.mapHint}
              </p>
            </div>
          </div>

          {/* Four Chapters 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {JOURNEY_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeCityId;
              const accent = CHAPTER_ACCENTS[chapter.id] || {
                borderTop: 'border-t-[var(--accent-ink)]',
                text: 'text-[var(--accent-ink)]',
                bg: 'var(--accent-ink-soft)',
              };
              return (
                <article
                  key={chapter.id}
                  onClick={() => setActiveCityId(chapter.id)}
                  className={`h-full rounded-md border border-t-4 ${accent.borderTop} bg-[var(--surface-elevated)] p-6 flex flex-col justify-between gap-2 cursor-pointer transition-colors duration-state-change ${
                    isSelected
                      ? 'border-[var(--accent-ink)]'
                      : 'border-[var(--rule-hairline)] hover:border-[var(--accent-ink)]'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full tabular-nums ${accent.text}`}
                        style={{ backgroundColor: accent.bg }}
                      >
                        {chapter.period[locale]}
                      </span>
                      <span className="font-mono text-mono-sm text-[var(--ink-muted)]">
                        {chapter.countryCode}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-[var(--ink-primary)]">
                      {chapter.organization}
                    </h3>
                    <p className="font-body text-body-md text-[var(--ink-muted)] text-pretty">
                      {chapter.summary[locale]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 3: Education, Languages & Contact */}
        <section
          aria-label={t.about.educationHeading}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch"
        >
          <div className="md:col-span-7 rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] overflow-hidden flex flex-col justify-between">
            <div className="h-1 w-full bg-[var(--accent-ink)]" aria-hidden="true" />
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-1 border-b border-[var(--rule-hairline)] pb-4">
                <span className="font-mono text-mono-sm text-[var(--accent-ink)]">
                  {t.about.educationEyebrow}
                </span>
                <h2 className="font-headline text-headline-md text-[var(--ink-primary)]">
                  {t.about.educationHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-[var(--accent-signal)]">
                    {PROFILE.education.period}
                  </span>
                  <h3 className="font-title text-title-md text-[var(--ink-primary)]">
                    {PROFILE.education.degreeShort[locale]}
                  </h3>
                  <p className="font-body text-body-md text-[var(--ink-muted)]">
                    {PROFILE.education.institution[locale]}, {PROFILE.education.location[locale]}.
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-[var(--accent-teal)]">
                    {t.about.spokenLanguagesLabel}
                  </span>
                  <h3 className="font-title text-title-md text-[var(--ink-primary)]">
                    {t.about.multilingualTitle}
                  </h3>
                  <p className="font-body text-body-md text-[var(--ink-muted)]">
                    {PROFILE.languages
                      .map((lang) => `${lang.name[locale]} (${lang.level[locale]})`)
                      .join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 rounded-md overflow-hidden border border-tertiary/40 dark:border-[var(--rule-hairline)] bg-tertiary text-on-tertiary dark:bg-[var(--surface-elevated)] dark:text-[var(--ink-primary)] flex flex-col justify-between">
            <div className="riso-spectrum-bar w-full" aria-hidden="true" />
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-mono-sm text-secondary-container dark:text-[var(--accent-teal)]">
                  {t.about.letsTalkEyebrow}
                </span>
                <h2 className="font-headline text-headline-md text-on-tertiary dark:text-[var(--ink-primary)]">
                  {t.about.letsTalkHeading}
                </h2>
                <p className="font-body text-body-md text-on-tertiary/85 dark:text-[var(--ink-muted)] text-pretty">
                  {t.about.letsTalkBody}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-on-tertiary/25 dark:border-[var(--rule-hairline)]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap font-label text-label-lg"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    mail
                  </span>
                  <span>{PROFILE.email}</span>
                </a>
                <CopyEmailButton variant={isDark ? 'subtle-dark' : 'cobalt-ghost'} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
