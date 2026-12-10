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
        className={`border-b ${
          isDark
            ? 'bg-inverse-surface text-inverse-on-surface border-outline/40'
            : 'bg-tertiary text-on-tertiary border-outline-variant'
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-4 md:px-8 py-8 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-primary text-on-primary whitespace-nowrap">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  person
                </span>
                <span className="font-mono text-mono-sm">{t.about.eyebrow}</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full whitespace-nowrap ${
                  isDark
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-secondary-container text-on-secondary-container'
                }`}
              >
                <span className="font-label text-label-sm">{t.about.rolePill}</span>
              </span>
            </div>

            <h1
              className={`font-display text-display-lg-mobile md:text-display-lg text-balance ${
                isDark ? 'text-inverse-on-surface' : 'text-on-tertiary'
              }`}
            >
              {t.about.headline}
            </h1>

            <p
              className={`font-body text-body-md md:text-body-lg max-w-prose text-pretty ${
                isDark ? 'text-inverse-on-surface/85' : 'text-on-tertiary/90'
              }`}
            >
              {t.about.intro}
            </p>

            <div
              className={`grid grid-cols-3 gap-4 pt-4 border-t ${
                isDark ? 'border-outline/40' : 'border-on-tertiary/25'
              }`}
            >
              {ABOUT_METRICS.map((metric, idx) => (
                <div key={idx} className="flex flex-col">
                  <span
                    className={`font-headline text-headline-lg-mobile md:text-headline-lg tabular-nums ${
                      isDark ? 'text-inverse-primary' : 'text-secondary-container'
                    }`}
                  >
                    {metric.value}
                  </span>
                  <span
                    className={`font-label text-label-sm ${
                      isDark ? 'text-inverse-on-surface/80' : 'text-on-tertiary/85'
                    }`}
                  >
                    {metric.label[locale]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <figure
              className={`rounded-md overflow-hidden border bg-inverse-surface ${
                isDark ? 'border-outline/60' : 'border-on-tertiary/30'
              }`}
            >
              <img
                src="/images/story_team_craft.jpg"
                alt="Editorial risograph illustration of modular engineering craft and collaborative product leadership"
                className="w-full h-56 md:h-80 object-cover"
              />
              <figcaption className="px-4 py-2.5 bg-inverse-surface flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-inverse-on-surface/80">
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
        className="flex-1 max-w-[1160px] w-full mx-auto px-4 md:px-8 py-10 md:py-12 flex flex-col gap-12"
      >
        {/* Section 1: Narrative + Operating Principles */}
        <section aria-label={t.about.storyHeading} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              className={`flex flex-col gap-1 border-b pb-4 ${
                isDark ? 'border-outline/40' : 'border-outline-variant'
              }`}
            >
              <span
                className={`font-mono text-mono-sm ${
                  isDark ? 'text-inverse-primary' : 'text-tertiary'
                }`}
              >
                {t.about.storyEyebrow}
              </span>
              <h2
                className={`font-headline text-headline-lg-mobile md:text-headline-lg ${
                  isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                }`}
              >
                {t.about.storyHeading}
              </h2>
            </div>

            <p
              className={`font-body text-body-lg text-pretty ${
                isDark ? 'text-inverse-on-surface' : 'text-on-surface'
              }`}
            >
              {ABOUT_NARRATIVE.p1[locale]}
            </p>

            <p
              className={`font-body text-body-lg text-pretty ${
                isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
              }`}
            >
              {ABOUT_NARRATIVE.p2[locale]}
            </p>

            <blockquote
              className={`p-6 rounded-md border flex flex-col gap-1.5 ${
                isDark
                  ? 'bg-inverse-surface-elevated border-outline/60'
                  : 'bg-surface-container-low border-outline-variant'
              }`}
            >
              <p
                className={`font-headline text-headline-md text-pretty ${
                  isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                }`}
              >
                {ABOUT_NARRATIVE.quote[locale]}
              </p>
              <span
                className={`font-mono text-mono-sm ${
                  isDark ? 'text-inverse-primary' : 'text-primary'
                }`}
              >
                ERNESTO ULLOA GÓMEZ · MUNICH
              </span>
            </blockquote>
          </div>

          <aside
            aria-label={t.about.principlesHeading}
            className={`lg:col-span-5 rounded-md border p-6 flex flex-col gap-5 ${
              isDark
                ? 'bg-inverse-surface border-outline/60'
                : 'bg-surface-container-lowest border-outline-variant'
            }`}
          >
            <div
              className={`flex flex-col gap-1 border-b pb-4 ${
                isDark ? 'border-outline/40' : 'border-outline-variant'
              }`}
            >
              <span
                className={`font-mono text-mono-sm ${
                  isDark ? 'text-secondary-container' : 'text-tertiary'
                }`}
              >
                {t.about.principlesEyebrow}
              </span>
              <h3
                className={`font-headline text-headline-md ${
                  isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                }`}
              >
                {t.about.principlesHeading}
              </h3>
            </div>

            {OPERATING_PRINCIPLES.map((principle, idx) => {
              const isLast = idx === OPERATING_PRINCIPLES.length - 1;
              return (
                <div
                  key={idx}
                  className={`flex flex-col gap-1.5 ${
                    isLast
                      ? ''
                      : `border-b pb-4 ${
                          isDark ? 'border-outline/40' : 'border-outline-variant'
                        }`
                  }`}
                >
                  <span
                    className={`font-mono text-mono-sm ${
                      isDark ? 'text-inverse-primary' : 'text-primary'
                    }`}
                  >
                    {principle.badge[locale]}
                  </span>
                  <p
                    className={`font-body text-body-md text-pretty ${
                      isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                    }`}
                  >
                    {principle.body[locale]}
                  </p>
                </div>
              );
            })}
          </aside>
        </section>

        {/* Section 2: Interactive 4-City Route Map + Four Chapters */}
        <section aria-label={t.about.chaptersHeading} className="flex flex-col gap-6">
          <div
            className={`flex items-end justify-between gap-4 border-b pb-4 flex-wrap ${
              isDark ? 'border-outline/40' : 'border-outline-variant'
            }`}
          >
            <div className="flex flex-col gap-1">
              <span
                className={`font-mono text-mono-sm ${
                  isDark ? 'text-inverse-primary' : 'text-tertiary'
                }`}
              >
                {t.about.chaptersEyebrow}
              </span>
              <h2
                className={`font-headline text-headline-lg-mobile md:text-headline-lg ${
                  isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                }`}
              >
                {t.about.chaptersHeading}
              </h2>
            </div>
            <span
              className={`font-body text-body-md ${
                isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
              }`}
            >
              {t.about.chaptersSubtitle}
            </span>
          </div>

          {/* Subtle Interactive 4-City Route SVG */}
          <div
            className={`rounded-md border p-4 md:p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${
              isDark
                ? 'bg-inverse-surface border-outline/60'
                : 'bg-surface-container-lowest border-outline-variant'
            }`}
          >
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
                    stroke={isDark ? 'rgba(143,112,106,0.25)' : '#E3BEB7'}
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
                    stroke={isDark ? 'rgba(143,112,106,0.25)' : '#E3BEB7'}
                    strokeWidth={0.75}
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Stylized geographic mass anchors */}
                <path
                  d="M 95 160 L 210 155 L 225 225 L 145 235 L 95 200 Z"
                  fill={isDark ? '#20232B' : '#FFF0EE'}
                  stroke={isDark ? 'rgba(143,112,106,0.45)' : '#E3BEB7'}
                  strokeWidth={1}
                />
                <path
                  d="M 220 245 L 325 245 L 340 335 L 245 345 L 215 290 Z"
                  fill={isDark ? '#20232B' : '#FFF0EE'}
                  stroke={isDark ? 'rgba(143,112,106,0.45)' : '#E3BEB7'}
                  strokeWidth={1}
                />
                <path
                  d="M 445 75 L 635 75 L 645 190 L 455 195 L 435 130 Z"
                  fill={isDark ? '#20232B' : '#FFF0EE'}
                  stroke={isDark ? 'rgba(143,112,106,0.45)' : '#E3BEB7'}
                  strokeWidth={1}
                />

                {/* Route curve: Havana -> Montevideo -> Berlin -> Munich */}
                <path
                  d="M 185 205 Q 260 245 295 315 Q 375 180 515 120 Q 535 130 545 145"
                  fill="none"
                  stroke={isDark ? '#99EFE5' : '#006192'}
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
                              ? '#FF8A73'
                              : '#B22309'
                            : isDark
                            ? '#181A20'
                            : '#FFFFFF'
                        }
                        stroke={isDark ? '#FF8A73' : '#006192'}
                        strokeWidth={2.5}
                      />
                      <text
                        x={chapter.coords.x + offset.dx}
                        y={chapter.coords.y + offset.dy}
                        fill={isDark ? '#FFF8F6' : '#181A20'}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '13px',
                          fontWeight: isActive ? 700 : 400,
                        }}
                      >
                        {chapter.city}
                      </text>
                      <text
                        x={chapter.coords.x + offset.dx}
                        y={chapter.coords.y + offset.dy + 15}
                        fill={isDark ? '#99EFE5' : '#5B403B'}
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
                          ? isDark
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-tertiary text-on-tertiary border-tertiary'
                          : isDark
                          ? 'bg-inverse-surface-elevated text-inverse-on-surface/80 border-outline/60 hover:text-inverse-on-surface'
                          : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:text-on-surface'
                      }`}
                    >
                      {chapter.city}
                    </button>
                  );
                })}
              </div>

              <div
                className={`rounded border p-4 flex flex-col gap-1.5 ${
                  isDark
                    ? 'bg-inverse-surface-elevated border-outline/50'
                    : 'bg-surface-container-low border-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-mono-sm ${
                      isDark ? 'text-inverse-primary' : 'text-primary'
                    }`}
                  >
                    {activeChapter.countryCode}
                  </span>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      isDark ? 'text-secondary-container' : 'text-tertiary'
                    }`}
                  >
                    {activeChapter.period[locale]}
                  </span>
                </div>
                <h3
                  className={`font-title text-title-lg ${
                    isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                  }`}
                >
                  {activeChapter.organization}
                </h3>
                <p
                  className={`font-label text-label-sm ${
                    isDark ? 'text-secondary-container' : 'text-tertiary'
                  }`}
                >
                  {activeChapter.role[locale]}
                </p>
                <p
                  className={`font-body text-body-md pt-1 ${
                    isDark ? 'text-inverse-on-surface/85' : 'text-on-surface-variant'
                  }`}
                >
                  {activeChapter.summary[locale]}
                </p>
              </div>
              <p
                className={`font-label text-label-sm ${
                  isDark ? 'text-inverse-on-surface/65' : 'text-on-surface-variant'
                }`}
              >
                {t.about.mapHint}
              </p>
            </div>
          </div>

          {/* Four Chapters 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {JOURNEY_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeCityId;
              return (
                <article
                  key={chapter.id}
                  onClick={() => setActiveCityId(chapter.id)}
                  className={`h-full rounded-md border p-6 flex flex-col justify-between gap-2 cursor-pointer transition-colors duration-state-change ${
                    isDark
                      ? `bg-inverse-surface ${
                          isSelected ? 'border-inverse-primary' : 'border-outline/60 hover:border-inverse-primary/60'
                        }`
                      : `bg-surface-container-lowest ${
                          isSelected ? 'border-tertiary' : 'border-outline-variant hover:border-tertiary'
                        }`
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full tabular-nums ${
                          isDark
                            ? 'text-on-secondary bg-secondary'
                            : 'text-on-secondary-container bg-secondary-container'
                        }`}
                      >
                        {chapter.period[locale]}
                      </span>
                      <span
                        className={`font-mono text-mono-sm ${
                          isDark ? 'text-inverse-primary' : 'text-primary'
                        }`}
                      >
                        {chapter.countryCode}
                      </span>
                    </div>
                    <h3
                      className={`font-title text-title-lg ${
                        isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                      }`}
                    >
                      {chapter.organization}
                    </h3>
                    <p
                      className={`font-body text-body-md text-pretty ${
                        isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                      }`}
                    >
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
          <div
            className={`md:col-span-7 rounded-md border p-6 flex flex-col justify-between gap-5 ${
              isDark
                ? 'bg-inverse-surface border-outline/60'
                : 'bg-surface-container-lowest border-outline-variant'
            }`}
          >
            <div
              className={`flex flex-col gap-1 border-b pb-4 ${
                isDark ? 'border-outline/40' : 'border-outline-variant'
              }`}
            >
              <span
                className={`font-mono text-mono-sm ${
                  isDark ? 'text-secondary-container' : 'text-tertiary'
                }`}
              >
                {t.about.educationEyebrow}
              </span>
              <h2
                className={`font-headline text-headline-md ${
                  isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                }`}
              >
                {t.about.educationHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                <span
                  className={`font-mono text-mono-sm ${
                    isDark ? 'text-inverse-primary' : 'text-primary'
                  }`}
                >
                  {PROFILE.education.period}
                </span>
                <h3
                  className={`font-title text-title-md ${
                    isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                  }`}
                >
                  {PROFILE.education.degreeShort[locale]}
                </h3>
                <p
                  className={`font-body text-body-md ${
                    isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                  }`}
                >
                  {PROFILE.education.institution[locale]}, {PROFILE.education.location[locale]}.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <span
                  className={`font-mono text-mono-sm ${
                    isDark ? 'text-inverse-primary' : 'text-primary'
                  }`}
                >
                  {t.about.spokenLanguagesLabel}
                </span>
                <h3
                  className={`font-title text-title-md ${
                    isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                  }`}
                >
                  {t.about.multilingualTitle}
                </h3>
                <p
                  className={`font-body text-body-md ${
                    isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                  }`}
                >
                  {PROFILE.languages
                    .map((lang) => `${lang.name[locale]} (${lang.level[locale]})`)
                    .join(' · ')}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-inverse-surface text-inverse-on-surface rounded-md border border-outline/70 p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-mono-sm text-inverse-primary">
                {t.about.letsTalkEyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-inverse-on-surface">
                {t.about.letsTalkHeading}
              </h2>
              <p className="font-body text-body-md text-inverse-on-surface/80 text-pretty">
                {t.about.letsTalkBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-outline/40">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  mail
                </span>
                <span>{PROFILE.email}</span>
              </a>
              <CopyEmailButton variant="subtle-dark" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
