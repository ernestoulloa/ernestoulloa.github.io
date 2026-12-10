import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PROFILE } from '../data/cvData';
import type { Locale } from '../data/types';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CopyEmailButton } from './CopyEmailButton';

const LOCALES: Locale[] = ['en', 'es', 'de'];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = theme === 'dark';
  const isArticle = location.pathname.startsWith('/log/');
  const isAbout = location.pathname === '/about';
  const isHome = location.pathname === '/';

  const handlePrint = () => {
    window.print();
  };

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinkClass = (active: boolean) =>
    `min-h-9 inline-flex items-center font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
      active
        ? 'text-[var(--accent-ink)] underline decoration-[var(--accent-signal)] decoration-2 underline-offset-8'
        : 'text-[var(--ink-muted)] hover:text-[var(--accent-ink)]'
    }`;

  const outlineBtnClass =
    'min-h-9 border border-[var(--rule-hairline)] bg-[var(--surface-elevated)]/70 text-[var(--ink-primary)] hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]';

  return (
    <header
      className="no-print sticky top-0 z-40 border-b border-[var(--rule-hairline)] backdrop-blur-md"
      style={{ backgroundColor: 'var(--surface-frosted)' }}
    >
      <div className="riso-spectrum-bar w-full" aria-hidden="true" />
      <div className="max-w-[1180px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        {/* Left: Typographic Brand or Contextual Article Back Link */}
        {isArticle ? (
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/#stories"
              className="min-h-9 inline-flex items-center gap-1.5 font-label text-label-lg text-[var(--accent-ink)] hover:underline whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>{t.nav.backToBitacora}</span>
            </Link>
            <span className="text-[var(--rule-hairline)] hidden sm:inline" aria-hidden="true">
              /
            </span>
            <Link
              to="/"
              className="font-display text-title-lg tracking-tight text-[var(--ink-primary)] whitespace-nowrap hidden sm:inline-flex items-center gap-1.5"
            >
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-signal)]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-teal)]" />
              </span>
              <span>Ernesto.Log</span>
            </Link>
          </div>
        ) : (
          <div className="flex items-baseline gap-3 min-w-0">
            <Link
              to="/"
              className="font-display text-xl font-semibold tracking-tight text-[var(--ink-primary)] whitespace-nowrap inline-flex items-center gap-2"
            >
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-2 h-2 rounded-xs bg-[var(--accent-signal)]" />
                <span className="w-2 h-2 rounded-full bg-[var(--accent-teal)]" />
              </span>
              <span>Ernesto.Log</span>
            </Link>
          </div>
        )}

        {/* Center: Primary Navigation */}
        {!isArticle && (
          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-6">
            <Link to={isHome ? '#stories' : '/#stories'} className={navLinkClass(false)}>
              {t.nav.stories}
            </Link>
            <Link to={isHome ? '#career-log' : '/#career-log'} className={navLinkClass(false)}>
              {t.nav.careerLog}
            </Link>
            <Link to={isHome ? '#toolbox' : '/#toolbox'} className={navLinkClass(false)}>
              {t.nav.toolbox}
            </Link>
            <Link
              to="/about"
              aria-current={isAbout ? 'page' : undefined}
              className={navLinkClass(isAbout)}
            >
              {t.nav.aboutMe}
            </Link>
          </nav>
        )}

        {/* Right: Language, Theme, Export PDF & Contact */}
        <div className="flex items-center gap-2">
          {/* Compact EN | ES | DE Switcher */}
          <div
            role="group"
            aria-label="Language"
            className="hidden sm:inline-flex items-center rounded p-0.5 border border-[var(--rule-hairline)] bg-[var(--surface-subtle)]"
          >
            {LOCALES.map((loc) => {
              const active = locale === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  aria-pressed={active}
                  className={`min-h-7 px-2 py-0.5 rounded-sm font-mono text-mono-sm uppercase transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-tertiary text-on-tertiary dark:bg-primary dark:text-on-primary'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.actions.switchToLight : t.actions.switchToDark}
            aria-pressed={isDark}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer ${outlineBtnClass}`}
          >
            <span className="material-symbols-outlined text-[16px] text-[var(--accent-ochre)]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="hidden xl:inline">
              {isDark ? t.actions.themeLightShort : t.actions.themeDarkShort}
            </span>
          </button>

          {/* Export PDF */}
          <button
            type="button"
            onClick={handlePrint}
            className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer ${outlineBtnClass}`}
          >
            <span className="material-symbols-outlined text-[16px] text-[var(--accent-teal)]" aria-hidden="true">
              print
            </span>
            <span>{t.actions.exportPdf}</span>
          </button>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change whitespace-nowrap ${outlineBtnClass}`}
          >
            <span>{t.actions.linkedin}</span>
            <span className="material-symbols-outlined text-[15px] text-[var(--accent-ink)]" aria-hidden="true">
              open_in_new
            </span>
          </a>

          {/* Primary CTA: Say hello */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="min-h-9 inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 font-label text-label-sm md:text-label-lg"
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              mail
            </span>
            <span>{t.actions.sayHello}</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded transition-colors duration-state-change cursor-pointer ${outlineBtnClass}`}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--rule-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] px-4 py-4 flex flex-col gap-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link to="/#stories" onClick={closeMenu} className="min-h-10 inline-flex items-center font-label text-label-lg">
              {t.nav.stories}
            </Link>
            <Link to="/#career-log" onClick={closeMenu} className="min-h-10 inline-flex items-center font-label text-label-lg">
              {t.nav.careerLog}
            </Link>
            <Link to="/#toolbox" onClick={closeMenu} className="min-h-10 inline-flex items-center font-label text-label-lg">
              {t.nav.toolbox}
            </Link>
            <Link
              to="/about"
              onClick={closeMenu}
              className={`min-h-10 inline-flex items-center font-label text-label-lg ${
                isAbout ? 'text-[var(--accent-ink)]' : ''
              }`}
            >
              {t.nav.aboutMe}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--rule-hairline)]">
            <div role="group" aria-label="Mobile language" className="inline-flex items-center gap-1">
              {LOCALES.map((loc) => {
                const active = locale === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocale(loc)}
                    aria-pressed={active}
                    className={`min-h-8 px-2.5 py-1 rounded font-mono text-mono-sm uppercase cursor-pointer ${
                      active
                        ? 'bg-tertiary text-on-tertiary dark:bg-primary dark:text-on-primary'
                        : 'border border-[var(--rule-hairline)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <CopyEmailButton variant={isDark ? 'subtle-dark' : 'outline'} />
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  handlePrint();
                }}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded font-label text-label-sm cursor-pointer ${outlineBtnClass}`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  print
                </span>
                <span>{t.actions.exportPdf}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
