import { CalendarDays, ClipboardCheck, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';

const VISIT_STEPS = [
  {
    number: '01',
    title: 'Tell us what you need',
    description:
      'Share your treatment and preferred date in the request form, or contact the clinic directly.',
    icon: ClipboardCheck,
  },
  {
    number: '02',
    title: 'Confirm a suitable time',
    description:
      'Our clinic coordinator will contact you to confirm an available appointment time.',
    icon: CalendarDays,
  },
  {
    number: '03',
    title: 'Plan your visit',
    description:
      'Get directions to the clinic and bring any questions you would like to discuss.',
    icon: MapPin,
  },
];

export function VisitStepsSection() {
  return (
    <section
      id="visit-steps"
      className="border-t border-border-subtle bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-teal">
            Your First Visit
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
            A Clear Path to Your Appointment.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-accessible">
            Know what happens next, from your first message to your visit.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {VISIT_STEPS.map(({ number, title, description, icon: Icon }, index) => (
            <Reveal key={number} delay={index * 0.06}>
              <article className="card-hover h-full rounded-2xl border border-border-subtle bg-ivory p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-cream text-teal"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-wide text-teal">
                    {number}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-charcoal">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-accessible">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
