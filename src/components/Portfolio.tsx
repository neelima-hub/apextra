import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    image: '/images/salon-preview.png',
    category: 'Salon Website',
    title: 'Luxe Beauty Studio',
    tags: ['Online Booking', 'Gallery', 'WhatsApp CTA'],
    gradient: 'from-rose-500/30 to-pink-600/20',
    result: '+65% bookings in 30 days',
    resultColor: 'text-rose-400',
  },
  {
    image: '/images/clinic-preview.png',
    category: 'Healthcare',
    title: 'PrimeCare Medical Clinic',
    tags: ['Appointment System', 'Doctor Profiles', 'Lead Forms'],
    gradient: 'from-blue-500/30 to-cyan-600/20',
    result: '3× patient inquiries',
    resultColor: 'text-blue-400',
  },
  {
    image: '/images/ecommerce-preview.png',
    category: 'E-Commerce Store',
    title: 'House of Threads',
    tags: ['Online Store', 'Checkout', 'Product Catalog'],
    gradient: 'from-purple-500/30 to-violet-600/20',
    result: 'RM 12k+ in first month',
    resultColor: 'text-purple-400',
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    );
    const elements = sectionRef.current?.querySelectorAll('.section-transition');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="portfolio" ref={sectionRef} className="relative py-28 bg-[#060606] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="section-transition flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block tag-badge px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-4">
              Our Work
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">
              Projects That{' '}
              <span className="gradient-text">Delivered Results</span>
            </h2>
          </div>
          <p className="text-white/40 text-base max-w-sm lg:text-right">
            Every project is built around one goal: getting you more clients and more revenue.
          </p>
        </div>

        {/* Projects */}
        <div className="section-transition grid lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => (
            <div
              key={i}
              className="card-hover group relative rounded-2xl overflow-hidden bg-[#0c0c0c] border border-white/6 hover:border-white/12 transition-all duration-400"
            >
              {/* Image */}
              <div className={`relative h-60 overflow-hidden bg-gradient-to-br ${proj.gradient}`}>
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Category tag on image */}
                <div className="absolute top-4 left-4">
                  <span className="bg-black/60 backdrop-blur-sm border border-white/10 text-white/80 text-xs font-medium px-3 py-1 rounded-full">
                    {proj.category}
                  </span>
                </div>

                {/* Result badge */}
                <div className="absolute bottom-4 left-4">
                  <span className={`font-semibold text-sm ${proj.resultColor} bg-black/70 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10`}>
                    📈 {proj.result}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-white font-semibold text-lg mb-3">{proj.title}</h3>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-white/40 bg-white/5 border border-white/8 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Demo Button */}
                <a
                  href="#contact"
                  className="flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors group/link"
                >
                  <span>View Full Case Study</span>
                  <ExternalLink size={14} className="group-hover/link:translate-x-0.5 transition-transform duration-200" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="section-transition text-center mt-12">
          <p className="text-white/30 text-sm mb-5">Want to see your business on this list?</p>
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white shadow-xl shadow-indigo-500/20"
          >
            <span>Start Your Project →</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    </section>
  );
}
