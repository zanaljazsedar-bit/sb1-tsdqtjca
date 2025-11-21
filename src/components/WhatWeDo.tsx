import { Code2, Cpu, Bot } from 'lucide-react';

function WhatWeDo() {
  const features = [
    {
      icon: Code2,
      title: 'Ustvarjanje Spletnih Strani',
      description: 'Avtomatizirano razvijanje, oblikovalni sistemi, front-end + back-end generacija.',
    },
    {
      icon: Cpu,
      title: 'Avtomatizacija Poslovnih Procesov',
      description: 'Avtomatizacija delovnih tokov, CRM sistemov, operativnih nalog, poročanja in odzivanja.',
    },
    {
      icon: Bot,
      title: 'Integracije Klepetalnic',
      description: 'Klepetalnice, agenti, avtomatizacija storitev za stranke, prilagojeni podatkovni nizi in usposabljanje.',
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#1a1a1a]">
      <div className="max-w-[1400px] mx-auto px-8">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
          Avtomatizacija in Inteligenca
        </h2>
        <div className="h-[1px] w-32 bg-[#60A5FA] mb-20" />

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card group border border-gray-800 bg-[#0f0f0f] p-10 hover:border-gray-400 transition-all duration-500 hover:shadow-2xl shadow-black/30 rounded-lg"
            >
              <div className="mb-6 relative">
                <feature.icon className="w-12 h-12 text-white transition-transform duration-500 group-hover:scale-110" strokeWidth={1.5} />
                <div className="absolute inset-0 bg-blue-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-white/70 leading-relaxed font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatWeDo;
