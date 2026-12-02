import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getDirectionsHref,
  getMapsEmbedUrl,
  getTelHref,
  getWhatsAppHref,
} from '../config/clinic';
import { OPENING_HOURS } from '../data/clinicData';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-border-subtle bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-teal">
            Visit &amp; Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
            We&apos;re Here When You&apos;re Ready to Visit.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-accessible">
            Reach us by phone, WhatsApp, or email, or find directions directly
            to our clinic suite.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Details Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-cream p-6 sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-teal">
                    <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-charcoal">
                      Clinic Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-accessible">
                      {CLINIC_CONFIG.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-teal">
                    <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-charcoal">
                      Phone
                    </h3>
                    <a
                      href={getTelHref()}
                      className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-forest transition-colors hover:text-teal"
                    >
                      {CLINIC_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-teal">
                    <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-charcoal">
                      WhatsApp
                    </h3>
                    <a
                      href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-forest transition-colors hover:text-teal"
                    >
                      +{CLINIC_CONFIG.whatsapp} (Chat with Clinic)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-teal">
                    <Mail className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-charcoal">
                      Email
                    </h3>
                    <a
                      href={`mailto:${CLINIC_CONFIG.email}`}
                      className="mt-1 inline-flex min-h-11 items-center break-all text-sm font-medium text-forest transition-colors hover:text-teal"
                    >
                      {CLINIC_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                    <Clock className="h-4 w-4 text-teal" aria-hidden="true" />
                    <h3>Opening Hours</h3>
                  </div>
                  <dl className="mt-3 space-y-2 text-sm">
                    {OPENING_HOURS.map((row) => (
                      <div
                        key={row.days}
                        className="flex items-center justify-between gap-4"
                      >
                        <dt className="text-muted-accessible">{row.days}</dt>
                        <dd className="font-medium text-charcoal">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-7 border-t border-border-subtle pt-5">
                <a
                  href={getDirectionsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-forest"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Google Maps Embed */}
          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="flex h-full min-h-[340px] flex-col overflow-hidden rounded-2xl border border-border-subtle bg-cream shadow-[0_10px_30px_rgba(37,43,41,0.04)]">
              <iframe
                title={`Map showing location of ${CLINIC_CONFIG.name}`}
                src={getMapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[340px] w-full flex-1 border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
