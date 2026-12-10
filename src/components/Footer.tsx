import { Link } from 'react-router-dom';
import { PROFILE } from '../data/cvData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CopyEmailButton } from './CopyEmailButton';

export function Footer() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <footer className="mt-auto no-print border-t border-[var(--rule-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)]">
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-6 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-body-md text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-teal)]" aria-hidden="true" />
            <span>
              {PROFILE.name} —{' '}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[var(--accent-ink)] underline underline-offset-4 hover:text-[var(--accent-signal)]"
              >
                {PROFILE.email}
              </a>
            </span>
          </span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-[var(--accent-ink)]"
          >
            {t.actions.linkedin}
          </a>
          <Link
            to="/about"
            className="text-[var(--ink-primary)] underline underline-offset-4 hover:text-[var(--accent-ink)]"
          >
            {t.nav.aboutMe}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <CopyEmailButton variant={isDark ? 'subtle-dark' : 'outline'} />
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-8 inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--rule-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)] font-label text-label-sm transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] text-[var(--accent-teal)]" aria-hidden="true">
              print
            </span>
            <span>{t.actions.exportPdf}</span>
          </button>
          <span className="font-mono text-mono-sm text-[var(--accent-signal)]">
            {t.footer.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
