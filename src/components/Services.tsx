import { Zap, Target, ShoppingCart, Mail, Users, Puzzle } from 'lucide-react';

function Services() {
  const services = [
    { icon: Zap, title: 'Avtomatizirani Lijaki' },
    { icon: Target, title: 'Sistemi za Generiranje Potencialnih Strank' },
    { icon: ShoppingCart, title: 'Avtomatizacija E-trgovine' },
    { icon: Mail, title: 'Avtonomni Agenti za E-pošto in SMS' },
    { icon: Users, title: 'Personalizacija Spletnih Strani' },
    { icon: Puzzle, title: 'Integracija v Obstoječo Programsko Opremo' },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#1a1a1a]">
      <div className="max-w-[1400px] mx-auto px-8">
        <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-12 font-semibold">
          Services Breakdown
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-item group border border-gray-800 p-8 hover:border-gray-400 transition-all duration-300 bg-[#0f0f0f] hover:shadow-lg shadow-black/20 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <service.icon className="w-6 h-6 text-white/60 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                <h3 className="text-base font-medium text-white tracking-tight">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
