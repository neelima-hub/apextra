import { useEffect, useRef } from 'react';
import { Smartphone, Calendar, BarChart3, Zap, Target, ShieldCheck } from 'lucide-react';

const solutions = [
  {
    icon: <Target size={20} className="text-indigo-400" />,
    title: 'High-Converting Websites',
    desc: 'We don\'t build websites to look pretty — we build them to sell. Every page element is strategically placed to turn a visitor into a paying customer.',
  },
  {
    icon: <Calendar size={20} className="text-purple-400" />,
    title: 'Booking System Integration',
    desc: 'Let customers book 24/7 without calling. We integrate seamless booking calendars that fill your schedule automatically — even on weekends.',
  },
  {
    icon: <Smartphone size={20} className="text-blue-400" />,
    title: 'Mobile-First Design',
    desc: 'Over 80% of your customers visit from their phone. Our websites are built mobile-first, loading fast and looking perfect on every screen.',
  },
  {
    icon: <Zap size={20} className="text-amber-400" />,
    title: 'Lead Capture Systems',
    desc: 'Contact forms, WhatsApp buttons, click-to-call, and automated follow-ups — we set up systems that capture every potential customer.',
  },
  {
    icon: <BarChart3 size={20} className="text-green-400" />,
    title: 'Built to Generate Revenue',
    desc: 'Every website we deliver is connected to your business goals. We track what drives bookings and optimize for growth, not just traffic.',
  },
  {
    icon: <ShieldCheck size={20} className="text-cyan-400" />,
    title: 'Fast, Secure & Reliable',
    desc: 'Lightning-fast hosting, SSL security, and 99.9% uptime. Your website stays online and performs at peak — always.',
  },
];

export default function Solution() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.section-transition');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="section-transition grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <span className="inline-block tag-badge px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-4">
              Our Solution
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-white leading-tight">
              Everything You Need to{' '}
              <span className="gradient-text">Grow Online</span>
            </h2>
          </div>
          <div>
            <p className="text-white/45 text-lg leading-relaxed">
              Apextra provides a complete digital ecosystem — not just a website. We handle the strategy, design, and technology so you can focus on running your business.
            </p>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="section-transition grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((sol, i) => (
            <div
              key={i}
              className="card-hover group p-7 rounded-2xl bg-[#0d0d0d] border border-white/5 hover:border-indigo-500/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all duration-500 rounded-2xl" />

              {/* Icon */}
              <div className="relative w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center mb-5 group-hover:border-white/15 transition-all duration-300">
                {sol.icon}
              </div>

              {/* Content */}
              <h3 className="relative text-white font-semibold text-base mb-3">{sol.title}</h3>
              <p className="relative text-white/40 text-sm leading-relaxed">{sol.desc}</p>
            </div>
          ))}
        </div>

        {/* Value proposition banner */}
        <div className="section-transition mt-14 gradient-border rounded-2xl p-8 lg:p-10 text-center bg-[#0d0d0d]">
          <p className="text-white/60 text-sm uppercase tracking-widest mb-3">The Apextra Promise</p>
          <h3 className="font-display text-2xl lg:text-3xl font-bold text-white mb-3">
            A website that pays for itself — or we keep working.
          </h3>
          <p className="text-white/40 text-base max-w-xl mx-auto">
            We're not interested in delivering "nice-looking" websites. We're obsessed with delivering measurable growth for every business we work with.
          </p>
        </div>
      </div>
    </section>
  );
}
