import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { ArrowDownRight, Calendar, Clock, MapPin, Phone } from 'lucide-react';
import {
  CLINIC_CONFIG,
  getDirectionsHref,
  getTelHref,
} from '../config/clinic';
import { HERO_IMAGE, OPENING_HOURS } from '../data/clinicData';
import { loadAnimations } from '../utils/loadAnimations';

const ThreeTooth = lazy(() =>
  import('./ThreeTooth').then((module) => ({ default: module.ThreeTooth })),
);

export function HeroSection() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let cancelled = false;
    let revertAnimation = () => {};

    loadAnimations()
      .then(({ gsap }) => {
        if (cancelled) return;
        const context = gsap.context(() => {
          const intro = gsap.timeline({
            defaults: { ease: 'power3.out', duration: 0.8 },
          });

          intro
            .fromTo(
              '.hero-eyebrow',
              { autoAlpha: 0, y: 12 },
              { autoAlpha: 1, y: 0 },
            )
            .fromTo(
              '.hero-title-line',
              { autoAlpha: 0, yPercent: 70, rotate: 2 },
              {
                autoAlpha: 1,
                yPercent: 0,
                rotate: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'back.out(1.15)',
              },
              '-=0.48',
            )
            .fromTo(
              '.hero-description',
              { autoAlpha: 0, y: 16 },
              { autoAlpha: 1, y: 0, duration: 0.65 },
              '-=0.5',
            )
            .fromTo(
              '.hero-actions > *',
              { autoAlpha: 0, y: 12 },
              { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.55 },
              '-=0.42',
            )
            .fromTo(
              '.hero-meta > div',
              { autoAlpha: 0, y: 10 },
              { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.5 },
              '-=0.3',
            )
            .fromTo(
              '.hero-portrait',
              { autoAlpha: 0, y: 28, scale: 0.97 },
              { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' },
              0.16,
            );
        }, hero);
        revertAnimation = () => context.revert();
      })
      .catch((error) => {
        if (!cancelled) {
          console.error('Unable to load the dental hero animations.', error);
        }
      });

    return () => {
      cancelled = true;
      revertAnimation();
    };
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative overflow-hidden bg-cream text-charcoal">
      <div className="hero-grid mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="hero-copy lg:col-span-7">
          <p className="hero-eyebrow eyebrow mb-7 inline-flex items-center gap-2 text-teal">
            <span className="h-px w-7 bg-teal" aria-hidden="true" />
            Dental care in Birtamod
          </p>

          <h1 className="hero-title font-display">
            <span className="hero-title-line">Dentistry for</span>
            <br />
            <span className="hero-title-line">
              the <em>way you live.</em>
            </span>
          </h1>

          <p className="hero-description mt-7 max-w-lg text-base leading-relaxed text-muted-accessible sm:text-lg">
            From regular checkups to restorative care, we take time to
            understand what your teeth need — and explain each option clearly.
          </p>

          <div className="hero-actions mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#appointment"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-teal bg-teal px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Request an appointment</span>
            </a>
            <a
              href="#treatments"
              className="inline-flex min-h-12 items-center gap-2 border border-border-subtle px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
            >
              <span>Explore care</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="hero-meta mt-12 grid max-w-2xl grid-cols-1 gap-5 border-t border-border-subtle pt-5 text-muted-accessible sm:grid-cols-3">
            <div>
              <dt className="flex items-center gap-2 text-teal">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Open
              </dt>
              <dd className="mt-2 leading-relaxed">
                {OPENING_HOURS.map((row) => (
                  <span key={row.days} className="block">
                    {row.days} · {row.hours}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-teal">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call us
              </dt>
              <dd className="mt-2">
                <a href={getTelHref()} className="text-charcoal underline decoration-border-subtle underline-offset-4">
                  {CLINIC_CONFIG.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-teal">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Find us
              </dt>
              <dd className="mt-2">
                <a
                  href={getDirectionsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-charcoal underline decoration-border-subtle underline-offset-4"
                >
                  Near Gauley Hotel
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <figure className="hero-portrait lg:col-span-5">
          <img
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            width={HERO_IMAGE.width}
            height={HERO_IMAGE.height}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="aspect-4/5 w-full rounded-t-[999px] object-cover"
          />
          <figcaption className="hero-image-label">A visit to Laxmi Dental</figcaption>
          <Suspense fallback={null}>
            <ThreeTooth />
          </Suspense>
        </figure>
      </div>
    </section>
  );
}
