import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/cvData';
import { useLanguage } from '../../context/LanguageContext';

export function ContactBand() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="contact-band-heading"
      className="rounded-md border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div className="flex flex-col gap-2 max-w-[54ch]">
        <h2
          id="contact-band-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-md text-[var(--ink-primary)] text-balance"
        >
          {t.about.letsTalkHeading}
        </h2>
        <p className="font-body text-body-md text-[var(--ink-muted)]">
          {t.about.letsTalkBody}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <a
          href={`mailto:${PROFILE.email}`}
          className="min-h-10 inline-flex items-center justify-center gap-2 px-5 py-2 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change font-label text-label-lg"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            mail
          </span>
          <span>{t.actions.sayHello}</span>
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-10 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded border border-[var(--rule-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)] transition-colors duration-state-change font-label text-label-lg"
        >
          <span>{t.actions.linkedin}</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            open_in_new
          </span>
        </a>

        <Link
          to="/about"
          className="min-h-10 inline-flex items-center gap-1 px-3 py-2 font-label text-label-lg text-[var(--accent-ink)] hover:underline underline-offset-4"
        >
          <span>{t.actions.aboutMeCta}</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </div>
    </section>
  );
}
