import { useEffect, useRef } from 'react';
import { Check, Zap, Star } from 'lucide-react';
import { usePricing } from '../utils/pricing';

const plans = [
  {
    name: 'Starter',
    price: '$799',
    period: 'one-time',
    tagline: 'Perfect for getting started online',
    features: [
      '5-page professional website',
      'Mobile-first responsive design',
      'Contact form + WhatsApp button',
      'Google Maps integration',
      'Basic SEO setup',
      '1 month free support',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$1,499',
    period: 'one-time',
    tagline: 'For businesses ready to scale',
    badge: 'Most Popular',
    features: [
      'Up to 10 pages, fully custom',
      'Online booking system',
      'Lead capture & follow-up forms',
      'WhatsApp & call-to-action flows',
      'Advanced SEO optimization',
      'Speed & performance tuning',
      'Analytics dashboard setup',
      '3 months free support',
    ],
    cta: 'Get More Clients',
    highlight: true,
  },
  {
    name: 'Premium',
    price: '$2,999',
    period: 'one-time',
    tagline: 'Full-stack digital system',
    features: [
      'Everything in Growth',
      'E-commerce / online store',
      'Custom booking & CRM setup',
      'Email marketing integration',
      'Social media integration',
      'Monthly performance reports',
      'Priority 6-month support',
      'Lifetime updates included',
    ],
    cta: 'Build My System',
    highlight: false,
  },
];

export default function Pricing() {
  const dynamicPricing = usePricing();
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
    <section id="pricing" ref={sectionRef} className="relative py-28 bg-[#060606] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="section-transition text-center mb-16">
          <span className="inline-block tag-badge px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-4">
            Transparent Pricing
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Invest in Growth,{' '}
            <span className="gradient-text">Not Just a Website</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Every package is a complete system designed to pay for itself — through more bookings, more leads, and more revenue.
          </p>
        </div>

        {/* Plans */}
        <div className="section-transition grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 ${
                plan.highlight
                  ? 'pricing-highlight shadow-2xl shadow-indigo-500/15 scale-[1.02]'
                  : 'bg-[#0c0c0c] border border-white/6 hover:border-white/12 card-hover'
              }`}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-lg shadow-indigo-500/30">
                    <Star size={10} className="fill-white" />
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-6 pt-2">
                <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-2">{plan.name}</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-white">
                    {dynamicPricing[plan.name as keyof typeof dynamicPricing] || plan.price}
                  </span>
                  {!dynamicPricing.loading && <span className="text-white/30 text-sm">{plan.period}</span>}
                </div>
                <p className="text-white/35 text-sm mt-2">{plan.tagline}</p>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/6 mb-6" />

              {/* Features */}
              <ul className="flex flex-col gap-3.5 mb-8 flex-1">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center mt-0.5 ${
                      plan.highlight ? 'bg-indigo-500/30' : 'bg-white/8'
                    }`}>
                      <Check size={9} className={plan.highlight ? 'text-indigo-300' : 'text-white/50'} />
                    </div>
                    <span className="text-white/55 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className={`w-full py-3.5 rounded-full text-sm font-semibold text-center transition-all duration-300 flex items-center justify-center gap-2 ${
                  plan.highlight
                    ? 'btn-primary text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-white/6 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {plan.highlight && <span className="flex items-center gap-2"><Zap size={14} /><span>{plan.cta}</span></span>}
                {!plan.highlight && <span>{plan.cta} →</span>}
              </a>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="section-transition mt-10 text-center">
          <p className="text-white/20 text-sm">
            {dynamicPricing.loading ? 'Fetching local pricing...' : `Prices shown in ${dynamicPricing.currency}.`} Custom packages available. Contact us for a personalized quote.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    </section>
  );
}
