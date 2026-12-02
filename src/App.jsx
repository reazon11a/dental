import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { CallbackSection } from './components/CallbackSection';
import { ContactSection } from './components/ContactSection';
import { DentistsSection } from './components/DentistsSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { TrustStrip } from './components/TrustStrip';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

const OBSERVED_SECTIONS = ['home', 'about', 'treatments', 'dentists', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedTreatment, setSelectedTreatment] = useState('');

  useEffect(() => {
    const sections = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream text-charcoal">
        <Navbar activeSection={activeSection} />

        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <TrustStrip />
          <AboutSection />
          <TreatmentsSection onSelectTreatment={setSelectedTreatment} />
          <WhyChooseUsSection />
          <DentistsSection />
          <AppointmentSection
            selectedTreatment={selectedTreatment}
            onTreatmentChange={setSelectedTreatment}
          />
          <CallbackSection />
          <TestimonialsSection />
          <ContactSection />
        </main>

        <Footer onSelectTreatment={setSelectedTreatment} />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}

export default App;
