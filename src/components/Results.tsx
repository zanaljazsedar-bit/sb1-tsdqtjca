import { TrendingUp, Clock, BarChart } from 'lucide-react';

function Results() {
  const stats = [
    {
      icon: TrendingUp,
      stat: "+57%",
      label: "Več potencialnih strank iz spletnih strani z AI",
    },
    {
      icon: Clock,
      stat: "14+",
      label: "Ur na teden prihranjenih z avtomatizacijami",
    },
    {
      icon: BarChart,
      stat: "2.4x",
      label: "Povrprečna rast konverzij spletnih strani",
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-8 font-semibold">
            Rezultati in Transformacija
          </h2>
          <p className="text-3xl md:text-4xl font-light text-white leading-relaxed max-w-[900px] mx-auto">
            Naše stranke prešle iz <span className="font-bold">preobremenjenosti</span>… v <span className="font-bold">avtomatizirano, predvidljivo in razvijajoče se podjetje.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mt-20">
          {stats.map((item, index) => (
            <div
              key={index}
              className="stats-card text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-gray-700 bg-[#1a1a1a] shadow-md shadow-black/10 transition-all duration-500 group-hover:border-gray-400 group-hover:shadow-lg shadow-black/20 rounded-lg">
                <item.icon className="w-8 h-8 text-white/70" strokeWidth={1.5} />
              </div>
              <div className="text-6xl md:text-7xl font-bold text-white mb-4 tracking-tight">
                {item.stat}
              </div>
              <p className="text-base text-white/70 leading-relaxed font-light">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Results;
