import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getWhatsAppHref,
} from '../config/clinic';
import { HERO_IMAGE, OPENING_HOURS } from '../data/clinicData';

export function HeroSection() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [videoPlaybackBlocked, setVideoPlaybackBlocked] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    motionPreference.addEventListener('change', updateMotionPreference);
    return () =>
      motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) {
      video?.pause();
      return;
    }

    video.play().catch(() => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setVideoPlaybackBlocked(true);
      }
    });
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative bg-cream pt-6 pb-10 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-2 lg:order-1 lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-ivory px-3 py-1.5 text-xs font-medium text-forest sm:px-3.5 sm:text-sm">
              <span
                className="h-2 w-2 rounded-full bg-teal"
                aria-hidden="true"
              />
              <span>{CLINIC_CONFIG.tagline}</span>
            </p>

            <h1 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tight text-charcoal sm:mt-6 sm:text-5xl lg:text-[3.5rem]">
              Your Smile Deserves the Best Care.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-accessible sm:mt-5 sm:text-lg">
              Modern dentistry, personalized attention, and comfortable
              treatments to help you smile with confidence.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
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

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-subtle pt-4 text-sm text-muted-accessible sm:mt-6 sm:pt-5">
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
              <span className="basis-full text-xs leading-relaxed sm:basis-auto sm:text-sm">
                {OPENING_HOURS.map(({ days, hours }) => `${days}: ${hours}`).join(' · ')}
              </span>
            </div>
          </motion.div>

          {/* Architectural Clinic Photography Column */}
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <figure className="overflow-hidden rounded-3xl border border-border-subtle bg-ivory shadow-[0_20px_56px_rgba(35,76,71,0.12)] ring-1 ring-white/70">
              <video
                ref={videoRef}
                aria-label="A short tour of the clinic and its dental care team"
                autoPlay={!prefersReducedMotion}
                controls
                loop={!prefersReducedMotion}
                muted
                playsInline
                poster={HERO_IMAGE.src}
                preload={prefersReducedMotion ? 'none' : 'auto'}
                width="960"
                height="540"
                className="aspect-video w-full object-cover sm:aspect-4/3"
              >
                <source src="/images/clinic-tour.mp4" type="video/mp4" />
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  width={HERO_IMAGE.width}
                  height={HERO_IMAGE.height}
                />
              </video>
              <figcaption className="flex flex-col items-start gap-1 border-t border-border-subtle bg-cream px-4 py-3 text-sm text-muted-accessible sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:px-5 sm:py-3.5">
                <span className="font-medium text-charcoal">
                  A look inside our clinic
                </span>
                <span aria-live="polite">
                  {videoPlaybackBlocked
                    ? 'Automatic playback unavailable — use the controls to play the tour'
                    : 'Meet your care team'}
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
