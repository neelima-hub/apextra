import { useEffect, useRef } from 'react';
import { PhoneMissed, Globe, Clock, TrendingDown, AlertCircle } from 'lucide-react';

const problems = [
  {
    icon: <PhoneMissed size={22} className="text-red-400" />,
    bg: 'bg-red-500/10 border-red-500/20',
    title: 'Missed Calls = Lost Revenue',
    desc: 'Every unanswered call or message is a customer who went to your competitor. Without a system to capture leads 24/7, you\'re leaving money on the table every single day.',
    stat: 'Up to 67% of customers never call back.',
  },
  {
    icon: <Globe size={22} className="text-orange-400" />,
    bg: 'bg-orange-500/10 border-orange-500/20',
    title: 'No Website or Outdated One',
    desc: 'Customers Google you before they visit. If your website looks old, is hard to navigate, or doesn\'t exist — they leave and never come back. First impressions happen online.',
    stat: '75% of users judge credibility by design.',
  },
  {
    icon: <Clock size={22} className="text-yellow-400" />,
    bg: 'bg-yellow-500/10 border-yellow-500/20',
    title: 'No Online Booking System',
    desc: 'If booking requires a phone call or DM, half your customers won\'t bother. Instant online booking removes friction and fills your schedule — even while you sleep.',
    stat: '60% prefer to book online over calling.',
  },
  {
    icon: <TrendingDown size={22} className="text-pink-400" />,
    bg: 'bg-pink-500/10 border-pink-500/20',
    title: 'Invisible on Google',
    desc: 'When someone searches "salon near me" or "clinic in [your city]", are you showing up? If not, your competitors are getting all those ready-to-buy customers.',
    stat: '93% of online experiences begin with search.',
  },
];

export default function Problem() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.section-transition');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 bg-[#060606] overflow-hidden">
      {/* Top separator line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="section-transition text-center mb-16">
          <div className="inline-flex items-center gap-2 tag-badge px-4 py-1.5 rounded-full text-xs font-medium text-red-300/80 mb-4 border-red-500/20">
            <AlertCircle size={12} className="text-red-400" />
            The Real Problem
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            You're Losing Customers{' '}
            <span className="text-red-400">Every Day</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            Most local businesses don't realize how much revenue they're missing out on — simply because they don't have the right digital presence.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="section-transition grid md:grid-cols-2 gap-5">
          {problems.map((prob, i) => (
            <div
              key={i}
              className="card-hover group relative p-7 rounded-2xl bg-[#0c0c0c] border border-white/5 hover:border-white/10 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`inline-flex w-11 h-11 rounded-xl items-center justify-center border ${prob.bg} mb-5`}>
                {prob.icon}
              </div>

              {/* Content */}
              <h3 className="text-white font-semibold text-lg mb-3">{prob.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed mb-5">{prob.desc}</p>

              {/* Stat pill */}
              <div className="inline-flex items-center gap-2 bg-white/4 border border-white/8 rounded-full px-3 py-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <span className="text-white/50 text-xs">{prob.stat}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom emphasis */}
        <div className="section-transition mt-14 text-center">
          <p className="text-white/25 text-base max-w-2xl mx-auto leading-relaxed">
            The good news? Every single one of these problems has a clear, affordable solution.{' '}
            <span className="text-white/60 font-medium">That's exactly what Apextra builds for you.</span>
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
