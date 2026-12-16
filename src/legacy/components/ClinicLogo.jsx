import { CLINIC_CONFIG } from '../config/clinic';

export function ClinicLogo({ className = '', tone = 'dark' }) {
  const onDark = tone === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`brand-mark flex h-9 w-9 shrink-0 items-center justify-center border ${onDark ? 'border-glow/40 bg-glow text-deep' : 'border-teal/20 bg-teal text-cream'}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M8.4 4.5c-2.3 0-4.1 1.9-4.1 4.5 0 2.9 1.3 5.2 2.1 7.7.6 2 1.1 3.7 2.3 3.7 1.1 0 1.7-1.8 2.2-3.5.4-1.3 1.1-2.2 2.2-2.2s1.8.9 2.2 2.2c.5 1.7 1.1 3.5 2.2 3.5 1.2 0 1.7-1.7 2.3-3.7.8-2.5 2.1-4.8 2.1-7.7 0-2.6-1.8-4.5-4.1-4.5-1.5 0-2.6.6-3.6 1.2-.4.2-.7.4-1.1.4s-.7-.2-1.1-.4C11 5.1 9.9 4.5 8.4 4.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`font-sans text-sm font-bold tracking-tight ${onDark ? 'text-white' : 'text-charcoal'} sm:text-base`}>
        {CLINIC_CONFIG.name}
      </span>
    </span>
  );
}
