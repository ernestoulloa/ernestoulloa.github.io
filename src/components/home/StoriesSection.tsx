import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getLogs } from '../../lib/logsLoader';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowIcon } from '../Icons';

export function StoriesSection() {
  const { locale, t } = useLanguage();
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>({});
  const logs = getLogs(locale);

  const toggleExpand = (slug: string) => {
    setExpandedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <section
      id="stories"
      aria-label={t.stories.heading}
      className="fm-stories-band fm-section-pad py-20 md:py-28 border-t border-[var(--line)]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <p className="fm-tag">02 / {t.stories.eyebrow}</p>
          <h2 className="mt-4 text-[clamp(34px,4vw,60px)] leading-[1.08] tracking-[-0.055em] font-medium">
            {t.stories.heading}
          </h2>
        </div>
        <p className="max-w-[420px] mb-1.5 fm-story-muted text-[15px] leading-[1.6]">
          {t.stories.hint}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {logs.map((story, idx) => {
          const isExpanded = Boolean(expandedSlugs[story.slug]);
          return (
            <article
              key={story.slug}
              className="fm-story-card min-h-[360px] md:min-h-[410px] p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.08em] uppercase mb-8">
                  <span>
                    {story.logNumber} · {story.company} · {story.readTime}
                  </span>
                  <b className="font-normal opacity-45">0{idx + 1}</b>
                </div>

                <h3
                  className="mb-4 text-[26px] md:text-[29px] leading-[1.2] font-normal text-balance"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  <Link
                    to={`/log/${story.slug}`}
                    className="text-inherit no-underline hover:underline underline-offset-4"
                  >
                    {story.title}
                  </Link>
                </h3>

                <p className="fm-story-muted text-[14px] leading-[1.7] text-pretty">
                  {story.excerpt}
                </p>

                {isExpanded && (
                  <div
                    className="mt-5 pt-4 border-t"
                    style={{ borderColor: 'color-mix(in srgb, currentColor 22%, transparent)' }}
                  >
                    <p className="fm-story-muted text-[13px] leading-[1.7]">
                      {story.quickNoteLead && (
                        <strong className="font-semibold text-current">
                          {story.quickNoteLead}{' '}
                        </strong>
                      )}
                      {story.quickNote}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => toggleExpand(story.slug)}
                  aria-expanded={isExpanded}
                  className="font-mono text-[10px] uppercase tracking-[0.09em] opacity-80 hover:opacity-100 underline underline-offset-4 bg-transparent border-0 text-inherit cursor-pointer"
                >
                  {isExpanded ? t.actions.closeNote : t.actions.readNote}
                </button>

                <Link
                  to={`/log/${story.slug}`}
                  aria-label={`${t.actions.openFullLog}: ${story.title}`}
                  className="inline-flex items-center gap-3 text-inherit no-underline group"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.09em] opacity-85 group-hover:opacity-100">
                    {t.actions.openFullLog}
                  </span>
                  <span className="fm-story-arrow">
                    <ArrowIcon diagonal className="w-[17px] h-[17px]" />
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
