import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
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
    <section id="contact" ref={sectionRef} className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Decorative particles */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-indigo-400/30 rounded-full animate-float" style={{ animationDuration: '5s' }} />
      <div className="absolute top-40 right-32 w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-float" style={{ animationDelay: '2s', animationDuration: '7s' }} />
      <div className="absolute bottom-20 left-1/3 w-1 h-1 bg-blue-400/40 rounded-full animate-float" style={{ animationDelay: '1s', animationDuration: '6s' }} />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
        {/* Badge */}
        <div className="section-transition inline-flex items-center gap-2 tag-badge px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-8">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          Now Accepting New Clients
        </div>

        {/* Headline */}
        <h2 className="section-transition font-display text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 delay-100">
          Stop Losing Customers.{' '}
          <span className="gradient-text block">Start Converting Them.</span>
        </h2>

        {/* Subtext */}
        <p className="section-transition text-white/45 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto mb-12 delay-200">
          Every day without a proper website is a day you're handing customers to your competitors. Let's change that — starting today.
        </p>

        {/* CTAs */}
        <div className="section-transition flex flex-col sm:flex-row gap-4 justify-center mb-12 delay-300">
          <a
            href="https://wa.me/918735088619?text=Hi%20Apextra!%20I%27m%20interested%20in%20getting%20a%20website%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-10 py-5 rounded-full text-base font-semibold text-white flex items-center justify-center gap-3 shadow-2xl shadow-indigo-500/30"
          >
            <span className="flex items-center gap-2">
              Get Your Website <ArrowRight size={18} />
            </span>
          </a>
        </div>

        {/* Trust signals */}
        <div className="section-transition flex flex-wrap justify-center gap-6 text-sm text-white/25 delay-400">
          {[
            '✓ Free Discovery Call',
            '✓ No Hidden Fees',
            '✓ Results-Focused',
            '✓ Fast Turnaround',
          ].map((item) => (
            <span key={item} className="hover:text-white/50 transition-colors">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
