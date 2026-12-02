import { ArrowRight, Check } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/clinicData';
import { Reveal } from './Reveal';

const CLINIC_PILLARS = [
  'Unhurried consultations with clear visual explanations',
  'Strict hospital-grade instrument sterilization and suite hygiene',
  'Low-dose digital imaging and gentle, modern techniques',
];

export function AboutSection() {
  return (
    <section id="about" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Clinic Consultation Photo */}
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-ivory shadow-[0_10px_30px_rgba(37,43,41,0.05)]">
              <img
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                width={ABOUT_IMAGE.width}
                height={ABOUT_IMAGE.height}
                loading="lazy"
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
          </Reveal>

          {/* Editorial Story Column */}
          <Reveal className="order-1 lg:order-2 lg:col-span-6" delay={0.06}>
            <p className="text-sm font-medium tracking-wide text-teal">
              About Our Clinic
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Care That Goes Beyond Your Smile.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-accessible">
              We believe visiting the dentist should feel calm, clear, and
              respectful of your pace. Every detail of our practice—from quiet
              treatment rooms and meticulous hygiene protocols to conservative,
              evidence-led care—is designed to build genuine comfort and trust.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-accessible">
              Before any treatment begins, we review digital scans together,
              answer your questions plainly, and ensure you feel completely at
              ease with your options.
            </p>

            <ul className="mt-6 space-y-2.5">
              {CLINIC_PILLARS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-charcoal sm:text-base"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ivory text-teal">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href="#why-choose-us"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-teal"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
