import { Quote } from 'lucide-react';

function Testimonials() {
  const testimonials = [
    {
      name: "Sara Novak",
      role: "Izvršna direktorica, TechFlow Solutions",
      quote: "Naš AI klepetalni robot je avtomatiziral 70% povpraševanj strank—takoj smo razširili podporo strankam brez najemanja dodatnega osebja.",
    },
    {
      name: "Janez Horvat",
      role: "Ustanovitelj, GrowthLabs",
      quote: "Spletna stran, ki so jo zgradili, je konvertirala 3x bolje kot naša stara. V 60 dneh smo opazili ogromno povečanje kvalificiranih potencialnih strank.",
    },
    {
      name: "Ana Kovač",
      role: "Direktorica operacij, CloudSync",
      quote: "Njihov avtomatizacijski sistem nam je prihranil 20+ ur na teden. Naloge, ki so prej trajale dneve, se zdaj zgodijo samodejno—neverjetno je.",
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-8 font-semibold">
            Zgodbe o Uspehu Strank
          </h2>
          <p className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Pravi Rezultati, Pravi Ljudje
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card group relative border border-gray-800 bg-[#1a1a1a] shadow-lg shadow-black/10 p-8 hover:border-gray-400 hover:shadow-2xl shadow-black/30 transition-all duration-500 rounded-lg"
            >
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <Quote className="w-8 h-8 text-white/30 mb-6" strokeWidth={1.5} />

              <p className="text-white/80 leading-relaxed mb-8 font-light italic">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-gray-800 pt-6">
                <p className="text-white font-medium tracking-tight">{testimonial.name}</p>
                <p className="text-xs text-white/60 mt-1 tracking-wide">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
