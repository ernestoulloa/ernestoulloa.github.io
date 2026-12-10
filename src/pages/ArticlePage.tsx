import { Link, useParams } from 'react-router-dom';
import { ArchitectureSchematic } from '../components/ArchitectureSchematic';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { MarkdownContent } from '../components/MarkdownContent';
import { PROFILE, SCHEMATICS } from '../data/cvData';
import { getLogBySlug, getLogs } from '../lib/logsLoader';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export function ArticlePage() {
  const { slug = 'agentic-ai' } = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const article = getLogBySlug(slug, locale);
  const allLogs = getLogs(locale);

  if (!article) {
    return (
      <main
        id="main-content"
        className="flex-1 max-w-[1160px] w-full mx-auto px-4 md:px-8 py-16 flex flex-col items-start gap-4"
      >
        <h1
          className={`font-headline text-headline-lg ${
            isDark ? 'text-inverse-on-surface' : 'text-on-surface'
          }`}
        >
          {t.article.notFoundTitle}
        </h1>
        <p
          className={`font-body text-body-lg ${
            isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
          }`}
        >
          {t.article.notFoundBody}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-label text-label-lg"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>{t.nav.backToBitacora}</span>
        </Link>
      </main>
    );
  }

  const nextStories = allLogs.filter((entry) => entry.slug !== article.slug).slice(0, 2);
  const schematic = article.schematicId ? SCHEMATICS[article.schematicId] : undefined;

  return (
    <>
      {/* Article Header Band */}
      <section
        aria-label="Article Header"
        className={`border-b ${
          isDark
            ? 'bg-inverse-surface border-outline/40 text-inverse-on-surface'
            : 'bg-tertiary text-on-tertiary border-outline-variant'
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-mono-sm text-on-primary bg-primary px-2.5 py-0.5 rounded-full whitespace-nowrap">
              {article.logNumber}
              {article.featured ? ` · ${t.stories.featuredSuffix}` : ''}
            </span>
            <span
              className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                isDark
                  ? 'text-on-secondary bg-secondary'
                  : 'text-on-secondary-container bg-secondary-container'
              }`}
            >
              {article.company} · {article.readTime}
            </span>
            <span
              className={`font-mono text-mono-sm whitespace-nowrap ${
                isDark ? 'text-inverse-on-surface/80' : 'text-on-tertiary/85'
              }`}
            >
              {article.period} · {article.location}
            </span>
            {article.isFallbackLocale && (
              <span className="font-mono text-mono-sm px-2 py-0.5 rounded-full border border-current/40">
                {t.stories.fallbackBadge}
              </span>
            )}
          </div>

          <h1
            className={`font-display text-display-lg-mobile md:text-display-lg max-w-4xl text-balance ${
              isDark ? 'text-inverse-on-surface' : 'text-on-tertiary'
            }`}
          >
            {article.title}
          </h1>

          <p
            className={`font-body text-body-md md:text-body-lg max-w-prose text-pretty ${
              isDark ? 'text-inverse-on-surface/85' : 'text-on-tertiary/90'
            }`}
          >
            {article.excerpt}
          </p>

          <div
            className={`flex items-center justify-between gap-4 pt-4 border-t flex-wrap ${
              isDark ? 'border-outline/40' : 'border-on-tertiary/25'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-mono text-mono-sm">
                {PROFILE.initials}
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg">{PROFILE.name}</span>
                <span
                  className={`font-label text-label-sm ${
                    isDark ? 'text-inverse-on-surface/80' : 'text-on-tertiary/80'
                  }`}
                >
                  {PROFILE.currentRole[locale]}
                </span>
              </div>
            </div>
            <span className="font-mono text-mono-sm text-secondary-container uppercase">
              {t.article.taggedPrefix}: {article.tags.join(' · ')}
            </span>
          </div>
        </div>
      </section>

      {/* Main Reader Body */}
      <main
        id="main-content"
        className="flex-1 max-w-[1160px] w-full mx-auto px-4 md:px-8 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-start"
      >
        {/* Left 8 cols: Article Prose & Interactive Schematic */}
        <article className="lg:col-span-8 flex flex-col gap-8">
          <figure
            className={`rounded-md overflow-hidden border ${
              isDark
                ? 'border-outline/60 bg-inverse-surface'
                : 'border-outline-variant bg-surface-container-lowest'
            }`}
          >
            <img
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-56 md:h-80 object-cover"
            />
            <figcaption
              className={`px-4 py-2.5 border-t flex items-center justify-between gap-2 flex-wrap ${
                isDark
                  ? 'bg-inverse-surface border-outline/40'
                  : 'bg-surface-container-low border-outline-variant'
              }`}
            >
              <span
                className={`font-mono text-mono-sm ${
                  isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                }`}
              >
                {article.figureCaption}
              </span>
              <span
                className={`font-mono text-mono-sm tabular-nums ${
                  isDark ? 'text-inverse-primary' : 'text-primary'
                }`}
              >
                {article.figureMetric}
              </span>
            </figcaption>
          </figure>

          <MarkdownContent markdown={article.bodyBefore} />

          {/* Guardrails / Pillars 2x2 Grid */}
          {article.guardrails && article.guardrails.length > 0 && (
            <section className="flex flex-col gap-4">
              {article.guardrailsHeading && (
                <h2
                  className={`font-headline text-headline-lg-mobile md:text-headline-lg ${
                    isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                  }`}
                >
                  {article.guardrailsHeading}
                </h2>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {article.guardrails.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-md border p-6 flex flex-col gap-1.5 ${
                      isDark
                        ? 'bg-inverse-surface border-outline/60'
                        : 'bg-surface-container-lowest border-outline-variant'
                    }`}
                  >
                    <span
                      className={`font-mono text-mono-sm ${
                        isDark ? 'text-inverse-primary' : 'text-primary'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <h3
                      className={`font-title text-title-lg ${
                        isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`font-body text-body-md ${
                        isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Embedded Interactive Architecture Schematic */}
          {schematic && <ArchitectureSchematic schematic={schematic} />}

          {/* Spec / Policy Callout */}
          {article.specBlock && (
            <section className="bg-inverse-surface text-inverse-on-surface rounded-md border border-outline/70 p-6 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-mono text-mono-sm text-inverse-primary">
                  {article.specBlock.filename}
                </span>
                <span className="font-mono text-mono-sm text-secondary-container">
                  {article.specBlock.badge}
                </span>
              </div>
              <pre className="font-mono text-mono-sm text-inverse-on-surface/90 overflow-x-auto leading-relaxed">
                <code>{article.specBlock.code.trim()}</code>
              </pre>
            </section>
          )}

          <MarkdownContent markdown={article.bodyAfter} />

          {/* Continue Reading */}
          {nextStories.length > 0 && (
            <section
              aria-label={t.article.continueReading}
              className={`pt-6 border-t flex flex-col gap-4 ${
                isDark ? 'border-outline/40' : 'border-outline-variant'
              }`}
            >
              <span
                className={`font-mono text-mono-sm ${
                  isDark ? 'text-inverse-primary' : 'text-tertiary'
                }`}
              >
                {t.article.continueReading}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {nextStories.map((next) => (
                  <Link
                    key={next.slug}
                    to={`/log/${next.slug}`}
                    className={`h-full rounded-md border p-6 transition-colors duration-state-change flex flex-col justify-between gap-3 ${
                      isDark
                        ? 'bg-inverse-surface border-outline/60 hover:border-inverse-primary'
                        : 'bg-surface-container-lowest border-outline-variant hover:border-tertiary'
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <span
                        className={`font-mono text-mono-sm ${
                          isDark ? 'text-secondary-container' : 'text-primary'
                        }`}
                      >
                        {next.logNumber} · {next.company}
                      </span>
                      <h3
                        className={`font-title text-title-lg ${
                          isDark ? 'text-inverse-on-surface' : 'text-on-surface'
                        }`}
                      >
                        {next.title}
                      </h3>
                    </div>
                    <span
                      className={`font-label text-label-sm ${
                        isDark ? 'text-inverse-primary' : 'text-tertiary'
                      }`}
                    >
                      {next.readTime} →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Right 4 cols: Impact & Author Metadata Rail */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 flex flex-col gap-6">
          <div
            className={`rounded-md border p-6 flex flex-col gap-4 ${
              isDark
                ? 'bg-inverse-surface border-outline/60'
                : 'bg-surface-container-lowest border-outline-variant'
            }`}
          >
            <span
              className={`font-mono text-mono-sm ${
                isDark ? 'text-secondary-container' : 'text-tertiary'
              }`}
            >
              {t.article.measuredOutcomes}
            </span>
            <div className="flex flex-col gap-3">
              {article.outcomes.map((outcome, idx) => {
                const isLast = idx === article.outcomes.length - 1;
                const valueColor =
                  outcome.accent === 'tertiary'
                    ? isDark
                      ? 'text-secondary-container'
                      : 'text-tertiary'
                    : isDark
                    ? 'text-inverse-primary'
                    : 'text-primary';

                return (
                  <div
                    key={idx}
                    className={`flex items-baseline justify-between gap-3 ${
                      isLast
                        ? ''
                        : `border-b pb-2.5 ${
                            isDark ? 'border-outline/40' : 'border-outline-variant'
                          }`
                    }`}
                  >
                    <span className={`font-headline text-headline-md tabular-nums ${valueColor}`}>
                      {outcome.value}
                    </span>
                    <span
                      className={`font-label text-label-sm text-right ${
                        isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
                      }`}
                    >
                      {outcome.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`rounded-md border p-6 flex flex-col gap-3 ${
              isDark
                ? 'bg-inverse-surface border-outline/60'
                : 'bg-surface-container-low border-outline-variant'
            }`}
          >
            <span
              className={`font-mono text-mono-sm ${
                isDark ? 'text-inverse-primary' : 'text-primary'
              }`}
            >
              {t.article.aboutAuthor}
            </span>
            <h3
              className={`font-title text-title-md ${
                isDark ? 'text-inverse-on-surface' : 'text-on-surface'
              }`}
            >
              {PROFILE.name}
            </h3>
            <p
              className={`font-body text-body-md ${
                isDark ? 'text-inverse-on-surface/80' : 'text-on-surface-variant'
              }`}
            >
              {t.article.authorBio}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <CopyEmailButton variant={isDark ? 'subtle-dark' : 'outline'} />
              <Link
                to="/about"
                className={`inline-flex items-center gap-1 font-label text-label-sm hover:underline ${
                  isDark ? 'text-inverse-primary' : 'text-tertiary'
                }`}
              >
                <span>{t.actions.aboutMeCta}</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </aside>
      </main>
    </>
  );
}
