import { useEffect, useState } from 'react';
import { PROFILE } from '../data/cvData';
import { useLanguage } from '../context/LanguageContext';

interface CopyEmailButtonProps {
  variant?: 'outline' | 'primary' | 'subtle-dark' | 'cobalt-ghost';
  className?: string;
}

export function CopyEmailButton({ variant = 'outline', className = '' }: CopyEmailButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = PROFILE.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  const variantClasses: Record<NonNullable<CopyEmailButtonProps['variant']>, string> = {
    outline:
      'border border-[var(--line)] bg-transparent text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]',
    primary:
      'bg-[var(--accent)] text-white hover:bg-[var(--color-primary-container)] border border-transparent',
    'subtle-dark':
      'border border-[#354039] bg-transparent text-[#f4f1e9] hover:border-[var(--accent)] hover:text-[var(--accent)]',
    'cobalt-ghost':
      'border border-current/40 bg-transparent text-current hover:bg-current/10',
  };

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors whitespace-nowrap cursor-pointer ${variantClasses[variant]}`}
      >
        <span>{copied ? t.actions.emailCopied.split(':')[0] : t.actions.copyEmail}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? t.actions.emailCopied : ''}
      </span>
    </span>
  );
}
