import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustedTechnologies } from './components/TrustedTechnologies';
import { Services } from './components/Services';
import { WhyCreetadevs } from './components/WhyCreetadevs';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const App: React.FC = () => {
  useEffect(() => {
    // Global ScrollTrigger synchronization
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 250);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000);

    const handleLoadOrResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleLoadOrResize);
    window.addEventListener('load', handleLoadOrResize);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', handleLoadOrResize);
      window.removeEventListener('load', handleLoadOrResize);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FBFBFB] text-[#0F172A] font-sans antialiased selection:bg-[#8C2B32]/15 selection:text-[#8C2B32]">
      {/* Sticky Header */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section with Interactive Three.js 3D Visual */}
        <Hero />

        {/* Horizontal Trusted Technologies Strip */}
        <TrustedTechnologies />

        {/* 7 Services Grid with Hover Effects */}
        <Services />

        {/* Selected Featured Projects (Our Work) */}
        <Projects />

        {/* Why Creetadevs Section (About) with 3D Illustration */}
        <WhyCreetadevs />

        {/* Development Process Timeline */}
        <Process />

        {/* Project Inquiry & Contact Form */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
