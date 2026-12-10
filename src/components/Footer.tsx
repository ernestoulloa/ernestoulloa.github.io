import { Link } from 'react-router-dom';
import { PROFILE } from '../data/cvData';
import { useLanguage } from '../context/LanguageContext';
import { CopyEmailButton } from './CopyEmailButton';
import { ArrowIcon } from './Icons';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto no-print bg-[#101820] text-[#f4f1e9] fm-section-pad pt-24 pb-9">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.7fr] gap-12 lg:gap-20 pb-20">
        <div>
          <span className="fm-tag block">{t.about.letsTalkEyebrow}</span>
          <h2 className="mt-5 mb-5 max-w-[700px] text-[clamp(34px,4vw,60px)] font-medium leading-[1.08] tracking-[-0.055em] text-[#f4f1e9] text-balance">
            {t.about.letsTalkHeading}
          </h2>
          <p className="max-w-[580px] text-[#94a098] text-[15px] md:text-[16px] leading-[1.7] text-pretty">
            {t.about.letsTalkBody}
          </p>
        </div>

        <div className="flex flex-col justify-end">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-5 text-[#f4f1e9] hover:text-[var(--accent)] border-t border-b border-[#354039] transition-colors text-[15px] font-medium no-underline"
          >
            <span>{t.actions.linkedin}</span>
            <ArrowIcon diagonal />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center justify-between py-5 text-[#f4f1e9] hover:text-[var(--accent)] border-b border-[#354039] transition-colors text-[15px] font-medium no-underline"
          >
            <span>{t.actions.sayHello} — {PROFILE.email}</span>
            <ArrowIcon diagonal />
          </a>
          <Link
            to="/about"
            className="flex items-center justify-between py-5 text-[#f4f1e9] hover:text-[var(--accent)] border-b border-[#354039] transition-colors text-[15px] font-medium no-underline"
          >
            <span>{t.nav.aboutMe}</span>
            <ArrowIcon diagonal />
          </Link>

          <div className="flex flex-wrap items-center gap-3 pt-6">
            <CopyEmailButton variant="subtle-dark" />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center h-9 px-3.5 border border-[#354039] text-[#f4f1e9] hover:border-[var(--accent)] hover:text-[var(--accent)] font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              {t.actions.exportPdf}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-8 pt-7 border-t border-[#354039] text-[#748078] font-mono text-[10px] uppercase tracking-[0.08em]">
        <Link
          to="/"
          className="text-[22px] font-extrabold tracking-[-0.06em] text-[#f4f1e9] no-underline normal-case font-sans"
        >
          {PROFILE.initials}
          <span className="text-[var(--accent)]">.</span>
        </Link>
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span className="sm:text-right">{t.footer.tagline}</span>
      </div>
    </footer>
  );
}
