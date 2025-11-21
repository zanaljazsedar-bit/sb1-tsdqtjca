import { Globe, Zap } from 'lucide-react';

function Solution() {
  const services = [
    {
      icon: Globe,
      title: "Oblikovanje in Ustvarjanje Spletnih Strani",
      miniHeadline: "Vaša Spletna Stran naj Prodaja Namesto Vas.",
      features: [
        "Bliskovito hitro nalaganje",
        "Zasnova visoke konverzije",
        "Moderna, čista, futuristična razporeditev",
        "Pripravljena za SEO",
        "Integrirane analitike",
      ],
    },
    {
      icon: Zap,
      title: "Avtomatizacije in Integracije Klepetalnic",
      miniHeadline: "Avtomatizirajte 80% vaših poslovnih operacij.",
      features: [
        "Klepetalni robot za pomoč strankam",
        "Sistemi za kvalifikacijo potencialnih strank",
        "Avtomatizirani poteki rezervacij",
        "CRM integracija",
        "Pametna avtomatizacija e-pošte/SMS-ov z agenti",
      ],
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Gradimo Spletne Strani, ki Konvertirajo, in Avtomatizacije, ki Se Razvijajo.
          </h2>
          <div className="h-[1px] w-32 bg-[#60A5FA] mx-auto mt-8" />
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#60A5FA]/20 to-transparent blur-2xl group-hover:blur-3xl transition-all duration-500" />
                  <div className="relative border border-gray-700 bg-[#1a1a1a] shadow-lg shadow-black/20 aspect-square flex items-center justify-center overflow-hidden rounded-lg">
                    {index === 0 ? (
                      <img
                        src="/image.png"
                        alt="Web Design"
                        className="w-full h-full object-cover"
                      />
                    ) : index === 1 ? (
                      <img
                        src="/image copy.png"
                        alt="AI Automation"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <service.icon className="w-32 h-32 text-gray-300" strokeWidth={1} />
                    )}
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-xl text-[#60A5FA] font-light mb-8 italic">
                  {service.miniHeadline}
                </p>
                <ul className="space-y-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-[#60A5FA] rounded-full mt-2.5 flex-shrink-0" />
                      <span className="text-gray-400 leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Solution;
