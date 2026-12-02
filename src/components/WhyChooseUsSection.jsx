import {
  Cpu,
  Feather,
  HeartHandshake,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/clinicData';
import { Reveal } from './Reveal';

const PILLAR_ICONS = {
  HeartHandshake,
  Cpu,
  ShieldCheck,
  MessageSquareText,
  Feather,
};

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="border-y border-border-subtle bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="text-sm font-medium tracking-wide text-teal">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Built Around Calm, Clarity, and Clinical Rigor.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-accessible">
              Every aspect of our practice is structured so you know what to
              expect, feel heard, and receive unhurried care.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = PILLAR_ICONS[item.icon] || ShieldCheck;
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-border-subtle bg-cream p-5 sm:p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-teal">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-charcoal">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-accessible">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
