import { Link, useParams } from 'react-router-dom';
import { ArchitectureSchematic } from '../components/ArchitectureSchematic';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { MarkdownContent } from '../components/MarkdownContent';
import { PROFILE, SCHEMATICS } from '../data/cvData';
import { getLogBySlug, getLogs } from '../lib/logsLoader';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const GUARDRAIL_ACCENTS = [
  { border: 'border-t-[var(--accent-signal)]', text: 'text-[var(--accent-signal)]', bg: 'var(--accent-signal-soft)' },
  { border: 'border-t-[var(--accent-teal)]', text: 'text-[var(--accent-teal)]', bg: 'var(--accent-teal-soft)' },
  { border: 'border-t-[var(--accent-ink)]', text: 'text-[var(--accent-ink)]', bg: 'var(--accent-ink-soft)' },
  { border: 'border-t-[var(--accent-ochre)]', text: 'text-[var(--accent-ochre)]', bg: 'var(--accent-ochre-soft)' },
];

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
        className="flex-1 max-w-[1180px] w-full mx-auto px-4 md:px-8 py-16 flex flex-col items-start gap-4"
      >
        <h1 className="font-headline text-headline-lg text-[var(--ink-primary)]">
          {t.article.notFoundTitle}
        </h1>
        <p className="font-body text-body-lg text-[var(--ink-muted)]">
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
        className="border-b border-[var(--rule-hairline)] bg-[var(--surface-page)] hero-atmosphere"
      >
        <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono text-mono-sm text-[var(--accent-signal)] px-2.5 py-0.5 rounded-full whitespace-nowrap"
              style={{ backgroundColor: 'var(--accent-signal-soft)' }}
            >
              {article.logNumber}
              {article.featured ? ` · ${t.stories.featuredSuffix}` : ''}
            </span>
            <span
              className="font-mono text-mono-sm text-[var(--accent-teal)] px-2.5 py-0.5 rounded-full whitespace-nowrap"
              style={{ backgroundColor: 'var(--accent-teal-soft)' }}
            >
              {article.company} · {article.readTime}
            </span>
            <span className="font-mono text-mono-sm text-[var(--ink-muted)] whitespace-nowrap">
              {article.period} · {article.location}
            </span>
            {article.isFallbackLocale && (
              <span className="font-mono text-mono-sm px-2 py-0.5 rounded-full border border-[var(--rule-hairline)] text-[var(--ink-muted)]">
                {t.stories.fallbackBadge}
              </span>
            )}
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-[var(--ink-primary)] max-w-4xl text-balance">
            {article.title}
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-[var(--ink-muted)] max-w-prose text-pretty">
            {article.excerpt}
          </p>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--rule-hairline)] flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-mono text-mono-sm">
                {PROFILE.initials}
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-[var(--ink-primary)]">
                  {PROFILE.name}
                </span>
                <span className="font-label text-label-sm text-[var(--ink-muted)]">
                  {PROFILE.currentRole[locale]}
                </span>
              </div>
            </div>
            <span className="font-mono text-mono-sm text-[var(--accent-ink)] uppercase">
              {t.article.taggedPrefix}: {article.tags.join(' · ')}
            </span>
          </div>
        </div>
      </section>

      {/* Main Reader Body */}
      <main
        id="main-content"
        className="flex-1 max-w-[1180px] w-full mx-auto px-4 md:px-8 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-start"
      >
        {/* Left 8 cols: Article Prose & Interactive Schematic */}
        <article className="lg:col-span-8 flex flex-col gap-8">
          <figure className="rounded-md overflow-hidden border border-[var(--rule-hairline)] bg-[var(--surface-elevated)]">
            <div className="riso-spectrum-bar w-full" aria-hidden="true" />
            <div className="bg-[#FAF6EE]">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="w-full h-56 md:h-80 object-cover"
              />
            </div>
            <figcaption className="px-4 py-2.5 border-t border-[var(--rule-hairline)] bg-[var(--surface-subtle)] flex items-center justify-between gap-2 flex-wrap">
              <span className="font-mono text-mono-sm text-[var(--ink-muted)]">
                {article.figureCaption}
              </span>
              <span className="font-mono text-mono-sm tabular-nums text-[var(--accent-signal)]">
                {article.figureMetric}
              </span>
            </figcaption>
          </figure>

          <MarkdownContent markdown={article.bodyBefore} />

          {/* Guardrails / Pillars 2x2 Grid */}
          {article.guardrails && article.guardrails.length > 0 && (
            <section className="flex flex-col gap-4">
              {article.guardrailsHeading && (
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]">
                  {article.guardrailsHeading}
                </h2>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {article.guardrails.map((item, idx) => {
                  const accent = GUARDRAIL_ACCENTS[idx % GUARDRAIL_ACCENTS.length];
                  return (
                    <div
                      key={idx}
                      className={`rounded-md border border-[var(--rule-hairline)] border-t-4 ${accent.border} bg-[var(--surface-elevated)] p-6 flex flex-col gap-2`}
                    >
                      <span
                        className={`self-start font-mono text-mono-sm px-2 py-0.5 rounded-sm ${accent.text}`}
                        style={{ backgroundColor: accent.bg }}
                      >
                        {item.badge}
                      </span>
                      <h3 className="font-title text-title-lg text-[var(--ink-primary)]">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-[var(--ink-muted)]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Embedded Interactive Architecture Schematic */}
          {schematic && <ArchitectureSchematic schematic={schematic} />}

          {/* Spec / Policy Callout */}
          {article.specBlock && (
            <section className="bg-inverse-surface text-inverse-on-surface rounded-md border border-[var(--rule-hairline)] overflow-hidden">
              <div className="riso-spectrum-bar w-full" aria-hidden="true" />
              <div className="p-6 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-mono text-mono-sm text-inverse-primary">
                    {article.specBlock.filename}
                  </span>
                  <span className="font-mono text-mono-sm text-[#5CD6C8]">
                    {article.specBlock.badge}
                  </span>
                </div>
                <pre className="font-mono text-mono-sm text-inverse-on-surface/90 overflow-x-auto leading-relaxed">
                  <code>{article.specBlock.code.trim()}</code>
                </pre>
              </div>
            </section>
          )}

          <MarkdownContent markdown={article.bodyAfter} />

          {/* Continue Reading */}
          {nextStories.length > 0 && (
            <section
              aria-label={t.article.continueReading}
              className="pt-6 border-t border-[var(--rule-hairline)] flex flex-col gap-4"
            >
              <span className="font-mono text-mono-sm text-[var(--accent-ink)]">
                {t.article.continueReading}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {nextStories.map((next) => (
                  <Link
                    key={next.slug}
                    to={`/log/${next.slug}`}
                    className="h-full rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] hover:border-[var(--accent-ink)] p-6 transition-colors duration-state-change flex flex-col justify-between gap-3"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-[var(--accent-signal)]">
                        {next.logNumber} · {next.company}
                      </span>
                      <h3 className="font-title text-title-lg text-[var(--ink-primary)]">
                        {next.title}
                      </h3>
                    </div>
                    <span className="font-label text-label-sm text-[var(--accent-ink)]">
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
          <div className="rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] overflow-hidden">
            <div className="h-1 w-full bg-[var(--accent-signal)]" aria-hidden="true" />
            <div className="p-6 flex flex-col gap-4">
              <span className="font-mono text-mono-sm text-[var(--accent-ink)]">
                {t.article.measuredOutcomes}
              </span>
              <div className="flex flex-col gap-3">
                {article.outcomes.map((outcome, idx) => {
                  const isLast = idx === article.outcomes.length - 1;
                  const valueColor =
                    outcome.accent === 'tertiary'
                      ? 'text-[var(--accent-teal)]'
                      : 'text-[var(--accent-signal)]';

                  return (
                    <div
                      key={idx}
                      className={`flex items-baseline justify-between gap-3 ${
                        isLast ? '' : 'border-b border-[var(--rule-hairline)] pb-2.5'
                      }`}
                    >
                      <span className={`font-headline text-headline-md tabular-nums ${valueColor}`}>
                        {outcome.value}
                      </span>
                      <span className="font-label text-label-sm text-right text-[var(--ink-muted)]">
                        {outcome.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-subtle)] p-6 flex flex-col gap-3">
            <span className="font-mono text-mono-sm text-[var(--accent-teal)]">
              {t.article.aboutAuthor}
            </span>
            <h3 className="font-title text-title-md text-[var(--ink-primary)]">
              {PROFILE.name}
            </h3>
            <p className="font-body text-body-md text-[var(--ink-muted)]">
              {t.article.authorBio}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <CopyEmailButton variant={isDark ? 'subtle-dark' : 'outline'} />
              <Link
                to="/about"
                className="inline-flex items-center gap-1 font-label text-label-sm text-[var(--accent-ink)] hover:underline"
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
