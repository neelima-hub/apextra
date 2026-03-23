import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const portfolioPreviews = [
  {
    image: '/images/salon-preview.png',
    label: 'Salon & Beauty',
    caption: 'Booking-enabled salon website',
    color: 'from-rose-500/20 to-pink-500/10',
    result: '+65% more bookings',
  },
  {
    image: '/images/clinic-preview.png',
    label: 'Medical Clinic',
    caption: 'Appointment system + lead forms',
    color: 'from-blue-500/20 to-cyan-500/10',
    result: '3× patient inquiries',
  },
  {
    image: '/images/ecommerce-preview.png',
    label: 'E-Commerce Store',
    caption: 'Online store with checkout',
    color: 'from-purple-500/20 to-indigo-500/10',
    result: '$4k in first month',
  },
];

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Owner, Luxe Salon KL',
    text: 'Before Apextra, I was losing 5–10 clients every week just because they couldn\'t find us online. Now my calendar is booked solid. Best investment I\'ve made.',
    rating: 5,
    initial: 'S',
    color: 'from-rose-500 to-pink-500',
  },
  {
    name: 'Dr. Aziz M.',
    role: 'Founder, PrimeCare Clinic',
    text: 'My clinic went from zero online presence to getting 20+ appointment requests per week in under 3 months. The ROI was almost immediate.',
    rating: 5,
    initial: 'A',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    name: 'Farah N.',
    role: 'CEO, House of Threads',
    text: 'Apextra didn\'t just build a website — they built a system that sells for us 24/7. Our online sales now cover 40% of our total revenue.',
    rating: 5,
    initial: 'F',
    color: 'from-purple-500 to-violet-500',
  },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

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

    const elements = ref.current?.querySelectorAll('.section-transition');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return ref;
}

export default function SocialProof() {
  const sectionRef = useScrollReveal();

  return (
    <section ref={sectionRef} className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Glow bg */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="section-transition text-center mb-16">
          <span className="inline-block tag-badge px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-4">
            Real Results
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Businesses We've Helped{' '}
            <span className="gradient-text">Grow</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Every website we build is designed with one goal: bringing you more paying customers.
          </p>
        </div>

        {/* Portfolio Previews */}
        <div className="section-transition grid md:grid-cols-3 gap-6 mb-20">
          {portfolioPreviews.map((item, i) => (
            <div
              key={i}
              className="card-hover group relative rounded-2xl overflow-hidden border border-white/8 bg-[#0f0f0f] cursor-pointer"
            >
              {/* Image */}
              <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${item.color}`}>
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* Result badge */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1">
                  <span className="text-green-400 text-xs font-semibold">{item.result}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-white font-semibold text-base">{item.label}</p>
                    <p className="text-white/40 text-sm mt-0.5">{item.caption}</p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/20 transition-all duration-300">
                    <span className="text-indigo-400 text-xs">→</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="section-transition grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card rounded-2xl p-7 card-hover"
            >
              {/* Quote icon */}
              <Quote size={20} className="text-indigo-400/50 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/65 text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                  <span className="text-white font-bold text-sm">{t.initial}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/35 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
