import { CAPABILITIES, TOOLBOX_PILLARS } from '../../data/cvData';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';

export function ToolboxSection() {
  const { locale, t } = useLanguage();
  const { lens } = useLens();

  return (
    <section id="toolbox" aria-label={t.nav.toolbox} className="flex flex-col gap-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--rule-hairline)] pb-4">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[var(--ink-primary)]">
          {t.landing.capabilitiesHeading}
        </h2>
        <p className="font-body text-body-md text-[var(--ink-muted)] max-w-[48ch]">
          {t.landing.capabilitiesSubheading}
        </p>
      </div>

      {/* Three Foundation Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {TOOLBOX_PILLARS.map((pillar, idx) => (
          <div
            key={pillar.id}
            className="pt-4 border-t-2 border-[var(--accent-ink)] flex flex-col gap-2"
          >
            <span className="font-mono text-mono-sm text-[var(--accent-signal)] tabular-nums">
              0{idx + 1}
            </span>
            <h3 className="font-title text-title-lg text-[var(--ink-primary)]">
              {pillar.title[locale]}
            </h3>
            <p className="font-body text-body-md text-[var(--ink-muted)] text-pretty">
              {pillar.body[locale]}
            </p>
          </div>
        ))}
      </div>

      {/* Core Capabilities Matrix (reacts to active Role Lens) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        {CAPABILITIES.map((group, idx) => {
          const isLensHighlighted =
            lens === 'all' || group.lens === 'both' || group.lens === lens;
          const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

          return (
            <div
              key={group.id}
              className={`${spanClass} rounded-md border p-5 flex flex-col gap-3 transition-opacity duration-state-change ${
                isLensHighlighted
                  ? 'border-[var(--rule-hairline)] bg-[var(--surface-elevated)] opacity-100'
                  : 'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] opacity-60'
              }`}
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-[var(--ink-primary)]">
                  {group.title[locale]}
                </h3>
                <p className="font-body text-body-md text-[var(--ink-muted)]">
                  {group.summary[locale]}
                </p>
              </div>

              <ul className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--rule-hairline)]">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`font-label text-label-sm px-2.5 py-0.5 rounded-sm border ${
                      skill.tier === 'Core'
                        ? 'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]'
                        : 'border-[var(--rule-hairline)] bg-transparent text-[var(--ink-muted)]'
                    }`}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
