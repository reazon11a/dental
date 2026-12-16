import {
  CLINIC_CONFIG,
  WHATSAPP_MESSAGES,
  getDirectionsHref,
  getTelHref,
  getWhatsAppHref,
} from '../config/clinic';
import { Reveal } from './Reveal';

const CLINIC_WEBSITE_URL = 'https://www.laxmidental.com.np/';

const LOCAL_FAQS = [
  {
    question: 'What is the dental scaling price in Birtamod?',
    answer:
      'The cost of scaling depends on the cleaning your teeth and gums need. Contact Laxmi Dental Clinic for the current scaling fee and what is included before booking.',
  },
  {
    question: 'Where can I find affordable dental care in Birtamod?',
    answer:
      'Laxmi Dental Clinic is near Gauley Hotel in Birtamod. If you are comparing cheap dental prices in Birtamod, ask what each quoted fee includes and whether any additional treatment is separate. Call us to ask about our current fees.',
  },
  {
    question: 'How do I find Laxmi Dental Clinic in Birtamod?',
    answer:
      'We are near Gauley Hotel in Birtamod, Nepal. Use the directions link or call the clinic if you need help finding us.',
  },
  {
    question: 'How can I ask about treatment prices or book a visit?',
    answer:
      'Call or message Laxmi Dental Clinic to ask about current treatment fees and appointment availability. You can also send an appointment request through this website.',
  },
];

function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export function LocalSearchSection() {
  const clinicSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: CLINIC_CONFIG.name,
    url: CLINIC_WEBSITE_URL,
    image: `${CLINIC_WEBSITE_URL}images/og-clinic.jpg`,
    description:
      'Dental clinic near Gauley Hotel in Birtamod, Nepal, offering dental checkups, scaling, cleaning and other dental treatments.',
    telephone: CLINIC_CONFIG.phone,
    email: CLINIC_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC_CONFIG.address,
      addressLocality: 'Birtamod',
      addressRegion: 'Koshi Province',
      addressCountry: 'NP',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'https://schema.org/Sunday',
          'https://schema.org/Monday',
          'https://schema.org/Tuesday',
          'https://schema.org/Wednesday',
          'https://schema.org/Thursday',
          'https://schema.org/Friday',
        ],
        opens: '08:30',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'https://schema.org/Saturday',
        opens: '09:00',
        closes: '14:00',
      },
    ],
    hasMap: getDirectionsHref(),
    medicalSpecialty: [
      'General Dentistry',
      'Cosmetic Dentistry',
      'Orthodontics',
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: LOCAL_FAQS.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  return (
    <section
      id="pricing"
      className="border-y border-border-subtle bg-ivory py-16 sm:py-20 lg:py-24"
    >
      <JsonLd data={clinicSchema} />
      <JsonLd data={faqSchema} />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-teal">Local dental care · Birtamod</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-charcoal sm:text-5xl">
            Dental scaling prices in Birtamod
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-accessible">
            Looking for dental scaling or comparing affordable dental prices in
            Birtamod? Fees depend on the care needed. Contact us for the current
            price before you book — we do not list unconfirmed prices.
          </p>
          <div className="mt-6 flex flex-col items-start gap-2">
            <a
              href={getTelHref()}
              className="inline-flex min-h-11 items-center border-b border-teal pb-1 text-sm font-semibold text-forest"
            >
              Call {CLINIC_CONFIG.phone}
            </a>
            <a
              href={getWhatsAppHref(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border-b border-teal pb-1 text-sm font-semibold text-forest"
            >
              Ask on WhatsApp
            </a>
            <a
              href={getDirectionsHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border-b border-teal pb-1 text-sm font-semibold text-forest"
            >
              Dental clinic near Gauley Hotel
            </a>
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {LOCAL_FAQS.map(({ question, answer }, index) => (
              <Reveal key={question} delay={index * 0.04}>
                <details className="group py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 font-display text-xl text-charcoal marker:hidden">
                    <span>{question}</span>
                    <span
                      aria-hidden="true"
                      className="font-sans text-lg text-teal transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-2 pr-8 text-sm leading-relaxed text-muted-accessible">
                    {answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
