import {
  Cpu,
  Feather,
  HeartHandshake,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/clinicData';
import { Reveal } from './Reveal';

const PILLAR_ICONS = { HeartHandshake, Cpu, ShieldCheck, MessageSquareText, Feather };

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="on-dark bg-deep py-16 text-cream sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Calm, clear, and clinically careful.
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-mint/80">
                Clear choices, thoughtful care, and time for your questions.
              </p>
            </div>
          </div>

          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_US.map((item, index) => {
              const Icon = PILLAR_ICONS[item.icon] || ShieldCheck;
              return (
                <Reveal
                  key={item.id}
                  as="li"
                  delay={index * 0.05}
                  className="border-t border-white/15 pt-5"
                >
                  <Icon className="h-6 w-6 text-glow" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mint/80">
                    {item.description}
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
