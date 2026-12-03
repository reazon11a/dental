import { CLINIC_CONFIG } from '../config/clinic';

export function ClinicLogo({ className = '' }) {
  return (
    <span className={className}>
      <span className="font-display text-base font-semibold tracking-tight text-charcoal sm:text-lg">
        {CLINIC_CONFIG.name}
      </span>
    </span>
  );
}
