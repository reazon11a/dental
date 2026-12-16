import { motion } from 'framer-motion';
import { HeartHandshake, MapPin, MessageSquareText, Sparkles } from 'lucide-react';
import { TRUST_INDICATORS } from '../data/clinicData';

const ICON_MAP = { HeartHandshake, Sparkles, MessageSquareText, MapPin };

export function TrustStrip() {
  return (
    <section aria-label="Clinic care standards" className="bg-mint/60 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {TRUST_INDICATORS.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: 'spring', stiffness: 100, damping: 20, delay: index * 0.05 }}
                className="lg:border-l lg:border-teal/20 lg:px-7 lg:first:border-l-0 lg:first:pl-0"
              >
                <Icon className="h-6 w-6 text-teal" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="mt-3 font-display text-base font-semibold leading-snug text-forest">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-accessible">
                  {item.description}
                </p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
