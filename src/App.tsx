import React, { Suspense, lazy, useState, useEffect } from 'react';
import { SITE_IMAGES } from './config/siteContent';
import { preloadImagesInIdle } from './utils/imagePreloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ServicesSection } from './components/ServicesSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ProjectsGallery } from './components/ProjectsGallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { SisterConcernSection } from './components/SisterConcernSection';
import { SafetyQualitySection } from './components/SafetyQualitySection';
import { MissionVisionSection } from './components/MissionVisionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

const QuoteEstimatorModal = lazy(() =>
  import('./components/QuoteEstimatorModal').then((m) => ({ default: m.QuoteEstimatorModal }))
);
const BrochureModal = lazy(() =>
  import('./components/BrochureModal').then((m) => ({ default: m.BrochureModal }))
);
const CareersModal = lazy(() =>
  import('./components/CareersModal').then((m) => ({ default: m.CareersModal }))
);

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isCareersOpen, setIsCareersOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledIndustry, setPrefilledIndustry] = useState<string>('');

  useEffect(() => {
    const urlsToWarm = [
      SITE_IMAGES.about.url,
      SITE_IMAGES.sisterConcern.url,
      ...Object.values(SITE_IMAGES.services).map((item) => item.url),
      ...Object.values(SITE_IMAGES.industries).map((item) => item.url),
      ...SITE_IMAGES.projects.map((proj) => proj.image),
    ];
    return preloadImagesInIdle(urlsToWarm);
  }, []);

  const handleOpenQuote = (serviceName?: string, industryName?: string) => {
    if (serviceName) setPrefilledService(serviceName);
    if (industryName) setPrefilledIndustry(industryName);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#E0E5EC] text-[#3D4852] font-sans antialiased selection:bg-[#FF434F] selection:text-white">
      {/* Header & Sticky Navigation */}
      <Navbar
        onOpenQuote={() => handleOpenQuote()}
        onOpenBrochure={() => setIsBrochureOpen(true)}
      />

      {/* Main Content Flow */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenQuote={() => handleOpenQuote()}
          onOpenBrochure={() => setIsBrochureOpen(true)}
        />

        {/* 2. About Section */}
        <AboutSection />

        {/* 3. Services Section */}
        <ServicesSection onOpenQuote={(service) => handleOpenQuote(service)} />

        {/* 4. Industries We Serve */}
        <IndustriesSection onOpenQuote={(industry) => handleOpenQuote(undefined, industry)} />

        {/* 5. Our Expertise */}
        <ExpertiseSection />

        {/* 6. Projects / Our Work */}
        <ProjectsGallery onOpenQuote={(proj) => handleOpenQuote(proj)} />

        {/* 7. Why Choose Us */}
        <WhyChooseUs />

        {/* 8. Sister Concern (Brenco Engineering Equipments) */}
        <SisterConcernSection />

        {/* 9. Safety & Quality */}
        <SafetyQualitySection />

        {/* 10. Mission & Vision */}
        <MissionVisionSection />

        {/* 11. Contact & Lead Generation */}
        <ContactSection onOpenQuote={() => handleOpenQuote()} />
      </main>

      {/* Footer */}
      <Footer
        onOpenQuote={() => handleOpenQuote()}
        onOpenBrochure={() => setIsBrochureOpen(true)}
        onOpenCareers={() => setIsCareersOpen(true)}
      />

      {/* Floating Tactical Actions (WhatsApp & Back-to-Top) */}
      <FloatingActions onOpenQuote={() => handleOpenQuote()} />

      {/* Interactive Modals (Loaded On-Demand) */}
      {isQuoteOpen && (
        <Suspense fallback={null}>
          <QuoteEstimatorModal
            isOpen={isQuoteOpen}
            onClose={() => {
              setIsQuoteOpen(false);
              setPrefilledService('');
              setPrefilledIndustry('');
            }}
            prefilledService={prefilledService}
            prefilledIndustry={prefilledIndustry}
          />
        </Suspense>
      )}

      {isBrochureOpen && (
        <Suspense fallback={null}>
          <BrochureModal
            isOpen={isBrochureOpen}
            onClose={() => setIsBrochureOpen(false)}
          />
        </Suspense>
      )}

      {isCareersOpen && (
        <Suspense fallback={null}>
          <CareersModal
            isOpen={isCareersOpen}
            onClose={() => setIsCareersOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
