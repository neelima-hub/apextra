import { Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Services: ['Website Design', 'Booking Systems', 'E-Commerce', 'SEO & Visibility', 'Lead Generation'],
  Company: ['About Us', 'Our Work', 'Process', 'Pricing', 'Contact'],
  Industries: ['Beauty & Salons', 'Medical Clinics', 'Restaurants', 'Retail Stores', 'Fitness Studios'],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/6">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid lg:grid-cols-5 gap-12 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                apex<span className="gradient-text">tra</span>
              </span>
            </div>

            <p className="text-white/35 text-sm leading-relaxed max-w-xs mb-7">
              We build digital systems that help local businesses get more clients, more bookings, and more revenue — consistently.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://wa.me/918735088619"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-white/50 hover:text-green-400 hover:border-green-500/30 hover:bg-green-500/10 transition-all duration-300"
                title="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="https://instagram.com/apextra"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-white/50 hover:text-pink-400 hover:border-pink-500/30 hover:bg-pink-500/10 transition-all duration-300"
                title="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/30 text-sm hover:text-white/70 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="rounded-2xl bg-[#0c0c0c] border border-white/6 p-6 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-medium text-sm mb-1">Ready to grow your business?</p>
            <p className="text-white/35 text-xs">Get a free consultation — no strings attached.</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href="https://wa.me/918735088619"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all duration-300 px-5 py-2.5 rounded-full text-sm font-medium"
            >
              <MessageCircle size={14} />
              WhatsApp Us
            </a>
            <a
              href="https://instagram.com/apextra"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all duration-300 px-5 py-2.5 rounded-full text-sm font-medium"
            >
              <Instagram size={14} />
              Instagram
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/6">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Apextra. All rights reserved.
          </p>
          <p className="text-white/15 text-xs">
            Built with obsession for results. 🚀
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <a key={item} href="#" className="text-white/20 text-xs hover:text-white/40 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
