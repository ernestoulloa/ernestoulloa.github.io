import { Link, useParams } from 'react-router-dom';
import { ArchitectureSchematic } from '../components/ArchitectureSchematic';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { ArrowIcon } from '../components/Icons';
import { MarkdownContent } from '../components/MarkdownContent';
import { PROFILE, SCHEMATICS } from '../data/cvData';
import { getLogBySlug, getLogs } from '../lib/logsLoader';
import { useLanguage } from '../context/LanguageContext';

export function ArticlePage() {
  const { slug = 'agentic-ai' } = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();

  const article = getLogBySlug(slug, locale);
  const allLogs = getLogs(locale);

  if (!article) {
    return (
      <main
        id="main-content"
        className="flex-1 max-w-[1220px] w-full mx-auto fm-section-pad py-24 flex flex-col items-start gap-5"
      >
        <h1 className="text-[clamp(32px,4vw,52px)] font-semibold tracking-[-0.04em] text-[var(--ink)]">
          {t.article.notFoundTitle}
        </h1>
        <p className="text-[17px] leading-[1.7] text-[var(--muted)]">
          {t.article.notFoundBody}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-3 px-5 py-3.5 bg-[var(--accent)] text-white text-[13px] font-bold no-underline"
        >
          <span aria-hidden="true">←</span>
          <span>{t.nav.backToBitacora}</span>
        </Link>
      </main>
    );
  }

  const nextStories = allLogs.filter((entry) => entry.slug !== article.slug).slice(0, 2);
  const schematic = article.schematicId ? SCHEMATICS[article.schematicId] : undefined;
  const articleIdx = Math.max(0, allLogs.findIndex((entry) => entry.slug === article.slug));

  return (
    <main id="main-content" className="flex-1">
      <article className="max-w-[1220px] mx-auto px-6 md:px-[clamp(24px,7vw,90px)] pt-14 md:pt-24 pb-20">
        {/* Editorial Article Hero */}
        <header className="grid grid-cols-1 md:grid-cols-[0.25fr_1fr] gap-5 md:gap-10 pb-14 md:pb-20">
          <div className="font-mono text-[12px] text-[var(--accent)]">
            0{articleIdx + 1}
          </div>
          <div>
            <p className="fm-tag">
              {article.logNumber} · {article.company} · {article.readTime}
              {article.featured ? ` · ${t.stories.featuredSuffix}` : ''}
            </p>
            <p className="mt-5 mb-4 font-mono text-[12px] text-[var(--muted)]">
              {article.period} · {article.location}
              {article.isFallbackLocale ? ` · ${t.stories.fallbackBadge}` : ''}
            </p>
            <h1 className="max-w-[950px] mb-7 text-[clamp(38px,6vw,78px)] leading-[1.0] tracking-[-0.055em] font-semibold text-[var(--ink)] text-balance">
              {article.title}
            </h1>
            <p className="max-w-[760px] m-0 text-[var(--muted)] text-[17px] md:text-[19px] leading-[1.7] text-pretty">
              {article.excerpt}
            </p>
          </div>
        </header>

        {/* Measured Outcomes Strip */}
        <div
          aria-label={t.article.measuredOutcomes}
          className="grid grid-cols-1 sm:grid-cols-3 mb-16 md:mb-24 border-y border-[var(--line)]"
        >
          {article.outcomes.map((outcome, idx) => (
            <div
              key={idx}
              className={`py-6 md:py-8 pr-5 flex items-baseline gap-3.5 ${
                idx > 0
                  ? 'border-t sm:border-t-0 sm:border-l border-[var(--line)] sm:pl-7'
                  : ''
              }`}
            >
              <strong className="text-[30px] md:text-[32px] font-bold tracking-[-0.04em] tabular-nums text-[var(--ink)]">
                {outcome.value}
              </strong>
              <span className="text-[var(--muted)] font-mono text-[10px] uppercase leading-[1.4]">
                {outcome.label}
              </span>
            </div>
          ))}
        </div>

        {/* Two-Column Editorial Body */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.32fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Left Sticky Metadata Rail */}
          <aside className="lg:sticky lg:top-28 pt-3 border-t border-[var(--accent)] flex flex-col gap-5 max-w-[340px]">
            <div>
              <span className="fm-tag block">{t.article.aboutAuthor}</span>
              <h2 className="mt-3 text-[16px] font-semibold text-[var(--ink)]">
                {PROFILE.name}
              </h2>
              <p className="mt-1 font-mono text-[10px] uppercase text-[var(--muted)]">
                {PROFILE.currentRole[locale]}
              </p>
              <p className="mt-3 text-[13px] leading-[1.65] text-[var(--muted)]">
                {t.article.authorBio}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)]">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] block mb-2.5">
                {t.article.taggedPrefix}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full border border-[var(--line)] font-mono text-[10px] text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <CopyEmailButton variant="outline" />
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] hover:text-[var(--accent)] no-underline"
              >
                <span>{t.actions.aboutMeCta}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* Right Main Prose Column */}
          <div className="max-w-[760px] flex flex-col gap-12">
            {/* Editorial Figure */}
            <figure className="border border-[var(--line)] bg-[var(--card)] overflow-hidden">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="w-full h-56 md:h-80 object-cover block"
              />
              <figcaption className="px-5 py-3 border-t border-[var(--line)] flex items-center justify-between gap-3 flex-wrap">
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                  {article.figureCaption}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[var(--accent)]">
                  {article.figureMetric}
                </span>
              </figcaption>
            </figure>

            <MarkdownContent markdown={article.bodyBefore} />

            {/* Guardrails / Pillars 2x2 Grid */}
            {article.guardrails && article.guardrails.length > 0 && (
              <section className="flex flex-col gap-5">
                {article.guardrailsHeading && (
                  <h2 className="text-[26px] md:text-[28px] font-semibold tracking-[-0.035em] text-[var(--ink)]">
                    {article.guardrailsHeading}
                  </h2>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {article.guardrails.map((item, idx) => (
                    <div
                      key={idx}
                      className="border border-[var(--line)] bg-[var(--card)] p-6 flex flex-col gap-2.5"
                    >
                      <span className="fm-tag">{item.badge}</span>
                      <h3 className="text-[17px] font-semibold text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="text-[14px] leading-[1.65] text-[var(--muted)] m-0">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Interactive Architecture Schematic */}
            {schematic && <ArchitectureSchematic schematic={schematic} />}

            {/* Spec / Policy Callout */}
            {article.specBlock && (
              <section className="bg-[#101820] text-[#edf2f5] border border-[var(--line)] p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 flex-wrap border-b border-[#354039] pb-3">
                  <span className="font-mono text-[11px] text-[var(--accent)]">
                    {article.specBlock.filename}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8bc1eb]">
                    {article.specBlock.badge}
                  </span>
                </div>
                <pre className="font-mono text-[12px] text-[#edf2f5]/90 overflow-x-auto leading-relaxed m-0">
                  <code>{article.specBlock.code.trim()}</code>
                </pre>
              </section>
            )}

            <MarkdownContent markdown={article.bodyAfter} />
          </div>
        </div>

        {/* Continue Reading + Back Bar */}
        <section
          aria-label={t.article.continueReading}
          className="mt-20 pt-10 border-t border-[var(--line)] flex flex-col gap-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="fm-tag">{t.article.continueReading}</span>
            <Link
              to="/#stories"
              className="inline-flex items-center gap-4 px-5 py-3.5 bg-[var(--accent)] hover:bg-[var(--color-primary-container)] text-white text-[12px] font-bold transition-colors no-underline"
            >
              <span>{t.nav.backToBitacora}</span>
              <ArrowIcon />
            </Link>
          </div>

          {nextStories.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nextStories.map((next) => (
                <Link
                  key={next.slug}
                  to={`/log/${next.slug}`}
                  className="p-7 border border-[var(--line)] bg-[var(--card)] hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-4 no-underline"
                >
                  <div className="flex flex-col gap-2">
                    <span className="fm-tag">
                      {next.logNumber} · {next.company}
                    </span>
                    <h3
                      className="text-[22px] leading-[1.25] font-normal text-[var(--ink)]"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {next.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    <span>{next.readTime}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </article>
    </main>
  );
}
