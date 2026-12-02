import aboutConsultationImg from '../assets/images/about-consultation.webp';
import dentist1Img from '../assets/images/dentist-1.webp';
import dentist2Img from '../assets/images/dentist-2.webp';
import dentist3Img from '../assets/images/dentist-3.webp';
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
  { label: 'Our Dentists', href: '#dentists' },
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
      'Thorough oral examinations, digital X-rays, tooth-colored fillings, and preventive guidance for every stage of life.',
    fullDescription:
      'Routine checkups are the foundation of lasting oral health. We take time to examine your teeth, gums, and bite carefully using low-radiation digital imaging, catching small concerns early and building a clear, conservative care plan.',
    highlights: [
      'Comprehensive oral exams & digital diagnostics',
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
      'Safe, enamel-friendly brightening treatments calibrated to lift surface stains without unnecessary sensitivity.',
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
      'Biocompatible titanium and ceramic restorations engineered to restore natural chewing comfort and stability.',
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
      'Gentle endodontic therapy designed to relieve discomfort, eliminate infection, and preserve your natural tooth.',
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
      'Clear aligners and modern ceramic or metal braces to gently align teeth and balance your bite.',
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
      'Minimally invasive veneers, composite bonding, and smile refinements crafted for subtle, natural harmony.',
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
      'Gentle ultrasonic scaling and polishing to remove plaque, tartar, and surface staining while protecting gums.',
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
      'Careful, atraumatic extractions—including wisdom teeth—with attentive pain management and clear recovery care.',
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
      'We listen before we examine. Every visit begins with your comfort, goals, and questions at the center.',
    icon: 'HeartHandshake',
  },
  {
    id: 'modern-equipment',
    title: 'Modern equipment',
    description:
      'Digital intraoral scanners and low-dose 3D imaging replace guesswork and uncomfortable traditional impressions.',
    icon: 'Cpu',
  },
  {
    id: 'hygiene',
    title: 'Hygiene and sterilization',
    description:
      'Hospital-grade autoclave sterilization, single-use disposables, and clean-air filtration protect every patient.',
    icon: 'ShieldCheck',
  },
  {
    id: 'transparency',
    title: 'Transparent communication',
    description:
      'Clear treatment options, visual X-ray walkthroughs, and upfront fee estimates with zero surprise recommendations.',
    icon: 'MessageSquareText',
  },
  {
    id: 'comfort',
    title: 'Comfortable treatment experience',
    description:
      'Warm lighting, unhurried pacing, and gentle numbing techniques help even anxious patients relax.',
    icon: 'Feather',
  },
];

// Placeholder dentist profiles designed for effortless replacement by the clinic owner.
export const DENTISTS = [
  {
    id: 'dentist-1',
    name: 'Dr. Elena Rostova',
    designation: 'Lead General & Cosmetic Dentist',
    qualifications: '[Placeholder: DDS, University Dental School]',
    specialization: 'Preventive Care, Minimal-Prep Veneers & Restorative Dentistry',
    bio: 'Focuses on conservative, enamel-preserving treatments and calm communication for patients who appreciate unhurried care.',
    image: dentist1Img,
    imageAlt: 'Portrait of Dr. Elena Rostova in teal clinical scrubs',
  },
  {
    id: 'dentist-2',
    name: 'Dr. Aarav Mehta',
    designation: 'Implant & Endodontic Clinician',
    qualifications: '[Placeholder: DMD, Residency in Oral Surgery & Endodontics]',
    specialization: 'Dental Implants, Root Canal Therapy & Gentle Extractions',
    bio: 'Combines 3D digital planning with meticulous pain management to make complex restorative procedures straightforward.',
    image: dentist2Img,
    imageAlt: 'Portrait of Dr. Aarav Mehta in a white clinical coat',
  },
  {
    id: 'dentist-3',
    name: 'Dr. Claire Alvarez',
    designation: 'Orthodontics & Preventive Specialist',
    qualifications: '[Placeholder: DDS, MS in Orthodontics]',
    specialization: 'Clear Aligners, Ceramic Braces & Bite Harmony',
    bio: 'Designs individualized orthodontic plans for teens and adults, balancing healthy jaw function with natural smile esthetics.',
    image: dentist3Img,
    imageAlt: 'Portrait of Dr. Claire Alvarez smiling in a white lab coat',
  },
];

// Sample placeholder testimonials for the clinic owner to replace with genuine patient feedback.
export const TESTIMONIALS = [
  {
    id: 'testimonial-1',
    quote:
      'From the quiet waiting space to the way every X-ray was explained on screen, I never felt rushed. It was the calmest dental appointment I have ever had.',
    author: 'Sample Patient — Maya L.',
    treatment: 'General Checkup & Cleaning',
  },
  {
    id: 'testimonial-2',
    quote:
      'I had put off fixing a chipped front tooth for years out of nervousness. The team walked me through every option honestly and the final result looks completely natural.',
    author: 'Sample Patient — Daniel K.',
    treatment: 'Cosmetic Bonding',
  },
  {
    id: 'testimonial-3',
    quote:
      'Booking was simple, pricing was shared clearly up front, and the hygienist checked in throughout my scaling to make sure I stayed comfortable.',
    author: 'Sample Patient — Priya S.',
    treatment: 'Dental Hygiene & Whitening',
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
  { days: 'Monday – Friday', hours: '8:30 AM – 6:00 PM' },
  { days: 'Saturday', hours: '9:00 AM – 2:00 PM' },
  { days: 'Sunday', hours: 'Closed' },
];
