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
      'border border-outline-variant dark:border-outline/60 bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface hover:border-tertiary dark:hover:border-inverse-primary',
    primary:
      'bg-primary text-on-primary hover:bg-primary-container',
    'subtle-dark':
      'border border-outline/60 bg-inverse-surface text-inverse-on-surface hover:border-inverse-primary',
    'cobalt-ghost':
      'border border-on-tertiary/35 bg-transparent text-on-tertiary hover:bg-on-tertiary/10',
  };

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded font-label text-label-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer ${variantClasses[variant]}`}
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          {copied ? 'check' : 'content_copy'}
        </span>
        <span>{copied ? t.actions.emailCopied.split(':')[0] : t.actions.copyEmail}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? t.actions.emailCopied : ''}
      </span>
    </span>
  );
}
