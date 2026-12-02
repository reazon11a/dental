import { HeartHandshake, ScanLine, Sparkles, UserCheck } from 'lucide-react';
import { TRUST_INDICATORS } from '../data/clinicData';
import { Reveal } from './Reveal';

const ICON_MAP = {
  UserCheck,
  ScanLine,
  HeartHandshake,
  Sparkles,
};

export function TrustStrip() {
  return (
    <section
      aria-label="Clinic Care Standards"
      className="border-y border-border-subtle bg-ivory py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {TRUST_INDICATORS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-cream text-teal">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-semibold text-charcoal">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-accessible">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
