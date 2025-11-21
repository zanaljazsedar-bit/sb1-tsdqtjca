import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import ProblemAgitation from './components/ProblemAgitation';
import Solution from './components/Solution';
import Results from './components/Results';
import Packages from './components/Packages';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] relative overflow-hidden">
      {/* Vertical grid lines */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="h-full w-full grid grid-cols-12 gap-0">
          {[...Array(13)].map((_, i) => (
            <div key={i} className="border-r border-gray-200/40" />
          ))}
        </div>
      </div>

      {/* Scanline effect */}
      <div className="scanline" />

      {/* Main content */}
      <div className="relative z-10">
        <Header />
        <Hero mousePosition={mousePosition} />
        <Partners />
        <ProblemAgitation />
        <Solution />
        <Results />
        <Packages />
        <WhyChooseUs />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}

export default App;
