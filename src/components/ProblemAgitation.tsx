import { AlertCircle, Clock, TrendingDown } from 'lucide-react';

function ProblemAgitation() {
  const problems = [
    {
      icon: AlertCircle,
      title: "Vaša Spletna Stran Ne Prinaša Strank.",
      description: "Vsak dan izgubljate potencialne stranke zaradi konkurentov z boljšimi, hitrejšimi in optimiziranimi spletnimi stranmi.",
      image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: Clock,
      title: "Vaše Podjetje Vsak Dan Izgublja Ure pri Opravilih, ki jih je Mogoče Avtomatizirati.",
      description: "Ročna opravila izčrpavajo čas in energijo vaše ekipe—opravila, ki bi lahko bila takoj avtomatizirana.",
      image: "https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      icon: TrendingDown,
      title: "Vaša Konkurenca se Hitreje Premika z Avtomatizacijo—Ali Vi?",
      description: "Medtem ko ste obtičali z zastarelimi procesi, se drugi razvijajo s pametno avtomatizacijo.",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800/40 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="problem-card group bg-[#1a1a1a] rounded-lg border border-gray-800 overflow-hidden hover:border-[#60A5FA]/50 transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={problem.image}
                  alt={problem.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <problem.icon className="w-12 h-12 text-[#60A5FA] drop-shadow-lg transition-transform duration-500 group-hover:scale-110" strokeWidth={2} />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight leading-snug">
                  {problem.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-normal text-sm">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProblemAgitation;
