import { Brain, Cog, Zap, Sparkles } from 'lucide-react';

function WhyChooseUs() {
  const reasons = [
    {
      icon: Brain,
      title: "Filozofija Oblikovanja z AI na Prvem Mestu",
      description: "Oblikujemo spletne strani, ki konvertirajo, ne le lepo izgledajo.",
    },
    {
      icon: Cog,
      title: "Specialisti za Popolno Avtomatizacijo",
      description: "Brez težav integriramo AI agente v vaše poslovanje.",
    },
    {
      icon: Zap,
      title: "Hitrost Izvedbe",
      description: "Spletne strani dostavljene 4x hitreje kot pri tradicionalnih agencijah.",
    },
    {
      icon: Sparkles,
      title: "Najsodobnejši Nevro-Tehnični Dizajn",
      description: "Moderen, futurističen vizualni jezik, navdihnjen s prihajajočimi AI laboratoriji.",
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Zakaj Izbrati Nas
          </h2>
          <div className="h-[1px] w-32 bg-[#60A5FA] mx-auto mt-8" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="why-card group text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-gray-700 bg-[#1a1a1a] shadow-md shadow-black/10 transition-all duration-500 group-hover:border-gray-400 group-hover:shadow-lg shadow-black/20 rounded-lg">
                <reason.icon className="w-8 h-8 text-white/70 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3 tracking-tight">
                {reason.title}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed font-light">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
