import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Layers, TrendingUp } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: <MessageCircle size={24} className="text-indigo-400" />,
    title: 'We Understand Your Business',
    desc: "We start with a deep-dive discovery call to understand your business, your customers, your goals, and what's holding you back from growing online. No generic templates — every solution is tailored to you.",
    detail: 'Free 30-minute strategy call included',
  },
  {
    step: '02',
    icon: <Layers size={24} className="text-purple-400" />,
    title: 'We Build Your Website & Systems',
    desc: 'Our team designs and builds your high-converting website with all the integrations you need — booking systems, lead forms, WhatsApp buttons, mobile-optimized layouts, and more.',
    detail: 'Delivered in as little as 5–7 days',
  },
  {
    step: '03',
    icon: <TrendingUp size={24} className="text-green-400" />,
    title: 'You Get More Bookings & Clients',
    desc: 'Once live, your website works 24/7 as your best salesperson — capturing leads, booking appointments, and growing your revenue while you focus on what you do best.',
    detail: 'Ongoing support & optimization included',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(-1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [transitionPhase, setTransitionPhase] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.section-transition');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Animated step highlight cycle with traveling glow
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isAnimating) {
            setIsAnimating(true);
            startAnimationCycle();
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionObserver.observe(section);

    let timeouts: NodeJS.Timeout[] = [];

    const startAnimationCycle = () => {
      // Step 1 - glow traces border
      timeouts.push(setTimeout(() => {
        setTransitionPhase(false);
        setActiveStep(0);
      }, 200));

      // Transition to Step 2
      timeouts.push(setTimeout(() => {
        setTransitionPhase(true);
        setActiveStep(1);
      }, 2800));

      // Step 2 - glow traces border
      timeouts.push(setTimeout(() => {
        setTransitionPhase(false);
      }, 3200));

      // Transition to Step 3
      timeouts.push(setTimeout(() => {
        setTransitionPhase(true);
        setActiveStep(2);
      }, 5600));

      // Step 3 - glow traces border
      timeouts.push(setTimeout(() => {
        setTransitionPhase(false);
      }, 6000));

      // Reset and loop
      timeouts.push(setTimeout(() => {
        setActiveStep(-1);
        setTransitionPhase(false);
        timeouts.push(setTimeout(() => startAnimationCycle(), 1000));
      }, 8200));
    };

    return () => {
      sectionObserver.disconnect();
      timeouts.forEach(clearTimeout);
    };
  }, [isAnimating]);

  return (
    <section id="process" ref={sectionRef} className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="section-transition text-center mb-16">
          <span className="inline-block tag-badge px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-4">
            How It Works
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Simple Process,{' '}
            <span className="gradient-text">Real Results</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            From first conversation to a live, revenue-generating website — we make it effortless for you.
          </p>
        </div>

        {/* Steps with animated glowing border */}
        <div className="section-transition relative flex flex-col gap-5">
          {/* Vertical traveling glow line between steps */}
          <div className="absolute left-[34px] lg:left-[38px] top-[50px] bottom-[50px] w-[2px] bg-white/5 rounded-full z-0" />

            {steps.map((step, i) => {
              const isActive = activeStep === i;
              const isPast = activeStep > i;
              const showTransition = isActive && transitionPhase;

              return (
              <div key={i} className="relative">
                {/* Vertical connector glow traveling between steps */}
                {showTransition && (
                  <div
                    className="absolute left-[34px] lg:left-[38px] top-[-24px] w-[3px] rounded-full z-0"
                    style={{
                      height: '50px',
                      background: 'linear-gradient(to bottom, rgba(139, 92, 246, 0.8), rgba(168, 85, 247, 0.6))',
                      boxShadow: '0 0 12px 4px rgba(139, 92, 246, 0.5), 0 0 30px 8px rgba(139, 92, 246, 0.2)',
                      animation: 'travelGlow 0.4s ease-in-out',
                    }}
                  />
                )}

                {/* Step card with glowing border animation */}
                <div
                  className={`relative flex gap-6 lg:gap-10 p-7 lg:p-9 rounded-2xl border overflow-hidden transition-all duration-700 hover:border-white/30 hover:bg-white/[0.06] ${
                    isActive ? 'border-white/20 bg-white/[0.03]' : 'border-white/[0.06] bg-white/[0.02]'
                  }`}
                >
                  {/* Glowing border that traces the rectangle outline */}
                  {isActive && (
                    <div className="absolute inset-0 rounded-2xl pointer-events-none">
                      {/* Top border glow */}
                      <div
                        className="absolute top-0 left-0 h-[2px] rounded-full"
                        style={{
                          width: '100%',
                          background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.8), rgba(168, 85, 247, 0.8), transparent)',
                          animation: 'glowTop 3s linear infinite',
                        }}
                      />
                      {/* Right border glow */}
                      <div
                        className="absolute top-0 right-0 w-[2px] rounded-full"
                        style={{
                          height: '100%',
                          background: 'linear-gradient(180deg, transparent, rgba(139, 92, 246, 0.8), rgba(168, 85, 247, 0.8), transparent)',
                          animation: 'glowRight 3s linear infinite',
                        }}
                      />
                      {/* Bottom border glow */}
                      <div
                        className="absolute bottom-0 right-0 h-[2px] rounded-full"
                        style={{
                          width: '100%',
                          background: 'linear-gradient(270deg, transparent, rgba(139, 92, 246, 0.8), rgba(168, 85, 247, 0.8), transparent)',
                          animation: 'glowBottom 3s linear infinite',
                        }}
                      />
                      {/* Left border glow */}
                      <div
                        className="absolute bottom-0 left-0 w-[2px] rounded-full"
                        style={{
                          height: '100%',
                          background: 'linear-gradient(0deg, transparent, rgba(139, 92, 246, 0.8), rgba(168, 85, 247, 0.8), transparent)',
                          animation: 'glowLeft 3s linear infinite',
                        }}
                      />
                    </div>
                  )}

                  {/* Step icon node */}
                  <div className="relative flex-shrink-0 z-10">
                    <div
                      className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-700 ${
                        isActive
                          ? 'bg-indigo-500/20 border-indigo-500/50 shadow-lg shadow-indigo-500/20'
                          : isPast
                          ? 'bg-purple-500/10 border-purple-500/30'
                          : 'bg-[#0d0d0d] border-white/[0.08]'
                      }`}
                    >
                      {step.icon}
                    </div>
                    {/* Step number badge */}
                    <span
                      className={`absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#080808] border flex items-center justify-center text-[9px] font-bold transition-all duration-500 ${
                        isActive ? 'border-indigo-500/50 text-indigo-400' : isPast ? 'border-purple-500/30 text-purple-400' : 'border-white/10 text-white/40'
                      }`}
                    >
                      {step.step}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 relative z-10">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                      <h3
                        className={`font-semibold text-xl transition-colors duration-500 ${
                          isActive ? 'text-white' : isPast ? 'text-white/80' : 'text-white/70'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <span
                        className={`text-xs border rounded-full px-3 py-1 transition-all duration-500 ${
                          isActive ? 'text-indigo-300 bg-indigo-500/10 border-indigo-500/20' : 'text-white/30 bg-white/5 border-white/8'
                        }`}
                      >
                        Step {step.step}
                      </span>
                    </div>
                    <p
                      className={`text-sm leading-relaxed mb-4 transition-colors duration-500 ${
                        isActive ? 'text-white/60' : 'text-white/40'
                      }`}
                    >
                      {step.desc}
                    </p>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                          activeStep >= i ? 'bg-green-400' : 'bg-white/20'
                        }`}
                      />
                      <span
                        className={`text-xs font-medium transition-colors duration-500 ${
                          activeStep >= i ? 'text-green-400/80' : 'text-white/30'
                        }`}
                      >
                        {step.detail}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA under process */}
        <div className="section-transition text-center mt-12">
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 px-10 py-4 rounded-full text-base font-semibold text-white shadow-xl shadow-indigo-500/20"
          >
            <span>Start My Free Discovery Call →</span>
          </a>
          <p className="text-white/25 text-xs mt-4">No commitment required. 100% free strategy session.</p>
        </div>
      </div>
    </section>
  );
}
