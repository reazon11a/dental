import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/clinicData';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-t border-border-subtle bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-teal">
              Patient Stories
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              A Calm Experience Patients Notice.
            </h2>
          </div>
          <p className="text-xs text-muted-accessible">
            Sample placeholder quotes — replace with verified patient feedback.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <figure className="card-hover flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-ivory p-6 sm:p-7">
                <div>
                  <Quote
                    className="h-5 w-5 text-teal"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 text-base leading-relaxed text-charcoal">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-border-subtle pt-4">
                  <p className="font-display text-sm font-semibold text-charcoal">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-accessible">
                    {item.treatment}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
