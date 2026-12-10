import { ABOUT_NARRATIVE, CAPABILITIES, TOOLBOX_PILLARS } from '../../data/cvData';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';

export function ToolboxSection() {
  const { locale, t } = useLanguage();
  const { lens } = useLens();

  return (
    <section
      id="toolbox"
      aria-label={t.nav.toolbox}
      className="fm-section-pad py-20 md:py-28 border-t border-[var(--line)] bg-[var(--card)] grid grid-cols-1 lg:grid-cols-[0.35fr_1fr] gap-10 lg:gap-16"
    >
      <div>
        <p className="fm-tag">04 / {t.nav.toolbox}</p>
      </div>

      <div>
        <h2 className="mb-4 text-[clamp(34px,4vw,60px)] leading-[1.08] tracking-[-0.055em] font-medium text-[var(--ink)]">
          {t.landing.capabilitiesHeading}
        </h2>
        <p className="max-w-[580px] mb-14 text-[var(--muted)] text-[16px] leading-[1.65]">
          {t.landing.capabilitiesSubheading}
        </p>

        {/* Capability Rows with Rounded Mono Pills (reacts to Role Lens) */}
        <div className="border-t border-[var(--line)]">
          {CAPABILITIES.map((group, idx) => {
            const isLensHighlighted =
              lens === 'all' || group.lens === 'both' || group.lens === lens;
            return (
              <article
                key={group.id}
                className={`grid grid-cols-1 md:grid-cols-[0.65fr_1fr] gap-6 md:gap-8 py-8 border-b border-[var(--line)] transition-opacity duration-200 ${
                  isLensHighlighted ? 'opacity-100' : 'opacity-45'
                }`}
              >
                <div className="flex items-baseline gap-6">
                  <span className="text-[var(--accent)] font-mono text-[10px] font-medium shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-semibold text-[var(--ink)] mb-1.5">
                      {group.title[locale]}
                    </h3>
                    <p className="m-0 text-[13px] leading-[1.6] text-[var(--muted)]">
                      {group.summary[locale]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap content-start gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-3.5 py-2 rounded-full border font-mono text-[10px] ${
                        skill.tier === 'Core'
                          ? 'border-[var(--line)] text-[var(--ink)] bg-[var(--paper)]'
                          : 'border-[var(--line)] text-[var(--muted)]'
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Foundation Pillars Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-10 border-b border-[var(--line)]">
          {TOOLBOX_PILLARS.map((pillar) => (
            <div key={pillar.id} className="flex flex-col gap-2">
              <span className="fm-tag">{pillar.eyebrow[locale]}</span>
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">
                {pillar.title[locale]}
              </h3>
              <p className="m-0 text-[13px] leading-[1.65] text-[var(--muted)]">
                {pillar.body[locale]}
              </p>
            </div>
          ))}
        </div>

        {/* Editorial Serif Blockquote */}
        <blockquote
          className="max-w-[760px] mt-16 mb-0 text-[var(--accent)] text-[clamp(24px,2.4vw,36px)] leading-[1.45] font-normal"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {ABOUT_NARRATIVE.quote[locale]}
        </blockquote>
      </div>
    </section>
  );
}
