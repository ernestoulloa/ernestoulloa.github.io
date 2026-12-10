import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getLogs } from '../../lib/logsLoader';
import { useLanguage } from '../../context/LanguageContext';

const STORY_ACCENTS = [
  {
    bar: 'bg-[var(--accent-signal)]',
    text: 'text-[var(--accent-signal)]',
    softBg: 'var(--accent-signal-soft)',
    hoverBorder: 'hover:border-[var(--accent-signal)]',
  },
  {
    bar: 'bg-[var(--accent-teal)]',
    text: 'text-[var(--accent-teal)]',
    softBg: 'var(--accent-teal-soft)',
    hoverBorder: 'hover:border-[var(--accent-teal)]',
  },
  {
    bar: 'bg-[var(--accent-ink)]',
    text: 'text-[var(--accent-ink)]',
    softBg: 'var(--accent-ink-soft)',
    hoverBorder: 'hover:border-[var(--accent-ink)]',
  },
  {
    bar: 'bg-[var(--accent-ochre)]',
    text: 'text-[var(--accent-ochre)]',
    softBg: 'var(--accent-ochre-soft)',
    hoverBorder: 'hover:border-[var(--accent-ochre)]',
  },
];

export function StoriesSection() {
  const { locale, t } = useLanguage();
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>({});
  const logs = getLogs(locale);

  const toggleExpand = (slug: string) => {
    setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const [featuredStory, ...supportingStories] = logs;

  return (
    <section id="stories" aria-label={t.stories.heading} className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--rule-hairline)] pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-[var(--accent-teal)]">
            {t.stories.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]">
            {t.stories.heading}
          </h2>
        </div>
        <p className="font-body text-body-md text-[var(--ink-muted)] max-w-[46ch]">
          {t.stories.hint}
        </p>
      </div>

      {/* Featured Case Study Spread */}
      {featuredStory && (() => {
        const isExpanded = Boolean(expandedSlugs[featuredStory.slug]);
        const accent = STORY_ACCENTS[0];
        return (
          <article
            className={`rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-state-change ${accent.hoverBorder}`}
          >
            <div className="lg:col-span-5 bg-[#FAF6EE] overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--rule-hairline)]">
              <Link to={`/log/${featuredStory.slug}`} className="block h-full">
                <img
                  src={featuredStory.image}
                  alt={featuredStory.imageAlt}
                  className="w-full h-full min-h-[220px] aspect-[16/10] lg:aspect-auto object-cover"
                />
              </Link>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className={`h-1 w-full ${accent.bar}`} aria-hidden="true" />
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full ${accent.text}`}
                        style={{ backgroundColor: accent.softBg }}
                      >
                        {featuredStory.logNumber}
                      </span>
                      <span
                        className="font-label text-label-sm px-2.5 py-0.5 rounded-full text-[var(--accent-teal)]"
                        style={{ backgroundColor: 'var(--accent-teal-soft)' }}
                      >
                        {t.landing.featuredLabel}
                      </span>
                      {featuredStory.isFallbackLocale && (
                        <span className="font-mono text-mono-sm text-[var(--ink-muted)] border border-[var(--rule-hairline)] px-2 py-0.5 rounded-sm">
                          {t.stories.fallbackBadge}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-mono-sm text-[var(--ink-muted)]">
                      {featuredStory.company} / {featuredStory.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-headline-lg-mobile md:text-headline-md text-[var(--ink-primary)] text-balance">
                    <Link
                      to={`/log/${featuredStory.slug}`}
                      className="hover:text-[var(--accent-signal)] transition-colors duration-state-change"
                    >
                      {featuredStory.title}
                    </Link>
                  </h3>

                  <p className="font-body text-body-lg text-[var(--ink-muted)] max-w-[60ch] text-pretty">
                    {featuredStory.excerpt}
                  </p>

                  {isExpanded && (
                    <div className="pt-3 mt-1 border-t border-[var(--rule-hairline)]">
                      <p className="font-body text-body-md text-[var(--ink-muted)] max-w-[62ch]">
                        {featuredStory.quickNoteLead && (
                          <strong className="font-semibold text-[var(--ink-primary)]">
                            {featuredStory.quickNoteLead}{' '}
                          </strong>
                        )}
                        {featuredStory.quickNote}
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--rule-hairline)] flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {featuredStory.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-mono-sm px-2 py-0.5 rounded-sm bg-[var(--surface-subtle)] text-[var(--ink-muted)] border border-[var(--rule-hairline)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => toggleExpand(featuredStory.slug)}
                      aria-expanded={isExpanded}
                      className="min-h-9 inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:underline whitespace-nowrap font-label text-label-sm cursor-pointer"
                    >
                      <span>{isExpanded ? t.actions.closeNote : t.actions.readFieldNote}</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        {isExpanded ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                    <Link
                      to={`/log/${featuredStory.slug}`}
                      className={`min-h-9 inline-flex items-center gap-1 ${accent.text} hover:underline whitespace-nowrap font-label text-label-sm`}
                    >
                      <span>{t.actions.openFullLog}</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })()}

      {/* Supporting Case Studies (3-Column Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {supportingStories.map((story, idx) => {
          const isExpanded = Boolean(expandedSlugs[story.slug]);
          const accent = STORY_ACCENTS[(idx + 1) % STORY_ACCENTS.length];
          return (
            <article
              key={story.slug}
              className={`rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] overflow-hidden flex flex-col justify-between transition-colors duration-state-change ${accent.hoverBorder}`}
            >
              <div>
                <div className={`h-1 w-full ${accent.bar}`} aria-hidden="true" />
                <Link
                  to={`/log/${story.slug}`}
                  className="block overflow-hidden bg-[#FAF6EE] border-b border-[var(--rule-hairline)]"
                >
                  <img
                    src={story.image}
                    alt={story.imageAlt}
                    className="w-full aspect-[16/10] object-cover"
                  />
                </Link>

                <div className="p-5 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-mono-sm px-2 py-0.5 rounded-full ${accent.text}`}
                      style={{ backgroundColor: accent.softBg }}
                    >
                      {story.logNumber}
                    </span>
                    <div className="flex items-center gap-2">
                      {story.isFallbackLocale && (
                        <span className="font-mono text-mono-sm text-[var(--ink-muted)] border border-[var(--rule-hairline)] px-1.5 py-0.5 rounded-sm">
                          {t.stories.fallbackBadge}
                        </span>
                      )}
                      <span className="font-mono text-mono-sm text-[var(--ink-muted)]">
                        {story.company}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-headline-md text-[var(--ink-primary)] text-balance">
                    <Link
                      to={`/log/${story.slug}`}
                      className="hover:text-[var(--accent-ink)] transition-colors duration-state-change"
                    >
                      {story.title}
                    </Link>
                  </h3>

                  <p className="font-body text-body-md text-[var(--ink-muted)] text-pretty">
                    {story.excerpt}
                  </p>

                  {isExpanded && (
                    <div className="pt-2.5 border-t border-[var(--rule-hairline)]">
                      <p className="font-body text-body-md text-[var(--ink-muted)]">
                        {story.quickNoteLead && (
                          <strong className="font-semibold text-[var(--ink-primary)]">
                            {story.quickNoteLead}{' '}
                          </strong>
                        )}
                        {story.quickNote}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[var(--rule-hairline)] flex items-center justify-between gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => toggleExpand(story.slug)}
                  aria-expanded={isExpanded}
                  className="min-h-8 inline-flex items-center gap-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:underline whitespace-nowrap font-label text-label-sm cursor-pointer"
                >
                  <span>{isExpanded ? t.actions.closeNote : t.actions.readNote}</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {isExpanded ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                <Link
                  to={`/log/${story.slug}`}
                  className={`min-h-8 inline-flex items-center gap-1 ${accent.text} hover:underline whitespace-nowrap font-label text-label-sm`}
                >
                  <span>{t.actions.openFullLog}</span>
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
