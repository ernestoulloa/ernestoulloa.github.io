import { CAPABILITIES, EXPERIENCE, LENSES, PROFILE } from '../data/cvData';
import { useLanguage } from '../context/LanguageContext';
import { useLens } from '../context/LensContext';

export function PrintResume() {
  const { locale, t } = useLanguage();
  const { lens } = useLens();
  const activeLens = LENSES[lens];

  return (
    <aside id="print-resume" aria-label="Printable CV">
      {/* Header */}
      <header className="pb-3 mb-4 border-b-2 border-[#14191F] flex justify-between items-start gap-6">
        <div>
          <h1 className="font-display text-[22pt] leading-tight text-[#14191F] font-bold">
            {PROFILE.name}
          </h1>
          <p className="text-[10.5pt] font-semibold text-[#164A7A] mt-1">
            {activeLens.headline[locale]} — {activeLens.subtitle[locale]}
          </p>
          <p className="font-mono text-[8pt] text-[#46505C] mt-0.5">
            {t.print.lensPrefix}: {activeLens.label[locale]}
          </p>
        </div>
        <div className="text-right text-[8.5pt] text-[#14191F] leading-snug shrink-0">
          <div>{PROFILE.location[locale]}</div>
          <div>{PROFILE.email}</div>
          <div>{PROFILE.linkedinLabel}</div>
        </div>
      </header>

      <p className="text-[9.2pt] text-[#14191F] mb-4">{activeLens.summary[locale]}</p>

      {/* Experience */}
      <section className="mb-4">
        <h2 className="font-display text-[13pt] font-bold border-b border-[#DDD5C7] pb-1 mb-2 text-[#14191F]">
          {t.print.experienceHeading}
        </h2>
        <div className="flex flex-col gap-3">
          {EXPERIENCE.map((role) => {
            const sortedBullets = [...role.bullets].sort((a, b) => {
              if (lens === 'all') return 0;
              const aMatch = a.tags.includes(lens) ? 0 : 1;
              const bMatch = b.tags.includes(lens) ? 0 : 1;
              return aMatch - bMatch;
            });

            const visibleBullets =
              lens === 'all'
                ? sortedBullets
                : sortedBullets.filter((b) => b.tags.includes(lens) || sortedBullets.length === 1);

            return (
              <div key={role.id} className="print-avoid-break">
                <div className="flex justify-between items-baseline gap-4">
                  <div className="font-semibold text-[10pt] text-[#14191F]">
                    {role.role[locale]} — <span className="text-[#164A7A]">{role.company}</span>
                  </div>
                  <div className="font-mono text-[8.5pt] text-[#46505C] tabular-nums shrink-0">
                    {role.period[locale]} · {role.location[locale]}
                  </div>
                </div>
                {visibleBullets.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 flex flex-col gap-0.5 text-[8.8pt] text-[#14191F]">
                    {visibleBullets.map((b, idx) => (
                      <li key={idx}>
                        {b.text[locale]}
                        {b.metric ? (
                          <span className="font-mono text-[8pt] text-[#C93B1E] ml-1.5">
                            [{b.metric[locale]}]
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Capabilities */}
      <section className="mb-4">
        <h2 className="font-display text-[13pt] font-bold border-b border-[#DDD5C7] pb-1 mb-2 text-[#14191F]">
          {t.print.capabilitiesHeading}
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {CAPABILITIES.map((group) => (
            <div key={group.id} className="print-avoid-break border border-[#DDD5C7] rounded p-2">
              <div className="font-semibold text-[9pt] text-[#14191F]">{group.title[locale]}</div>
              <div className="text-[8pt] text-[#46505C] mt-0.5">
                {group.skills
                  .map((s) => (s.tier !== 'Core' ? `${s.name} (${s.tier})` : s.name))
                  .join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education, Languages, References */}
      <section className="grid grid-cols-3 gap-3 pt-2 border-t border-[#DDD5C7] print-avoid-break">
        <div>
          <h3 className="font-mono text-[8pt] uppercase text-[#164A7A] font-semibold">
            {t.print.educationHeading}
          </h3>
          <div className="text-[8.8pt] font-semibold mt-0.5">{PROFILE.education.degree[locale]}</div>
          <div className="text-[8.2pt] text-[#46505C]">
            {PROFILE.education.institution[locale]} ({PROFILE.education.period})
          </div>
          {PROFILE.education.degreeNote[locale] && (
            <div className="text-[7.8pt] text-[#46505C]">{PROFILE.education.degreeNote[locale]}</div>
          )}
        </div>
        <div>
          <h3 className="font-mono text-[8pt] uppercase text-[#164A7A] font-semibold">
            {t.print.languagesHeading}
          </h3>
          <ul className="text-[8.5pt] mt-0.5">
            {PROFILE.languages.map((lang, idx) => (
              <li key={idx}>
                <strong>{lang.name[locale]}:</strong> {lang.level[locale]}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[8pt] uppercase text-[#164A7A] font-semibold">
            {t.print.referencesHeading}
          </h3>
          <p className="text-[8.5pt] mt-0.5">{PROFILE.references[locale]}</p>
        </div>
      </section>
    </aside>
  );
}
