import { useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CredentialsStrip } from './components/CredentialsStrip';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import {
  ServicesSection,
  type ProjectFocusOption,
} from './components/ServicesSection';

export default function App() {
  const [selectedFocus, setSelectedFocus] = useState<ProjectFocusOption>(
    'Both Marketing & Web Development',
  );
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSection = (sectionId: string, focusForm = false) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (focusForm) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  };

  const handleSelectFocus = (focus: ProjectFocusOption) => {
    setSelectedFocus(focus);
    scrollToSection('contact', true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header onNavigate={(id) => scrollToSection(id, id === 'contact')} />

      <main id="top" className="flex-1">
        <HeroSection
          onWorkWithMe={() => scrollToSection('contact', true)}
          onExploreExpertise={() => scrollToSection('expertise')}
        />
        <CredentialsStrip />
        <ServicesSection onSelectFocus={handleSelectFocus} />
        <ProcessSection />
        <ContactSection
          selectedFocus={selectedFocus}
          onFocusChange={setSelectedFocus}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onBackToTop={() => scrollToSection('top')} />
    </div>
  );
}
