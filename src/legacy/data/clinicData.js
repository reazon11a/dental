import aboutConsultationImg from '../assets/images/about-consultation.webp';
import treatmentGeneralImg from '../assets/images/treatment-general.webp';
import treatmentWhiteningImg from '../assets/images/treatment-whitening.webp';
import treatmentImplantsImg from '../assets/images/treatment-implants.webp';
import treatmentRootCanalImg from '../assets/images/treatment-root-canal.webp';
import treatmentOrthodonticsImg from '../assets/images/treatment-orthodontics.webp';
import treatmentCosmeticImg from '../assets/images/treatment-cosmetic.webp';
import treatmentCleaningImg from '../assets/images/treatment-cleaning.webp';
import treatmentExtractionImg from '../assets/images/treatment-extraction.webp';

export const HERO_IMAGE = {
  src: '/images/hero-clinic.webp',
  alt: 'Sunlit modern dental treatment suite with clean cabinetry and ergonomic dental chair',
  width: 1200,
  height: 900,
};

export const ABOUT_IMAGE = {
  src: aboutConsultationImg,
  alt: 'Dentist and patient reviewing a dental image during a consultation',
  width: 1000,
  height: 800,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Prices & FAQs', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_INDICATORS = [
  {
    id: 'care',
    title: 'Care tailored to you',
    description: 'Dental care and guidance shaped around your needs.',
    icon: 'HeartHandshake',
  },
  {
    id: 'treatments',
    title: 'A range of treatments',
    description: 'Preventive, restorative, and cosmetic dental services.',
    icon: 'Sparkles',
  },
  {
    id: 'communication',
    title: 'Clear explanations',
    description: 'Understand your options and what to expect at each visit.',
    icon: 'MessageSquareText',
  },
  {
    id: 'location',
    title: 'Conveniently located',
    description: 'Find Laxmi Dental Clinic in Birtamod, near Gauley Hotel.',
    icon: 'MapPin',
  },
];

export const TREATMENTS = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    shortDescription:
      'Checkups, preventive guidance, and care for common dental concerns.',
    fullDescription:
      'A general dental visit is a chance to discuss concerns, check your teeth and gums, and talk through ways to look after your oral health. Your dentist can explain any recommended next steps.',
    highlights: [
      'Dental checkups and assessments',
      'Advice on everyday oral care',
      'Discussion of appropriate treatment options',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentGeneralImg,
    imageAlt: 'Dentist gently examining a patient in a bright clinical setting',
    icon: 'Stethoscope',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    shortDescription:
      'Discuss professional options for a brighter smile with a dentist.',
    fullDescription:
      'A dentist can assess your teeth and discuss whether whitening is suitable for you. Treatment options, expected results, and possible sensitivity can vary from person to person.',
    highlights: [
      'Assessment of your teeth and current shade',
      'Discussion of suitable whitening options',
      'Advice on expectations and aftercare',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentWhiteningImg,
    imageAlt: 'Natural bright healthy smile showcasing even tooth shade',
    icon: 'Sun',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    shortDescription:
      'Explore tooth replacement options for one or more missing teeth.',
    fullDescription:
      'Dental implants may be an option for replacing missing teeth. A dentist can assess your oral health, explain possible treatment steps, and discuss whether implants or another option may suit your needs.',
    highlights: [
      'Assessment and treatment planning',
      'Discussion of tooth replacement options',
      'Clear next steps based on your needs',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentImplantsImg,
    imageAlt: 'Precision ceramic dental implant crown restoration model',
    icon: 'Layers',
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    shortDescription:
      'Assessment and treatment options for a damaged or infected tooth.',
    fullDescription:
      'If a tooth is painful or infected, a dentist can examine it and explain whether root canal treatment may help preserve it. The recommended approach depends on the tooth and your individual circumstances.',
    highlights: [
      'Assessment of the affected tooth',
      'Discussion of treatment options',
      'Advice about follow-up care',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentRootCanalImg,
    imageAlt: 'Clinician reviewing 3D dental root imaging on a diagnostic display',
    icon: 'ShieldCheck',
  },
  {
    id: 'orthodontics-and-braces',
    title: 'Orthodontics and Braces',
    shortDescription:
      'Discuss options for improving tooth alignment and your bite.',
    fullDescription:
      'Orthodontic treatment can help address tooth alignment and bite concerns. A consultation can help you understand the available approaches, what treatment may involve, and whether it is right for you.',
    highlights: [
      'Assessment of tooth alignment and bite',
      'Discussion of suitable treatment approaches',
      'Information about treatment and follow-up',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentOrthodonticsImg,
    imageAlt: 'Patient smiling naturally wearing discreet ceramic orthodontic braces',
    icon: 'Smile',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    shortDescription:
      'Talk through options for the appearance of your teeth and smile.',
    fullDescription:
      'If you would like to change the appearance of your smile, a dentist can discuss options such as veneers or bonding where appropriate. Recommendations depend on your teeth, goals, and oral health.',
    highlights: [
      'Discussion of your goals and concerns',
      'Review of appropriate treatment options',
      'A plan based on your oral health',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentCosmeticImg,
    imageAlt: 'Close-up of natural cosmetic dental veneers and balanced smile aesthetics',
    icon: 'Sparkles',
  },
  {
    id: 'dental-cleaning-and-scaling',
    title: 'Dental Cleaning and Scaling',
    shortDescription:
      'Cleaning and guidance to help care for your teeth and gums.',
    fullDescription:
      'A dental cleaning can remove buildup from the teeth and support gum health. The type of cleaning recommended depends on your needs and can be discussed during your visit.',
    highlights: [
      'Assessment of your oral hygiene needs',
      'Cleaning appropriate to your teeth and gums',
      'Guidance on home care',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentCleaningImg,
    imageAlt: 'Minimalist bamboo oral hygiene tools beside fresh eucalyptus leaves on warm white surface',
    icon: 'Droplets',
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth Extraction',
    shortDescription:
      'Assessment and removal of a tooth when extraction is needed.',
    fullDescription:
      'If a tooth needs to be removed, a dentist can explain why extraction is recommended, what the procedure may involve, and how to care for the area afterward.',
    highlights: [
      'Assessment of the tooth and surrounding area',
      'Explanation of the procedure and options',
      'Aftercare instructions',
    ],
    duration: 'Discuss with the clinic',
    image: treatmentExtractionImg,
    imageAlt: 'Dentist reviewing a dental scan before discussing treatment',
    icon: 'Activity',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'patient-first',
    title: 'Patient-first approach',
    description:
      'We listen first and tailor each visit to your needs.',
    icon: 'HeartHandshake',
  },
  {
    id: 'modern-equipment',
    title: 'Preventive dental care',
    description:
      'Regular checkups and practical guidance can help support long-term oral health.',
    icon: 'Cpu',
  },
  {
    id: 'hygiene',
    title: 'Careful attention to hygiene',
    description:
      'Oral hygiene and prevention are an important part of every dental care plan.',
    icon: 'ShieldCheck',
  },
  {
    id: 'transparency',
    title: 'Transparent communication',
    description:
      'Get clear explanations of treatment options and next steps.',
    icon: 'MessageSquareText',
  },
  {
    id: 'comfort',
    title: 'A thoughtful visit',
    description:
      'Ask questions and discuss your concerns with the clinic team.',
    icon: 'Feather',
  },
];

export const CALLBACK_INTERESTS = [
  'General Consultation',
  'Teeth Whitening',
  'Braces',
  'Dental Implants',
  'Other',
];

export const PREFERRED_TIMES = [
  'Morning (8:30 AM – 12:00 PM)',
  'Midday (12:00 PM – 3:00 PM)',
  'Afternoon (3:00 PM – 6:00 PM)',
  'Saturday Morning (9:00 AM – 2:00 PM)',
];

export const OPENING_HOURS = [
  { days: 'Sunday – Friday', hours: '8:30 AM – 6:00 PM' },
  { days: 'Saturday', hours: '9:00 AM – 2:00 PM' },
];
