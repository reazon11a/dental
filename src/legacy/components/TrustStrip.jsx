import { HeartHandshake, ScanLine, Sparkles, UserCheck } from 'lucide-react';
import { TRUST_INDICATORS } from '../data/clinicData';

const ICON_MAP = { UserCheck, ScanLine, HeartHandshake, Sparkles };

export function TrustStrip() {
  return (
    <section aria-label="Clinic care standards" className="bg-mint/60 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {TRUST_INDICATORS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <li
                key={item.id}
                className="lg:border-l lg:border-teal/20 lg:px-7 lg:first:border-l-0 lg:first:pl-0"
              >
                <Icon className="h-6 w-6 text-teal" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="mt-3 font-display text-base font-semibold leading-snug text-forest">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-accessible">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
