import { useState } from 'react';
import BlueprintBackdrop from './components/BlueprintBackdrop';
import ContactSection from './components/ContactSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import { ProjectItem } from './data/agencyData';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('Web');

  const scrollToContact = () => {
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (categoryKey: string) => {
    setPreselectedService(categoryKey);
    scrollToContact();
  };

  const handleRequestSimilar = (category: ProjectItem['category']) => {
    setPreselectedService(category);
    scrollToContact();
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-white flex flex-col">
      <BlueprintBackdrop />

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar onNavigateContact={scrollToContact} />

        <main className="flex-1">
          <Hero onScheduleClick={scrollToContact} />
          <Services onSelectService={handleSelectService} />
          <Portfolio onRequestSimilar={handleRequestSimilar} />
          <FaqSection />
          <ContactSection preselectedService={preselectedService} />
        </main>

        <Footer />
      </div>
    </div>
  );
}
