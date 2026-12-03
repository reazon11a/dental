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
  alt: 'Dentist reviewing digital panoramic dental imaging with a patient during a calm consultation',
  width: 1000,
  height: 800,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Care Team', href: '#dentists' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_INDICATORS = [
  {
    id: 'professionals',
    title: 'Experienced Dental Professionals',
    description: 'Thoughtful clinical judgment tailored to your long-term oral health.',
    icon: 'UserCheck',
  },
  {
    id: 'technology',
    title: 'Modern Dental Technology',
    description: 'Digital diagnostics and low-dose imaging for clear, precise care.',
    icon: 'ScanLine',
  },
  {
    id: 'patient-care',
    title: 'Patient-Focused Care',
    description: 'Unhurried appointments with transparent explanations at every step.',
    icon: 'HeartHandshake',
  },
  {
    id: 'environment',
    title: 'Comfortable Environment',
    description: 'A calm, quiet clinic designed to help you feel completely at ease.',
    icon: 'Sparkles',
  },
];

export const TREATMENTS = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    shortDescription:
      'Checkups, digital X-rays, and tooth-colored fillings for everyday oral health.',
    fullDescription:
      'Routine checkups are the foundation of lasting oral health. We take time to examine your teeth, gums, and bite carefully using low-radiation digital imaging, catching small concerns early and building a clear, conservative care plan.',
    highlights: [
      'Comprehensive exams and digital diagnostics',
      'Natural-looking composite fillings',
      'Personalized preventive hygiene guidance',
    ],
    duration: '45–60 min visit',
    image: treatmentGeneralImg,
    imageAlt: 'Dentist gently examining a patient in a bright clinical setting',
    icon: 'Stethoscope',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    shortDescription:
      'Professional whitening tailored to your smile and sensitivity.',
    fullDescription:
      'Whether preparing for a milestone or refreshing your everyday confidence, our dentist-supervised whitening systems are tailored to your natural tooth shade and sensitivity profile for even, predictable results.',
    highlights: [
      'Desensitizing pre-treatment conditioning',
      'In-clinic and custom take-home tray options',
      'Natural, balanced shade progression',
    ],
    duration: '60 min session',
    image: treatmentWhiteningImg,
    imageAlt: 'Natural bright healthy smile showcasing even tooth shade',
    icon: 'Sun',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    shortDescription:
      'Stable, natural-looking tooth replacement planned with 3D imaging.',
    fullDescription:
      'Missing teeth can affect both comfort and jaw alignment. Using 3D CBCT planning, we guide implant placement with high precision so your final custom crown integrates seamlessly with surrounding teeth.',
    highlights: [
      '3D CBCT-guided surgical planning',
      'Custom color-matched ceramic crowns',
      'Single-tooth and multi-tooth restoration options',
    ],
    duration: 'Staged care plan',
    image: treatmentImplantsImg,
    imageAlt: 'Precision ceramic dental implant crown restoration model',
    icon: 'Layers',
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    shortDescription:
      'Relieve infection and preserve your natural tooth with gentle care.',
    fullDescription:
      'Modern root canal care feels much like a routine filling. With effective local anesthesia, magnification, and thorough disinfection, we calm inflamed tissue and protect the tooth for years to come.',
    highlights: [
      'Thorough local numbing for calm comfort',
      '3D root morphology assessment',
      'Protective crown planning when indicated',
    ],
    duration: '60–90 min visit',
    image: treatmentRootCanalImg,
    imageAlt: 'Clinician reviewing 3D dental root imaging on a diagnostic display',
    icon: 'ShieldCheck',
  },
  {
    id: 'orthodontics-and-braces',
    title: 'Orthodontics and Braces',
    shortDescription:
      'Clear aligners and braces to improve alignment and bite.',
    fullDescription:
      'Well-aligned teeth are easier to clean and place less strain on your jaw. We offer discreet clear aligners alongside streamlined fixed braces, mapped with digital scans instead of messy putty impressions.',
    highlights: [
      'Digital 3D bite scanning',
      'Clear aligner and low-profile ceramic options',
      'Dedicated retention guidance after treatment',
    ],
    duration: 'Consultation: 45 min',
    image: treatmentOrthodonticsImg,
    imageAlt: 'Patient smiling naturally wearing discreet ceramic orthodontic braces',
    icon: 'Smile',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    shortDescription:
      'Subtle veneers and bonding for a balanced, natural-looking smile.',
    fullDescription:
      'Great cosmetic dentistry never looks artificial. We evaluate facial proportions, tooth texture, and shade nuances to refine chipped edges, gaps, or uneven contours while preserving healthy enamel.',
    highlights: [
      'Conservative porcelain veneers and edge bonding',
      'Digital smile preview before treatment begins',
      'Natural translucency and lifelike finish',
    ],
    duration: 'Custom consultation',
    image: treatmentCosmeticImg,
    imageAlt: 'Close-up of natural cosmetic dental veneers and balanced smile aesthetics',
    icon: 'Sparkles',
  },
  {
    id: 'dental-cleaning-and-scaling',
    title: 'Dental Cleaning and Scaling',
    shortDescription:
      'Comfortable cleanings to remove plaque and support gum health.',
    fullDescription:
      'Our hygienists pair warm-water ultrasonic instruments with careful hand scaling to clean along and beneath the gumline comfortably, keeping inflammation away and leaving teeth feeling smooth.',
    highlights: [
      'Gentle ultrasonic plaque and calculus removal',
      'Gum health assessment at every visit',
      'Targeted polishing and home-care tips',
    ],
    duration: '45 min visit',
    image: treatmentCleaningImg,
    imageAlt: 'Minimalist bamboo oral hygiene tools beside fresh eucalyptus leaves on warm white surface',
    icon: 'Droplets',
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth Extraction',
    shortDescription:
      'Gentle tooth and wisdom-tooth removal with clear aftercare.',
    fullDescription:
      'When a tooth cannot be saved or wisdom teeth threaten neighboring roots, we plan each extraction with 3D imaging and gentle techniques designed to minimize tissue trauma and support smooth healing.',
    highlights: [
      'Detailed X-ray and CBCT nerve mapping',
      'Calm comfort and unhurried numbing protocol',
      'Written recovery guide and follow-up check-in',
    ],
    duration: '45–60 min visit',
    image: treatmentExtractionImg,
    imageAlt: 'Dentist reviewing a 3D CBCT scan on a tablet prior to treatment',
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
    title: 'Modern equipment',
    description:
      'Digital scans and low-dose imaging support precise planning.',
    icon: 'Cpu',
  },
  {
    id: 'hygiene',
    title: 'Hygiene and sterilization',
    description:
      'Careful sterilization and hygiene protocols guide every visit.',
    icon: 'ShieldCheck',
  },
  {
    id: 'transparency',
    title: 'Transparent communication',
    description:
      'Understand your options, images, and expected costs.',
    icon: 'MessageSquareText',
  },
  {
    id: 'comfort',
    title: 'Comfortable treatment experience',
    description:
      'A calm pace and gentle care help you feel at ease.',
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

export const OPENING_HOURS = [
  { days: 'Sunday–Thursday', hours: '8:30 AM–6:00 PM' },
  { days: 'Friday', hours: '9:00 AM–2:00 PM' },
  { days: 'Saturday', hours: 'Closed' },
];
