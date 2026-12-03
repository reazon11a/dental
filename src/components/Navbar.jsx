import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getTelHref,
  getWhatsAppHref,
} from '../config/clinic';
import { NAV_LINKS } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-border-subtle bg-cream/95 shadow-[0_1px_12px_rgba(37,43,41,0.04)] backdrop-blur-sm'
          : 'border-b border-transparent bg-cream'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="inline-flex min-h-11 items-center rounded-xl focus-visible:outline-2"
          aria-label={`${CLINIC_CONFIG.name} home`}
        >
          <ClinicLogo />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isCurrent = `#${activeSection}` === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isCurrent
                        ? 'bg-ivory text-forest underline decoration-teal decoration-2 underline-offset-4'
                        : 'text-charcoal/85 hover:bg-ivory hover:text-forest'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border-subtle bg-cream px-3.5 py-2 text-sm font-medium text-charcoal transition-colors hover:border-teal/50 hover:bg-ivory hover:text-forest"
          >
            <MessageCircle className="h-4 w-4 text-teal" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href="#appointment"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-teal px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-forest"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Actions & Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#appointment"
            className="hidden min-h-11 items-center justify-center rounded-xl bg-teal px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-forest sm:inline-flex"
          >
            Book Appointment
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-subtle bg-cream text-charcoal transition-colors hover:bg-ivory"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="fixed inset-0 z-40 bg-charcoal/25 backdrop-blur-[2px] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: -12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-x-3 top-3 z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl border border-border-subtle bg-cream p-5 shadow-[0_18px_48px_rgba(37,43,41,0.14)] lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <ClinicLogo />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-subtle bg-ivory text-charcoal"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-4">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    const isCurrent = `#${activeSection}` === link.href;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={handleLinkClick}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`flex min-h-12 items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                            isCurrent
                              ? 'bg-ivory text-forest'
                              : 'text-charcoal hover:bg-ivory'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isCurrent && (
                            <span
                              className="h-2 w-2 rounded-full bg-teal"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-5 space-y-2.5 border-t border-border-subtle pt-5">
                <a
                  href="#appointment"
                  onClick={handleLinkClick}
                  className="flex min-h-12 w-full items-center justify-center rounded-xl bg-teal px-5 py-3 text-base font-medium text-cream transition-colors hover:bg-forest"
                >
                  Book Appointment
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-ivory px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-teal/50"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-teal"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Clinic</span>
                  </a>

                  <a
                    href={getTelHref()}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-cream px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-ivory"
                  >
                    <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                    <span>{CLINIC_CONFIG.phone}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
