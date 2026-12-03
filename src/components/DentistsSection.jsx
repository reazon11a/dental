import { MessageCircle, Phone } from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getTelHref,
  getWhatsAppHref,
} from '../config/clinic';
import { Reveal } from './Reveal';

export function DentistsSection() {
  return (
    <section
      id="dentists"
      className="border-y border-border-subtle bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="max-w-2xl lg:col-span-7">
              <p className="text-sm font-medium tracking-wide text-teal">
                Your Care Team
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
                Feel Informed Before Your First Visit.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-accessible">
                Choosing a dentist is personal. Call or message our clinic to
                ask who you&apos;ll see, discuss your concerns, and learn what
                to expect before booking.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href={getTelHref()}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-forest"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {CLINIC_CONFIG.phone}</span>
              </a>
              <a
                href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-cream px-5 py-3 text-sm font-medium text-forest transition-colors hover:border-teal/50"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message the Clinic</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
