import React, { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import PageTransition from './components/PageTransition';

// Lazy load below-the-fold components
const VideoShowcase = lazy(() => import('./components/VideoShowcase'));
const FeaturedWork = lazy(() => import('./components/FeaturedWork'));
const Services = lazy(() => import('./components/Services'));
const Pricing = lazy(() => import('./components/Pricing'));
const FAQ = lazy(() => import('./components/FAQ'));
const Contact = lazy(() => import('./components/Contact'));
const Lightbox = lazy(() => import('./components/Lightbox'));

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'work', 'about', 'pricing'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Lightbox Modal */}
      <Suspense fallback={null}>
        <Lightbox />
      </Suspense>

      {/* Abstract Background Mesh */}
      <div className="bg-mesh" aria-hidden="true">
        <div className="blob-3" />
      </div>

      <div className="flex min-h-screen bg-neutral-50/80 dark:bg-neutral-900/90 relative isolate transition-colors duration-300">
        {/* Fixed Sidebar */}
        <Sidebar
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          activeSection={activeSection}
        />

        {/* Main Content Area */}
        <AnimatePresence mode="wait">
          <PageTransition>
            <main className="flex-1 min-w-0 relative 3xl:max-w-[1800px]">
              <Hero />
              <Suspense fallback={null}>
                <VideoShowcase />
                <FeaturedWork />
                <Services />
                <Pricing />
                <FAQ />
                <Contact />
              </Suspense>
            </main>
          </PageTransition>
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
