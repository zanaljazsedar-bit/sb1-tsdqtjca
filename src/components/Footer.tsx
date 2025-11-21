import { Mail, Linkedin, Twitter, Github } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative border-t border-gray-800/40 bg-[#1a1a1a]/20 py-16">
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white/40 pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <h3 className="text-xs tracking-[0.3em] text-white font-medium mb-4">
              SEDAUTOMATION
            </h3>
            <p className="text-xs text-white/60 leading-relaxed font-light">
              AI Spletne Strani in Avtomatizacijski Sistemi
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-white/60 uppercase mb-4">
              Storitve
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li className="hover:text-white transition-colors duration-200 cursor-pointer footer-link">Oblikovanje AI Spletnih Strani</li>
              <li className="hover:text-white transition-colors duration-200 cursor-pointer footer-link">AI Avtomatizacije</li>
              <li className="hover:text-white transition-colors duration-200 cursor-pointer footer-link">Integracija AI Klepetalnic</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-white/60 uppercase mb-4">
              Podjetje
            </h4>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li className="hover:text-white transition-colors duration-200 cursor-pointer footer-link">O Nas</li>
              <li className="hover:text-white transition-colors duration-200 cursor-pointer footer-link">Studije Primerov</li>
              <li className="hover:text-white transition-colors duration-200 cursor-pointer footer-link">Kontakt</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-white/60 uppercase mb-4">
              Povezava
            </h4>
            <div className="flex gap-4">
              <Mail className="footer-icon w-5 h-5 text-white/70 hover:text-white transition-all duration-200 cursor-pointer" strokeWidth={1.5} />
              <Linkedin className="footer-icon w-5 h-5 text-white/70 hover:text-white transition-all duration-200 cursor-pointer" strokeWidth={1.5} />
              <Twitter className="footer-icon w-5 h-5 text-white/70 hover:text-white transition-all duration-200 cursor-pointer" strokeWidth={1.5} />
              <Github className="footer-icon w-5 h-5 text-white/70 hover:text-white transition-all duration-200 cursor-pointer" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800/40 pt-8">
          <p className="text-[10px] text-white/40 tracking-[0.2em] text-center">
            USTVARJANJE SPLETNIH STRANI IN OBLIKOVANJE SEDAUTOMATION — AI SPLETNE STRANI IN AVTOMATIZACIJSKI SISTEMI
          </p>
          <p className="text-[10px] text-white/30 tracking-[0.2em] text-center mt-4">
            © 2025 VSE PRAVICE PRIDRŽANE
          </p>
        </div>
      </div>

      <div className="glitch-line mt-8" />
    </footer>
  );
}

export default Footer;
