import { DENTISTS } from '../data/clinicData';
import { Reveal } from './Reveal';

export function DentistsSection() {
  return (
    <section id="dentists" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-teal">
              Our Dentists
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Meet the Clinicians Caring for Your Smile.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-accessible">
              Meet the team behind your care.
            </p>
          </div>
          <p className="text-xs text-muted-accessible">
            Placeholder team profiles ready for verified clinic bios &amp; degrees.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {DENTISTS.map((dentist, idx) => (
            <Reveal key={dentist.id} delay={idx * 0.06}>
              <article className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-cream">
                <div className="overflow-hidden bg-ivory">
                  <img
                    src={dentist.image}
                    alt={dentist.imageAlt}
                    width={720}
                    height={900}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-charcoal">
                    {dentist.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-teal">
                    {dentist.designation}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-muted-accessible">
                    {dentist.qualifications}
                  </p>

                  <div className="mt-4 border-t border-border-subtle pt-4">
                    <p className="text-xs font-semibold tracking-wide text-forest">
                      Specialization
                    </p>
                    <p className="mt-1 text-sm text-charcoal">
                      {dentist.specialization}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-accessible">
                      {dentist.bio}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
