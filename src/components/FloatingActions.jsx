import { useEffect, useState } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { WHATSAPP_MESSAGES, getWhatsAppHref } from '../config/clinic';

export function FloatingActions() {
  const [hideMobileBar, setHideMobileBar] = useState(false);
  const [showFloatingWhatsApp, setShowFloatingWhatsApp] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingWhatsApp(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const appointmentEl = document.getElementById('appointment');
    if (!appointmentEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHideMobileBar(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 }
    );

    observer.observe(appointmentEl);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Button (appears once scrolled past hero) */}
      {showFloatingWhatsApp && (
        <div className="fixed right-5 bottom-5 z-30 hidden md:block">
          <a
            href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with our dental clinic on WhatsApp"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-forest/15 bg-forest px-4 py-3 text-sm font-medium text-cream transition-colors duration-200 hover:bg-teal motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 shadow-[0_10px_28px_rgba(35,76,71,0.25)]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      )}

      {/* Mobile Sticky Appointment & WhatsApp Bar (hides inside #appointment so it never covers form buttons) */}
      {!hideMobileBar && (
        <div
          aria-label="Quick mobile actions"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-cream/95 px-3 py-2.5 shadow-[0_-6px_24px_rgba(37,43,41,0.08)] backdrop-blur-sm md:hidden"
        >
          <div className="mx-auto flex max-w-lg items-center gap-2.5">
            <a
              href="#appointment"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-forest"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </a>

            <a
              href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-forest/20 bg-ivory px-3.5 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-teal hover:text-cream"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
