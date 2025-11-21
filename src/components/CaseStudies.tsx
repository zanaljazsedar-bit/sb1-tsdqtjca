import { TrendingUp, Clock, DollarSign } from 'lucide-react';

function CaseStudies() {
  const results = [
    {
      icon: TrendingUp,
      metric: '340%',
      label: 'Increase in Lead Generation',
      description: 'Automated funnel system for SaaS client',
    },
    {
      icon: Clock,
      metric: '87%',
      label: 'Time Saved on Operations',
      description: 'Business process automation for logistics company',
    },
    {
      icon: DollarSign,
      metric: '$2.4M',
      label: 'Additional Revenue Generated',
      description: 'AI-powered personalization for e-commerce',
    },
  ];

  return (
    <section className="py-32 border-t border-gray-800 bg-[#0f0f0f]">
      <div className="max-w-[1400px] mx-auto px-8">
        <h2 className="text-xs tracking-[0.3em] text-white/60 uppercase mb-12 font-semibold">
          Results & Impact
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {results.map((result, index) => (
            <div
              key={index}
              className="result-card group border-l-2 border-gray-700 pl-8 py-6 hover:border-[#60A5FA] transition-all duration-500"
            >
              <result.icon className="w-8 h-8 text-white/60 mb-6 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
              <div className="text-5xl font-bold text-white mb-3 tracking-tight">
                {result.metric}
              </div>
              <div className="text-sm font-medium text-white mb-2 tracking-wide">
                {result.label}
              </div>
              <div className="text-xs text-white/60 leading-relaxed font-light">
                {result.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;
