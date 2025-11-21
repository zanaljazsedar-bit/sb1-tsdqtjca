import { Rocket, Sparkles, Zap } from 'lucide-react';

function Packages() {
  const packages = [
    {
      icon: Rocket,
      name: "Začetniška Spletna Stran",
      subtitle: "Basic Website (1–3 strani)",
      price: "€400 – €1.500",
      description: "Za osnovne predstavitvene strani, nove projekte in manjša podjetja.",
      features: [
        "Z AI zasnovana spletna stran",
        "Optimizirana za mobilne naprave",
        "Osnovna analitika",
        "Standardna namestitev gostovanja",
      ],
      cta: "Kontaktiraj",
      popular: false,
    },
    {
      icon: Sparkles,
      name: "Spletna Stran + Integracija AI Klepetalnice",
      subtitle: "Starter AI Website Package",
      price: "€1.000 – €2.500",
      description: "Spletna stran (osnovna) + osnovni chatbot",
      badge: "Najbolj Priljubljeno",
      features: [
        "Vse iz Začetniškega Paketa",
        "AI klepetalni robot in zajem potencialnih strank",
        "Avtomatizirano sledenje",
        "CRM sinhronizacija",
        "Optimizacija konverzij",
      ],
      cta: "Kontaktiraj",
      popular: true,
    },
    {
      icon: Zap,
      name: "Integracija AI Klepetalnice",
      subtitle: "Basic AI Chatbot (FAQ in zajem leadov)",
      price: "€300 – €800",
      description: "Za osnovno pomoč na strani + zbiranje kontaktov.",
      features: [
        "AI klepetalni robot 24/7",
        "Avtomatsko odgovarjanje strankam",
        "Zajem potencialnih strank",
        "Integracija v obstoječo spletno stran",
        "Prilagodljiva osebnost bota",
      ],
      cta: "Kontaktiraj",
      popular: false,
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#1a1a1a]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-8 font-semibold">
            Storitveni Paketi
          </h2>
          <p className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Izberite Vašo Pot do Rasti
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`package-card relative border ${
                pkg.popular
                  ? 'border-[#60A5FA] bg-[#1a1a1a] shadow-2xl shadow-black/30'
                  : 'border-gray-800 bg-[#0f0f0f]'
              } p-8 transition-all duration-500 hover:border-gray-400 hover:shadow-2xl rounded-lg`}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#60A5FA] text-black text-xs tracking-wider font-medium rounded">
                  {pkg.badge}
                </div>
              )}

              <div className="mb-8">
                <pkg.icon className="w-10 h-10 text-white mb-6" strokeWidth={1.5} />
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
                  {pkg.name}
                </h3>
                {'subtitle' in pkg && (
                  <p className="text-sm font-medium text-white/70 mb-3">
                    {pkg.subtitle}
                  </p>
                )}
                {'price' in pkg && (
                  <p className="text-xl font-bold text-white mb-2">
                    {pkg.price}
                  </p>
                )}
                {'description' in pkg && (
                  <p className="text-xs text-white/60 leading-relaxed">
                    {pkg.description}
                  </p>
                )}
              </div>

              <ul className="space-y-4 mb-10">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm text-white/70 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="/contact.html"
                className={`block w-full py-4 px-6 border-2 font-medium tracking-wide transition-all duration-300 text-center rounded ${
                  pkg.popular
                    ? 'border-[#60A5FA] bg-[#60A5FA] text-black hover:bg-transparent hover:text-white'
                    : 'border-[#60A5FA] bg-transparent text-white hover:bg-[#60A5FA] hover:text-black'
                }`}
              >
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packages;
