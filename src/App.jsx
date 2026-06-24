import React, { useState, useEffect } from 'react';
import {
  Navbar,
  Footer,
  ScrollToTop,
  WhatsAppButton,
  Loader,
} from './components';
import {
  HeroSection,
  ServiceChoiceSection,
  FiscalServicesSection,
  ITServicesSection,
  WhyChooseSection,
  ProcessSection,
  TestimonialsSection,
  FAQSection,
  ContactSection,
} from './sections';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-dark-900 text-white">
      {/* Loader */}
      <Loader isLoading={isLoading} />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative">
        {/* Hero Section */}
        <HeroSection />

        {/* Service Choice Section */}
        <ServiceChoiceSection />

        {/* Fiscal Services Section */}
        <FiscalServicesSection />

        {/* IT Services Section */}
        <ITServicesSection />

        {/* Why Choose Section */}
        <WhyChooseSection />

        {/* Process Section */}
        <ProcessSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* FAQ Section */}
        <FAQSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Buttons */}
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}

export default App;
