import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  Droplets,
  Layers,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  X,
} from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { Reveal } from './Reveal';

const TREATMENT_ICONS = {
  Stethoscope,
  Sun,
  Layers,
  ShieldCheck,
  Smile,
  Sparkles,
  Droplets,
  Activity,
};

export function TreatmentsSection({ onSelectTreatment }) {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  const handleClose = () => {
    setSelected(null);
    lastTriggerRef.current?.focus();
  };

  const handleBookFromDialog = () => {
    if (!selected) return;
    const treatmentTitle = selected.title;
    setSelected(null);
    onSelectTreatment?.(treatmentTitle);
    const bookingEl = document.getElementById('appointment');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="treatments"
      className="border-t border-border-subtle bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-teal">
            Dental Treatments
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
            Comprehensive Care Under One Roof.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-accessible">
            From routine preventive cleanings to restorative implants and
            orthodontics, every treatment is planned conservatively around your
            comfort and lasting oral health.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TREATMENTS.map((treatment, idx) => {
            const Icon = TREATMENT_ICONS[treatment.icon] || Stethoscope;
            return (
              <Reveal key={treatment.id} delay={(idx % 4) * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-cream transition-all duration-300 hover:border-teal/40 hover:shadow-[0_10px_28px_rgba(37,43,41,0.06)]">
                  <div className="relative overflow-hidden bg-ivory">
                    <img
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-ivory text-teal">
                        <Icon
                          className="h-4 w-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="font-display text-lg font-semibold leading-snug text-charcoal">
                        {treatment.title}
                      </h3>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-accessible">
                      {treatment.shortDescription}
                    </p>

                    <div className="mt-4 border-t border-border-subtle pt-3.5">
                      <button
                        type="button"
                        onClick={(event) => {
                          lastTriggerRef.current = event.currentTarget;
                          setSelected(treatment);
                        }}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-teal"
                      >
                        <span>Learn More</span>
                        <span className="visually-hidden">
                          about {treatment.title}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Native Accessible Treatment Detail Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="treatment-dialog-title"
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            handleClose();
          }
        }}
        className="m-auto w-[min(92vw,38rem)] rounded-2xl border border-border-subtle bg-cream p-0 text-charcoal shadow-[0_24px_64px_rgba(37,43,41,0.18)] backdrop:bg-charcoal/40 backdrop:backdrop-blur-[2px]"
      >
        {selected && (
          <div className="overflow-hidden">
            <div className="relative bg-ivory">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                width={800}
                height={600}
                className="aspect-[16/9] w-full object-cover"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close treatment details"
                className="absolute top-3 right-3 inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-subtle bg-cream/95 text-charcoal shadow-sm transition-colors hover:bg-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  id="treatment-dialog-title"
                  className="font-display text-2xl font-semibold text-charcoal"
                >
                  {selected.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-ivory px-3 py-1 text-xs font-medium text-forest">
                  <Clock className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>{selected.duration}</span>
                </span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-muted-accessible">
                {selected.fullDescription}
              </p>

              <ul className="mt-5 space-y-2.5">
                {selected.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ivory text-teal">
                      <Check
                        className="h-3.5 w-3.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 border-t border-border-subtle pt-5 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border-subtle bg-ivory px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-teal/40"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleBookFromDialog}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-forest"
                >
                  <span>Request {selected.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
