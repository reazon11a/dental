import { motion } from 'framer-motion';
import {
  Cpu,
  Feather,
  HeartHandshake,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/clinicData';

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
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20, delay: index * 0.05 }}
                  className="border-t border-white/15 pt-5"
                >
                  <Icon className="h-6 w-6 text-glow" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mint/80">
                    {item.description}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
