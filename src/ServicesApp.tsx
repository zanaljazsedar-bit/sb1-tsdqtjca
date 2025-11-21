import { useState, useEffect } from 'react';
import Header from './components/Header';
import ServicesPage from './pages/ServicesPage';
import Footer from './components/Footer';

function ServicesApp() {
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
        <ServicesPage />
        <Footer />
      </div>

      {/* Mouse follower */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-blue-500/5 rounded-full blur-3xl transition-all duration-300"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
      </div>
    </div>
  );
}

export default ServicesApp;
