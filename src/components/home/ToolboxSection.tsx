import { CAPABILITIES, TOOLBOX_PILLARS } from '../../data/cvData';
import { useLanguage } from '../../context/LanguageContext';
import { useLens } from '../../context/LensContext';

const PILLAR_ACCENTS = [
  {
    borderTop: 'border-t-[var(--accent-signal)]',
    text: 'text-[var(--accent-signal)]',
    softBg: 'var(--accent-signal-soft)',
  },
  {
    borderTop: 'border-t-[var(--accent-teal)]',
    text: 'text-[var(--accent-teal)]',
    softBg: 'var(--accent-teal-soft)',
  },
  {
    borderTop: 'border-t-[var(--accent-ink)]',
    text: 'text-[var(--accent-ink)]',
    softBg: 'var(--accent-ink-soft)',
  },
];

const COMPETENCY_STYLES: Record<
  string,
  { icon: string; bar: string; text: string; softBg: string }
> = {
  'engineering-management': {
    icon: 'groups',
    bar: 'bg-[var(--accent-signal)]',
    text: 'text-[var(--accent-signal)]',
    softBg: 'var(--accent-signal-soft)',
  },
  'cloud-apis': {
    icon: 'cloud_sync',
    bar: 'bg-[var(--accent-ink)]',
    text: 'text-[var(--accent-ink)]',
    softBg: 'var(--accent-ink-soft)',
  },
  'operational-excellence': {
    icon: 'auto_awesome',
    bar: 'bg-[var(--accent-teal)]',
    text: 'text-[var(--accent-teal)]',
    softBg: 'var(--accent-teal-soft)',
  },
  'regulated-product': {
    icon: 'verified_user',
    bar: 'bg-[var(--accent-ochre)]',
    text: 'text-[var(--accent-ochre)]',
    softBg: 'var(--accent-ochre-soft)',
  },
  'technical-design': {
    icon: 'code_blocks',
    bar: 'bg-[var(--accent-ink)]',
    text: 'text-[var(--accent-ink)]',
    softBg: 'var(--accent-ink-soft)',
  },
};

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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TOOLBOX_PILLARS.map((pillar, idx) => {
          const accent = PILLAR_ACCENTS[idx % PILLAR_ACCENTS.length];
          return (
            <div
              key={pillar.id}
              className={`rounded-md border border-[var(--rule-hairline)] border-t-4 ${accent.borderTop} bg-[var(--surface-elevated)] p-5 flex flex-col gap-2.5`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-mono-sm px-2 py-0.5 rounded-sm ${accent.text}`}
                  style={{ backgroundColor: accent.softBg }}
                >
                  {pillar.eyebrow[locale]}
                </span>
                <span className={`font-mono text-mono-sm tabular-nums ${accent.text}`}>
                  0{idx + 1}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-[var(--ink-primary)]">
                {pillar.title[locale]}
              </h3>
              <p className="font-body text-body-md text-[var(--ink-muted)] text-pretty">
                {pillar.body[locale]}
              </p>
            </div>
          );
        })}
      </div>

      {/* Core Competencies Matrix (reacts to active Role Lens) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        {CAPABILITIES.map((group, idx) => {
          const isLensHighlighted =
            lens === 'all' || group.lens === 'both' || group.lens === lens;
          const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
          const style = COMPETENCY_STYLES[group.id] || {
            icon: 'layers',
            bar: 'bg-[var(--accent-ink)]',
            text: 'text-[var(--accent-ink)]',
            softBg: 'var(--accent-ink-soft)',
          };

          return (
            <div
              key={group.id}
              className={`${spanClass} rounded-md border overflow-hidden flex flex-col justify-between transition-opacity duration-state-change ${
                isLensHighlighted
                  ? 'border-[var(--rule-hairline)] bg-[var(--surface-elevated)] opacity-100'
                  : 'border-[var(--rule-hairline)] bg-[var(--surface-subtle)] opacity-55'
              }`}
            >
              <div>
                <div className={`h-1 w-full ${style.bar}`} aria-hidden="true" />
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-9 h-9 rounded-md shrink-0 inline-flex items-center justify-center ${style.text}`}
                      style={{ backgroundColor: style.softBg }}
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {style.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-[var(--ink-primary)]">
                        {group.title[locale]}
                      </h3>
                      <p className="font-body text-body-md text-[var(--ink-muted)]">
                        {group.summary[locale]}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--rule-hairline)]">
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
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
