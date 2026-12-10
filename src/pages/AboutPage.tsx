import { useState } from 'react';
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
  havana: { dx: -84, dy: -24 },
  montevideo: { dx: 16, dy: 4 },
  berlin: { dx: 16, dy: -14 },
  munich: { dx: 16, dy: 22 },
};

export function AboutPage() {
  const { locale, t } = useLanguage();
  const { theme } = useTheme();
  const [activeCityId, setActiveCityId] = useState<string>('munich');

  const isDark = theme === 'dark';
  const activeChapter =
    JOURNEY_CHAPTERS.find((c) => c.id === activeCityId) || JOURNEY_CHAPTERS[0];

  return (
    <main id="main-content" className="flex-1">
      {/* About Hero */}
      <section
        id="about"
        aria-label={t.nav.aboutMe}
        className="fm-section-pad py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 items-center"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="fm-tag">{t.about.eyebrow}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] border border-[var(--line)] px-2.5 py-0.5 rounded-full">
              {t.about.rolePill}
            </span>
          </div>

          <h1 className="text-[clamp(40px,5.2vw,74px)] leading-[1.0] tracking-[-0.055em] font-semibold text-[var(--ink)] text-balance">
            {t.about.headline}
          </h1>

          <p className="max-w-[660px] text-[var(--muted)] text-[17px] md:text-[19px] leading-[1.7] text-pretty">
            {t.about.intro}
          </p>

          <div className="grid grid-cols-3 border-t border-[var(--line)] pt-6 mt-2">
            {ABOUT_METRICS.map((metric, idx) => (
              <div
                key={idx}
                className={`flex flex-col gap-1 ${
                  idx > 0 ? 'border-l border-[var(--line)] pl-5 sm:pl-8' : 'pr-4'
                }`}
              >
                <strong className="text-[32px] font-bold tracking-[-0.05em] tabular-nums text-[var(--ink)]">
                  {metric.value}
                </strong>
                <span className="font-mono text-[10px] uppercase leading-[1.4] text-[var(--muted)]">
                  {metric.label[locale]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <figure className="border border-[var(--line)] bg-[var(--card)] overflow-hidden">
          <img
            src="/images/story_team_craft.jpg"
            alt="Editorial illustration of modular engineering craft and collaborative product leadership"
            className="w-full h-60 md:h-80 object-cover block"
          />
          <figcaption className="px-5 py-3 border-t border-[var(--line)] font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent)]">
            {t.about.routeCaption}
          </figcaption>
        </figure>
      </section>

      {/* Section 01: Narrative & Operating Principles */}
      <section
        aria-label={t.about.storyHeading}
        className="fm-section-pad py-20 md:py-28 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-[0.35fr_1fr] gap-10 lg:gap-16"
      >
        <div>
          <p className="fm-tag">01 / {t.about.storyEyebrow}</p>
        </div>

        <div className="flex flex-col gap-10">
          <div>
            <h2 className="text-[clamp(32px,3.8vw,54px)] leading-[1.08] tracking-[-0.05em] font-medium text-[var(--ink)] mb-6">
              {t.about.storyHeading}
            </h2>
            <p className="max-w-[760px] text-[17px] leading-[1.8] text-[var(--ink)] text-pretty mb-5">
              {ABOUT_NARRATIVE.p1[locale]}
            </p>
            <p className="max-w-[760px] text-[16px] leading-[1.8] text-[var(--muted)] text-pretty">
              {ABOUT_NARRATIVE.p2[locale]}
            </p>
          </div>

          <blockquote
            className="max-w-[760px] pl-7 border-l-2 border-[var(--accent)] text-[var(--accent)] text-[clamp(22px,2.4vw,34px)] leading-[1.4] m-0"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {ABOUT_NARRATIVE.quote[locale]}
          </blockquote>

          <div className="border-t border-[var(--line)] pt-8">
            <span className="fm-tag block mb-6">{t.about.principlesHeading}</span>
            <div className="border-t border-[var(--line)]">
              {OPERATING_PRINCIPLES.map((principle, idx) => (
                <article
                  key={idx}
                  className="grid grid-cols-[44px_1fr] sm:grid-cols-[60px_1fr] gap-4 py-6 border-b border-[var(--line)]"
                >
                  <span className="font-mono text-[11px] text-[var(--accent)] pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[var(--ink)] mb-1.5">
                      {principle.badge[locale]}
                    </h3>
                    <p className="m-0 max-w-[640px] text-[14px] leading-[1.65] text-[var(--muted)]">
                      {principle.body[locale]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Interactive 4-City Route Map + Four Chapters */}
      <section
        aria-label={t.about.chaptersHeading}
        className="fm-section-pad py-20 md:py-28 border-t border-[var(--line)] bg-[var(--card)] flex flex-col gap-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="fm-tag">02 / {t.about.chaptersEyebrow}</p>
            <h2 className="mt-3 text-[clamp(32px,3.8vw,54px)] leading-[1.08] tracking-[-0.05em] font-medium text-[var(--ink)]">
              {t.about.chaptersHeading}
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-[1.6] text-[var(--muted)] m-0">
            {t.about.chaptersSubtitle}
          </p>
        </div>

        {/* Interactive 4-City Route SVG */}
        <div className="border border-[var(--line)] bg-[var(--paper)] p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                  stroke={isDark ? 'rgba(155,168,176,0.18)' : '#d4d8da'}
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
                  stroke={isDark ? 'rgba(155,168,176,0.18)' : '#d4d8da'}
                  strokeWidth={0.75}
                  strokeDasharray="3 5"
                />
              ))}

              {/* Stylized geographic mass anchors */}
              <path
                d="M 95 160 L 210 155 L 225 225 L 145 235 L 95 200 Z"
                fill={isDark ? '#17232d' : '#ece9e2'}
                stroke={isDark ? '#33434f' : '#c6ccd0'}
                strokeWidth={1}
              />
              <path
                d="M 220 245 L 325 245 L 340 335 L 245 345 L 215 290 Z"
                fill={isDark ? '#17232d' : '#ece9e2'}
                stroke={isDark ? '#33434f' : '#c6ccd0'}
                strokeWidth={1}
              />
              <path
                d="M 445 75 L 635 75 L 645 190 L 455 195 L 435 130 Z"
                fill={isDark ? '#17232d' : '#ece9e2'}
                stroke={isDark ? '#33434f' : '#c6ccd0'}
                strokeWidth={1}
              />

              {/* Route curve: Havana -> Montevideo -> Berlin -> Munich */}
              <path
                d="M 185 205 Q 260 245 295 315 Q 375 180 515 120 Q 535 130 545 145"
                fill="none"
                stroke={isDark ? '#8bc1eb' : '#075a9c'}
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
                            ? '#ee7652'
                            : '#d9633f'
                          : isDark
                          ? '#101820'
                          : '#faf9f5'
                      }
                      stroke={isDark ? '#8bc1eb' : '#075a9c'}
                      strokeWidth={2.5}
                    />
                    <text
                      x={chapter.coords.x + offset.dx}
                      y={chapter.coords.y + offset.dy}
                      fill={isDark ? '#edf2f5' : '#172632'}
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
                      fill={isDark ? '#9ba8b0' : '#68747d'}
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}
                    >
                      {chapter.period[locale]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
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
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                        : 'bg-transparent text-[var(--muted)] border-[var(--line)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {chapter.city}
                  </button>
                );
              })}
            </div>

            <div className="border border-[var(--line)] bg-[var(--card)] p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="fm-tag">{activeChapter.countryCode}</span>
                <span className="font-mono text-[10px] tabular-nums text-[var(--muted)]">
                  {activeChapter.period[locale]}
                </span>
              </div>
              <h3 className="text-[18px] font-semibold text-[var(--ink)]">
                {activeChapter.organization}
              </h3>
              <p className="text-[13px] font-semibold text-[var(--accent)] m-0">
                {activeChapter.role[locale]}
              </p>
              <p className="text-[14px] leading-[1.65] text-[var(--muted)] pt-1 m-0">
                {activeChapter.summary[locale]}
              </p>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)] m-0">
              {t.about.mapHint}
            </p>
          </div>
        </div>

        {/* Four Chapters 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {JOURNEY_CHAPTERS.map((chapter) => {
            const isSelected = chapter.id === activeCityId;
            return (
              <article
                key={chapter.id}
                onClick={() => setActiveCityId(chapter.id)}
                className={`p-6 border bg-[var(--paper)] flex flex-col gap-2.5 cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-[var(--accent)]'
                    : 'border-[var(--line)] hover:border-[var(--ink)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="fm-tag">{chapter.period[locale]}</span>
                  <span className="font-mono text-[10px] text-[var(--muted)]">
                    {chapter.countryCode}
                  </span>
                </div>
                <h3 className="text-[18px] font-semibold text-[var(--ink)]">
                  {chapter.organization}
                </h3>
                <p className="text-[14px] leading-[1.65] text-[var(--muted)] m-0">
                  {chapter.summary[locale]}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 03: Education & Languages */}
      <section
        aria-label={t.about.educationHeading}
        className="fm-section-pad py-20 md:py-24 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-[0.35fr_1fr] gap-10 lg:gap-16"
      >
        <div>
          <p className="fm-tag">03 / {t.about.educationEyebrow}</p>
        </div>

        <div>
          <h2 className="text-[clamp(30px,3.5vw,48px)] leading-[1.1] tracking-[-0.045em] font-medium text-[var(--ink)] mb-10">
            {t.about.educationHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[var(--line)] pt-8">
            <div className="flex flex-col gap-2">
              <span className="fm-tag">{PROFILE.education.period}</span>
              <h3 className="text-[17px] font-semibold text-[var(--ink)]">
                {PROFILE.education.degreeShort[locale]}
              </h3>
              <p className="text-[14px] leading-[1.65] text-[var(--muted)] m-0">
                {PROFILE.education.institution[locale]}, {PROFILE.education.location[locale]}.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="fm-tag">{t.about.spokenLanguagesLabel}</span>
              <h3 className="text-[17px] font-semibold text-[var(--ink)]">
                {t.about.multilingualTitle}
              </h3>
              <p className="text-[14px] leading-[1.65] text-[var(--muted)] m-0">
                {PROFILE.languages
                  .map((lang) => `${lang.name[locale]} (${lang.level[locale]})`)
                  .join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
