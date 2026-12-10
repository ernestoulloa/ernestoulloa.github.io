import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PROFILE } from '../data/cvData';
import type { Locale } from '../data/types';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CopyEmailButton } from './CopyEmailButton';
import { MoonIcon, SunIcon } from './Icons';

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
    `text-[13px] font-semibold transition-colors duration-200 whitespace-nowrap ${
      active
        ? 'text-[var(--accent)]'
        : 'text-[var(--ink)] hover:text-[var(--accent)]'
    }`;

  return (
    <header
      className="no-print sticky top-0 z-40 h-[70px] sm:h-[82px] border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'var(--surface-frosted)',
        borderColor: 'color-mix(in srgb, var(--ink) 13%, transparent)',
      }}
    >
      <div className="fm-header-pad h-full flex items-center justify-between gap-4">
        {/* Left: Monogram Brand or Article Back Link */}
        {isArticle ? (
          <div className="flex items-center gap-4 min-w-0">
            <Link
              to="/"
              className="text-[22px] font-extrabold tracking-[-0.06em] text-[var(--ink)] no-underline shrink-0"
            >
              {PROFILE.initials}
              <span className="text-[var(--accent)]">.</span>
            </Link>
            <span className="text-[var(--line)] hidden sm:inline" aria-hidden="true">
              /
            </span>
            <Link
              to="/#stories"
              className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              <span aria-hidden="true">←</span>
              <span>{t.nav.backToBitacora}</span>
            </Link>
          </div>
        ) : (
          <Link
            to="/"
            className="text-[22px] font-extrabold tracking-[-0.06em] text-[var(--ink)] no-underline shrink-0"
          >
            {PROFILE.initials}
            <span className="text-[var(--accent)]">.</span>
          </Link>
        )}

        {/* Center: Primary Navigation */}
        {!isArticle && (
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-[clamp(22px,3vw,48px)]"
          >
            <Link
              to="/about"
              aria-current={isAbout ? 'page' : undefined}
              className={navLinkClass(isAbout)}
            >
              {t.nav.aboutMe}
            </Link>
            <Link to={isHome ? '#stories' : '/#stories'} className={navLinkClass(false)}>
              {t.nav.stories}
            </Link>
            <Link to={isHome ? '#career-log' : '/#career-log'} className={navLinkClass(false)}>
              {t.nav.careerLog}
            </Link>
            <Link to={isHome ? '#toolbox' : '/#toolbox'} className={navLinkClass(false)}>
              {t.nav.toolbox}
            </Link>
          </nav>
        )}

        {/* Right: Language Switcher, Theme Toggle, Export PDF & Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Compact EN | ES | DE Switcher */}
          <div
            role="group"
            aria-label="Language"
            className="hidden sm:inline-flex items-center h-9 border"
            style={{ borderColor: 'color-mix(in srgb, var(--ink) 22%, transparent)' }}
          >
            {LOCALES.map((loc) => {
              const active = locale === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  aria-pressed={active}
                  className={`h-full px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--paper)]'
                      : 'bg-transparent text-[var(--ink)] hover:text-[var(--accent)]'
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
            className="w-9 h-9 grid place-items-center bg-transparent text-[var(--ink)] hover:text-[var(--accent)] border transition-colors cursor-pointer"
            style={{ borderColor: 'color-mix(in srgb, var(--ink) 22%, transparent)' }}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Export PDF */}
          <button
            type="button"
            onClick={handlePrint}
            className="hidden lg:inline-flex items-center justify-center h-9 px-3.5 bg-transparent text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] border font-mono text-[11px] font-medium uppercase tracking-[0.06em] transition-colors whitespace-nowrap cursor-pointer"
            style={{ borderColor: 'color-mix(in srgb, var(--ink) 22%, transparent)' }}
          >
            {t.actions.exportPdf}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden w-9 h-9 grid place-items-center bg-transparent text-[var(--ink)] border cursor-pointer"
            style={{ borderColor: 'color-mix(in srgb, var(--ink) 22%, transparent)' }}
          >
            <span className="flex flex-col gap-1.5 w-[18px]" aria-hidden="true">
              <span className="block w-full border-t-[1.5px] border-current" />
              <span className="block w-full border-t-[1.5px] border-current" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[var(--paper)] border-b border-[var(--line)] px-6 py-7 flex flex-col gap-5 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            <Link
              to="/about"
              onClick={closeMenu}
              className={`text-[15px] font-semibold ${isAbout ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}
            >
              {t.nav.aboutMe}
            </Link>
            <Link to="/#stories" onClick={closeMenu} className="text-[15px] font-semibold text-[var(--ink)]">
              {t.nav.stories}
            </Link>
            <Link to="/#career-log" onClick={closeMenu} className="text-[15px] font-semibold text-[var(--ink)]">
              {t.nav.careerLog}
            </Link>
            <Link to="/#toolbox" onClick={closeMenu} className="text-[15px] font-semibold text-[var(--ink)]">
              {t.nav.toolbox}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--line)]">
            <div role="group" aria-label="Mobile language" className="inline-flex items-center border border-[var(--line)]">
              {LOCALES.map((loc) => {
                const active = locale === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocale(loc)}
                    aria-pressed={active}
                    className={`h-8 px-2.5 font-mono text-[11px] uppercase cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--paper)]'
                        : 'text-[var(--muted)]'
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
                className="h-8 px-3 border border-[var(--line)] font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] cursor-pointer"
              >
                {t.actions.exportPdf}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
