import { useEffect, useRef } from 'react';
import { ArrowRight, Star, TrendingUp, Users, Zap } from 'lucide-react';

const stats = [
  { value: '3×', label: 'More Bookings' },
  { value: '72h', label: 'Delivery Time' },
  { value: '100%', label: 'Mobile Ready' },
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.section-transition');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#080808]"
    >
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-purple-600/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] bg-blue-600/6 rounded-full blur-3xl pointer-events-none" />

      {/* Floating accent dots */}
      <div className="absolute top-32 right-20 w-2 h-2 bg-indigo-400/60 rounded-full animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute top-48 right-40 w-1 h-1 bg-purple-400/60 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-40 left-20 w-2 h-2 bg-blue-400/40 rounded-full animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="section-transition inline-flex items-center gap-2 tag-badge px-4 py-2 rounded-full text-xs font-medium text-indigo-300 mb-8">
              <Zap size={12} className="text-indigo-400" />
              Digital Growth Agency for Local Businesses
            </div>

            {/* Headline */}
            <h1 className="section-transition font-display text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-6 delay-100">
              We Build Websites That{' '}
              <span className="gradient-text">Bring You Customers</span>
            </h1>

            {/* Subheadline */}
            <p className="section-transition text-lg text-white/50 leading-relaxed max-w-xl mb-10 delay-200">
              Not just a pretty website — a complete digital system that turns visitors into bookings, reduces missed calls, and grows your revenue automatically.
            </p>

            {/* CTAs */}
            <div className="section-transition flex flex-col sm:flex-row gap-4 mb-14 delay-300">
              <a
                href="#contact"
                className="btn-primary px-8 py-4 rounded-full text-base font-semibold text-white flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/25"
              >
                <span className="flex items-center gap-2">
                  Get More Clients <ArrowRight size={18} />
                </span>
              </a>
              <a
                href="#portfolio"
                className="px-8 py-4 rounded-full text-base font-medium text-white/70 border border-white/10 hover:border-white/20 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                View Our Work
              </a>
            </div>

            {/* Stats */}
            <div className="section-transition flex gap-8 delay-400">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="stat-number text-3xl font-bold font-display">{stat.value}</span>
                  <span className="text-white/40 text-xs mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="section-transition relative delay-200 hidden lg:flex items-center justify-center">
            {/* Main dashboard card */}
            <div className="relative w-full max-w-lg">
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl scale-110" />
              
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl animate-float" style={{ animationDuration: '6s' }}>
                <img
                  src="/images/hero-dashboard.png"
                  alt="Premium business website dashboard"
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating cards */}
              <div className="absolute -top-5 -left-8 bg-[#111] border border-white/10 rounded-2xl px-4 py-3 shadow-xl animate-float" style={{ animationDelay: '1s', animationDuration: '5s' }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <TrendingUp size={14} className="text-green-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">+47 Bookings</p>
                    <p className="text-white/40 text-xs">This month</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-6 bg-[#111] border border-white/10 rounded-2xl px-4 py-3 shadow-xl animate-float" style={{ animationDelay: '2s', animationDuration: '7s' }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                    <Users size={14} className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">New Client</p>
                    <div className="flex gap-0.5 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={9} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dot decorations */}
              <div className="absolute -right-12 top-1/2 flex flex-col gap-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/10" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="section-transition mt-20 delay-500">
          <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-6">
            Trusted by businesses across industries
          </p>
          <div className="flex flex-wrap justify-center gap-6 lg:gap-12 items-center">
            {['Beauty Salons', 'Medical Clinics', 'Restaurants', 'Retail Stores', 'Law Firms', 'Fitness Studios'].map((biz) => (
              <span key={biz} className="text-white/60 text-base font-semibold hover:text-white transition-all duration-300 cursor-default px-4 py-2 rounded-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10">
                {biz}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />
    </section>
  );
}
