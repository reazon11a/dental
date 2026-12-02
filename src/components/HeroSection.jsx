import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getWhatsAppHref,
} from '../config/clinic';
import { HERO_IMAGE } from '../data/clinicData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-cream pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-ivory px-3.5 py-1.5 text-sm font-medium text-forest">
              <span
                className="h-2 w-2 rounded-full bg-teal"
                aria-hidden="true"
              />
              <span>{CLINIC_CONFIG.tagline}</span>
            </p>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem]">
              Your Smile Deserves the Best Care.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-accessible sm:text-lg">
              Modern dentistry, personalized attention, and comfortable
              treatments to help you smile with confidence.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#appointment"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3 text-base font-medium text-cream shadow-[0_2px_10px_rgba(35,76,71,0.12)] transition-colors hover:bg-forest"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </a>

              <a
                href="#treatments"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-ivory px-6 py-3 text-base font-medium text-charcoal transition-colors hover:border-teal/50 hover:text-forest"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-subtle pt-5 text-sm text-muted-accessible">
              <a
                href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-medium text-forest transition-colors hover:text-teal"
              >
                <MessageCircle
                  className="h-4 w-4 text-teal"
                  aria-hidden="true"
                />
                <span>Message us on WhatsApp</span>
              </a>
              <span aria-hidden="true" className="hidden text-border-subtle sm:inline">
                |
              </span>
              <span>Mon–Fri 8:30 AM – 6:00 PM · Sat 9:00 AM – 2:00 PM</span>
            </div>
          </motion.div>

          {/* Architectural Clinic Photography Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <figure className="overflow-hidden rounded-2xl border border-border-subtle bg-ivory shadow-[0_14px_38px_rgba(37,43,41,0.06)]">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                width={HERO_IMAGE.width}
                height={HERO_IMAGE.height}
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-cream px-5 py-3.5 text-sm text-muted-accessible">
                <span className="font-medium text-charcoal">
                  Calm, daylight-filled treatment suites
                </span>
                <span>Gentle care · Digital diagnostics</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
