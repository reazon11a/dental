import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, MapPin, Phone } from 'lucide-react';
import {
  CLINIC_CONFIG,
  getDirectionsHref,
  getTelHref,
} from '../config/clinic';
import { HERO_IMAGE, OPENING_HOURS } from '../data/clinicData';

export function HeroSection() {
  return (
    <section id="home" className="on-dark relative overflow-hidden bg-deep text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="pb-4 lg:col-span-7 lg:pb-20"
          >
            <h1 className="font-display text-[2.6rem] font-bold leading-[1.04] text-white sm:text-6xl lg:text-[4.5rem]">
              Your smile deserves the best care.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-mint/85">
              Modern dentistry, personal attention, and comfortable treatment
              at {CLINIC_CONFIG.name}.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#appointment"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-glow px-7 py-3 text-base font-semibold text-deep transition-colors hover:bg-white"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book an appointment</span>
              </a>
              <a
                href="#treatments"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3 text-base font-medium text-white transition-colors hover:border-glow hover:text-glow"
              >
                <span>See treatments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 text-sm sm:grid-cols-3 sm:gap-x-8">
              <div className="col-span-2 sm:col-span-1">
                <dt className="flex items-center gap-2 font-medium text-glow">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Hours
                </dt>
                <dd className="mt-1.5 leading-relaxed text-mint/85">
                  {OPENING_HOURS.map((row) => (
                    <span key={row.days} className="block">
                      {row.days}: {row.hours}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-medium text-glow">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={getTelHref()}
                    className="inline-flex min-h-11 items-center text-white underline decoration-white/30 underline-offset-4 hover:decoration-glow"
                  >
                    {CLINIC_CONFIG.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-medium text-glow">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Find us
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={getDirectionsHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-white underline decoration-white/30 underline-offset-4 hover:decoration-glow"
                  >
                    Get directions
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <figure className="mx-auto max-w-md overflow-hidden rounded-t-[999px] bg-forest lg:max-w-none">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                width={HERO_IMAGE.width}
                height={HERO_IMAGE.height}
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
