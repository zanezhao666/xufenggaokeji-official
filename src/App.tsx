import { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import AboutSection from './components/AboutSection';
import BusinessSection from './components/BusinessSection';
import HonorsSection from './components/HonorsSection';
import NewsSection from './components/NewsSection';
import PartnersSection from './components/PartnersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Intersection Observer for fade-in-up animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.fade-in-up');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <HeroBanner />
      <AboutSection />
      <BusinessSection />
      <HonorsSection />
      <NewsSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
