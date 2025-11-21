import { useEffect, useRef, useState } from 'react';
import { Code, Palette, Zap, MessageSquare, Clock, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

function ServicesPage() {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    Object.keys(sectionRefs.current).forEach((key) => {
      const element = sectionRefs.current[key];
      if (element) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible((prev) => ({ ...prev, [key]: true }));
            }
          },
          { threshold: 0.1 }
        );

        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const setRef = (key: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current[key] = el;
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold text-black mb-6 tracking-tight animate-fade-in">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-black/60 font-light max-w-[800px] mx-auto leading-relaxed">
              Cutting-edge solutions designed to transform your business through intelligent automation and stunning digital experiences.
            </p>
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-float-delayed" />
        </div>
      </section>

      {/* Service 1: Website Creation & Design */}
      <section
        ref={setRef('service1')}
        className={`py-24 border-t border-gray-200/40 transition-all duration-1000 ${
          isVisible.service1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="service-icon-box group relative border border-gray-200/60 bg-white/60 backdrop-blur-sm p-16 aspect-square flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Code className="relative w-32 h-32 text-black/20 group-hover:text-black/30 transition-all duration-500 group-hover:scale-110" strokeWidth={1} />
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="inline-block px-4 py-2 border border-blue-500/30 bg-blue-500/5 text-blue-600 text-xs font-medium tracking-wider uppercase mb-6">
                Service 01
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 tracking-tight">
                Website Creation & Design
              </h2>
              <p className="text-lg text-black/60 leading-relaxed mb-8 font-light">
                Transform your digital presence with stunning, high-performance websites that convert visitors into customers. Our expert team crafts responsive, user-centric designs that elevate your brand and drive results.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-black mb-1">Responsive Design Excellence</h4>
                    <p className="text-sm text-black/60">Pixel-perfect layouts that adapt seamlessly across all devices and screen sizes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-black mb-1">User Experience Optimization</h4>
                    <p className="text-sm text-black/60">Intuitive interfaces designed to maximize engagement and conversions.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-black mb-1">Modern Tech Stack</h4>
                    <p className="text-sm text-black/60">Built with React, TypeScript, Next.js, and cutting-edge frameworks for blazing-fast performance.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-black/50">
                <Palette className="w-5 h-5" />
                <span>HTML5 • CSS3 • React • TypeScript • Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section
        ref={setRef('stats')}
        className={`py-24 bg-white/40 border-y border-gray-200/40 transition-all duration-1000 ${
          isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 border border-gray-200/60 bg-white mb-6">
                <TrendingUp className="w-8 h-8 text-black/70" strokeWidth={1.5} />
              </div>
              <div className="text-6xl font-bold text-black mb-3 counter" data-target="87">
                87%
              </div>
              <p className="text-black/60">Average conversion increase</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 border border-gray-200/60 bg-white mb-6">
                <Zap className="w-8 h-8 text-black/70" strokeWidth={1.5} />
              </div>
              <div className="text-6xl font-bold text-black mb-3 counter" data-target="3">
                3x
              </div>
              <p className="text-black/60">Faster loading times</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 border border-gray-200/60 bg-white mb-6">
                <Clock className="w-8 h-8 text-black/70" strokeWidth={1.5} />
              </div>
              <div className="text-6xl font-bold text-black mb-3 counter" data-target="48">
                48h
              </div>
              <p className="text-black/60">Average delivery time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service 2: AI Automated Chatbots */}
      <section
        ref={setRef('service2')}
        className={`py-24 transition-all duration-1000 ${
          isVisible.service2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-2 border border-green-500/30 bg-green-500/5 text-green-600 text-xs font-medium tracking-wider uppercase mb-6">
                Service 02
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 tracking-tight">
                AI Automated Chatbots
              </h2>
              <p className="text-lg text-black/60 leading-relaxed mb-8 font-light">
                Revolutionize customer engagement with intelligent AI chatbots that work 24/7. Our advanced conversational AI systems handle inquiries, qualify leads, and deliver exceptional customer experiences at scale.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-black mb-1">24/7 Customer Support</h4>
                    <p className="text-sm text-black/60">Never miss an inquiry with round-the-clock automated responses and support.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-black mb-1">Lead Generation & Qualification</h4>
                    <p className="text-sm text-black/60">Automatically capture, qualify, and route leads to your sales team in real-time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-black mb-1">Seamless Integration</h4>
                    <p className="text-sm text-black/60">Connects with your existing CRM, email platforms, and business tools effortlessly.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-black/50">
                <MessageSquare className="w-5 h-5" />
                <span>OpenAI GPT • Natural Language Processing • Machine Learning</span>
              </div>
            </div>

            <div>
              <div className="service-icon-box group relative border border-gray-200/60 bg-white/60 backdrop-blur-sm p-16 aspect-square flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <MessageSquare className="relative w-32 h-32 text-black/20 group-hover:text-black/30 transition-all duration-500 group-hover:scale-110" strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section
        ref={setRef('pricing')}
        className={`py-24 bg-white/20 border-y border-gray-200/40 transition-all duration-1000 ${
          isVisible.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">
              Flexible Pricing Options
            </h2>
            <p className="text-lg text-black/60 font-light">
              Choose the package that fits your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="pricing-card border border-gray-200/60 bg-white/60 backdrop-blur-sm p-8 hover:border-black/40 hover:shadow-xl transition-all duration-500">
              <div className="text-xs tracking-wider uppercase text-black/60 mb-4">Starter</div>
              <div className="text-4xl font-bold text-black mb-6">
                $2,499
                <span className="text-lg font-normal text-black/50">/project</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  5-page responsive website
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Mobile optimization
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Basic SEO setup
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Contact form integration
                </li>
              </ul>
              <button className="w-full py-4 border-2 border-black bg-transparent text-black font-medium hover:bg-black hover:text-white transition-all duration-300">
                Get Started
              </button>
            </div>

            <div className="pricing-card relative border-2 border-black bg-white/80 backdrop-blur-sm p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-white text-xs tracking-wider">
                MOST POPULAR
              </div>
              <div className="text-xs tracking-wider uppercase text-black/60 mb-4">Professional</div>
              <div className="text-4xl font-bold text-black mb-6">
                $4,999
                <span className="text-lg font-normal text-black/50">/project</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Everything in Starter
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  AI chatbot integration
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Custom animations
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  CRM integration
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Advanced analytics
                </li>
              </ul>
              <button className="w-full py-4 border-2 border-black bg-black text-white font-medium hover:bg-transparent hover:text-black transition-all duration-300">
                Get Started
              </button>
            </div>

            <div className="pricing-card border border-gray-200/60 bg-white/60 backdrop-blur-sm p-8 hover:border-black/40 hover:shadow-xl transition-all duration-500">
              <div className="text-xs tracking-wider uppercase text-black/60 mb-4">Enterprise</div>
              <div className="text-4xl font-bold text-black mb-6">
                Custom
                <span className="text-lg font-normal text-black/50"></span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Everything in Professional
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Custom AI workflows
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Multi-platform integration
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  Dedicated support
                </li>
                <li className="flex items-center gap-2 text-sm text-black/70">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" />
                  White-label options
                </li>
              </ul>
              <button className="w-full py-4 border-2 border-black bg-transparent text-black font-medium hover:bg-black hover:text-white transition-all duration-300">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 border-t border-gray-200/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

        <div className="relative max-w-[1000px] mx-auto px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-6 tracking-tight">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-black/60 font-light mb-12 max-w-[700px] mx-auto">
            Let's discuss how our services can help you achieve your digital goals. Get a free consultation today.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button className="group px-10 py-5 border-2 border-black bg-black text-white font-medium tracking-wide hover:bg-transparent hover:text-black transition-all duration-300 flex items-center gap-3">
              Schedule a Call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="px-10 py-5 border border-gray-300 bg-transparent text-black font-light tracking-wide hover:border-black transition-all duration-300">
              View Our Work
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-black/60">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Free consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>No commitment required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Fast turnaround</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
