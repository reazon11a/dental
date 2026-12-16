import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/clinicData';
import { Reveal } from './Reveal';

const CLINIC_PILLARS = [
  'Preventive and general dental care',
  'Restorative, orthodontic, and cosmetic treatments',
  'Clear explanations to help you choose your next steps',
];

export function AboutSection() {
  return (
    <section id="about" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Clinic Consultation Photo */}
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <div className="card-hover group overflow-hidden rounded-2xl border border-border-subtle bg-ivory shadow-[0_10px_30px_rgba(37,43,41,0.05)]">
              <img
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                width={ABOUT_IMAGE.width}
                height={ABOUT_IMAGE.height}
                loading="lazy"
                className="aspect-[5/4] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          {/* Editorial Story Column */}
          <Reveal className="order-1 lg:order-2 lg:col-span-6" delay={0.06}>
            <h2 className="font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Care that goes beyond your smile.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-accessible">
              Thoughtful dental care, clear explanations, and treatment planned
              around your comfort.
            </p>

            <ul className="mt-6 space-y-2.5">
              {CLINIC_PILLARS.map((point, index) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 20, delay: index * 0.05 }}
                  className="flex items-start gap-2.5 text-sm text-charcoal sm:text-base"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ivory text-teal">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href="#why-choose-us"
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-teal"
              >
                <span>See why patients choose us</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
