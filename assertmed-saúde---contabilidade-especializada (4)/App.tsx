import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import BentoGrid from './components/BentoGrid';
import PricingPreview from './components/PricingPreview';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import EquiparacaoPage from './components/EquiparacaoPage';
import ContactPage from './components/ContactPage';
import ServiceDetailPage from './components/ServiceDetailPage';
import SolutionsPage from './components/SolutionsPage';
import TargetAudiencePage from './components/TargetAudiencePage';
import HospitalSimulationModal from './components/HospitalSimulationModal';
import HealthSocialProof from './components/HealthSocialProof';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'equiparacao' | 'contact' | 'service-detail' | 'solutions' | 'target-audience'>('home');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Check URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceSlug = params.get('service');
    
    if (serviceSlug) {
      setSelectedServiceSlug(serviceSlug);
      setCurrentPage('service-detail');
    }
  }, []);

  const handleNavigateToService = (slug: string) => {
    setSelectedServiceSlug(slug);
    setCurrentPage('service-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToCalculator = () => {
    setCurrentPage('home');
    setTimeout(() => {
      const element = document.querySelector('#contact'); // PricingPreview tem id="contact"
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header 
        onNavigate={(page) => setCurrentPage(page as any)} 
        onOpenService={handleNavigateToService}
      />
      
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero />
            <PricingPreview onNavigate={(page) => {
              setCurrentPage(page as any);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} />
            <Features />
            <HowItWorks />
            <BentoGrid onNavigate={(page) => {
              if (page === 'solutions') {
                setCurrentPage('solutions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }} />
            <Stats />
            <Testimonials />
          </>
        ) : currentPage === 'equiparacao' ? (
          <EquiparacaoPage />
        ) : currentPage === 'contact' ? (
          <ContactPage />
        ) : currentPage === 'service-detail' ? (
          <ServiceDetailPage slug={selectedServiceSlug} />
        ) : currentPage === 'solutions' ? (
          <SolutionsPage onNavigateToService={handleNavigateToService} />
        ) : currentPage === 'target-audience' ? (
          <TargetAudiencePage onNavigateToCalculator={handleNavigateToCalculator} onNavigateToService={handleNavigateToService} />
        ) : (
          <AboutPage />
        )}
      </main>
      
      <Footer />
      <HospitalSimulationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <HealthSocialProof />
    </div>
  );
}

export default App;