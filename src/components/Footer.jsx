import { useEffect, useRef, useState } from 'react';
import { Mail, MessageCircle, Phone, X } from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getTelHref,
  getWhatsAppHref,
} from '../config/clinic';
import { NAV_LINKS, TREATMENTS } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onSelectTreatment }) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const privacyDialogRef = useRef(null);
  const privacyTriggerRef = useRef(null);

  useEffect(() => {
    const dialog = privacyDialogRef.current;
    if (!dialog) return;

    if (privacyOpen && !dialog.open) {
      dialog.showModal();
    } else if (!privacyOpen && dialog.open) {
      dialog.close();
    }
  }, [privacyOpen]);

  const handleClosePrivacy = () => {
    setPrivacyOpen(false);
    privacyTriggerRef.current?.focus();
  };

  const handleTreatmentJump = (title) => {
    onSelectTreatment?.(title);
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border-subtle bg-cream pb-24 text-charcoal md:pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex min-h-11 items-center rounded-xl"
              aria-label={`${CLINIC_CONFIG.name} back to top`}
            >
              <ClinicLogo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-accessible">
              Modern, gentle dentistry focused on long-term oral health,
              transparent communication, and a calm clinical experience.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-forest transition-colors hover:border-teal/50 hover:text-teal"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-forest transition-colors hover:border-teal/50 hover:text-teal"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-forest transition-colors hover:border-teal/50 hover:text-teal"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-charcoal">
              Navigation
            </h2>
            <ul className="mt-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-accessible transition-colors hover:text-forest"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-charcoal">
              Treatments
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {TREATMENTS.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleTreatmentJump(item.title)}
                    className="inline-flex min-h-11 items-center text-left text-sm text-muted-accessible transition-colors hover:text-forest"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-charcoal">
              Clinic Contact
            </h2>
            <div className="mt-3 space-y-2 text-sm text-muted-accessible">
              <p className="leading-relaxed">{CLINIC_CONFIG.address}</p>
              <p>
                <a
                  href={getTelHref()}
                  className="inline-flex min-h-11 items-center gap-2 font-medium text-charcoal transition-colors hover:text-teal"
                >
                  <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.phone}</span>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CLINIC_CONFIG.email}`}
                  className="inline-flex min-h-11 items-center gap-2 break-all font-medium text-charcoal transition-colors hover:text-teal"
                >
                  <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.email}</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border-subtle pt-6 text-xs text-muted-accessible sm:flex-row sm:items-center md:pr-36">
          <p>
            © {CURRENT_YEAR} {CLINIC_CONFIG.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <button
              ref={privacyTriggerRef}
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex min-h-11 items-center font-medium text-forest underline decoration-border-subtle underline-offset-4 transition-colors hover:text-teal"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Privacy Policy Dialog */}
      <dialog
        ref={privacyDialogRef}
        aria-labelledby="privacy-dialog-title"
        onClose={handleClosePrivacy}
        onClick={(event) => {
          if (event.target === privacyDialogRef.current) {
            handleClosePrivacy();
          }
        }}
        className="m-auto w-[min(92vw,36rem)] rounded-2xl border border-border-subtle bg-cream p-6 text-charcoal shadow-[0_24px_64px_rgba(37,43,41,0.18)] backdrop:bg-charcoal/40 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <h3
            id="privacy-dialog-title"
            className="font-display text-xl font-semibold text-charcoal"
          >
            Privacy Policy
          </h3>
          <button
            type="button"
            onClick={handleClosePrivacy}
            aria-label="Close privacy policy"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-charcoal"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-accessible">
          <p>
            {CLINIC_CONFIG.name} collects only the contact and appointment
            request details you voluntarily submit through our booking or
            callback forms (such as your name, phone number, optional email, and
            preferred treatment).
          </p>
          <p>
            Submitted details are used solely by our front-desk team to respond
            to your inquiry, coordinate appointment availability, and provide
            requested dental information. We do not sell or share patient
            inquiries with third-party marketers.
          </p>
          <p>
            Please avoid sending sensitive medical records through web forms. If
            you have questions about your inquiry data, contact us at{' '}
            <a
              href={`mailto:${CLINIC_CONFIG.email}`}
              className="font-medium text-forest underline"
            >
              {CLINIC_CONFIG.email}
            </a>
            .
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleClosePrivacy}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-teal px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-forest"
          >
            Close
          </button>
        </div>
      </dialog>
    </footer>
  );
}
