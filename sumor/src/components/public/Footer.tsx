// src/components/public/Footer.tsx
import Link from 'next/link';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="font-serif text-3xl font-light tracking-[0.3em] text-white">SUMOR</span>
              <div className="text-[9px] tracking-[0.5em] text-gold-500 uppercase mt-1">Photography · Chennai</div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm font-light">
              Chennai's premier B2B visual studio. We produce campaign-grade photography and video
              for fashion, food, fragrance, events, and commercial brands across India.
            </p>
            <div className="flex gap-3 mt-8">
              {[
                { Icon: Instagram, href: 'https://instagram.com' },
                { Icon: Facebook, href: 'https://facebook.com' },
                { Icon: Linkedin, href: 'https://linkedin.com' },
              ].map(({ Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer"
                  className="w-10 h-10 border border-stone-700 flex items-center justify-center text-stone-400 hover:border-gold-500 hover:text-gold-500 transition-all duration-300">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-[10px] tracking-[0.4em] uppercase text-gold-500 mb-6 font-sans">Studio</h3>
            <ul className="space-y-3">
              {[['Home', '/'], ['Services', '/services'], ['Portfolio', '/#portfolio'], ['Reviews', '/reviews'], ['Contact', '/contact']].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-stone-400 text-sm hover:text-white transition-colors font-light">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] tracking-[0.4em] uppercase text-gold-500 mb-6 font-sans">Chennai Studio</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-stone-400 text-sm font-light">
                <MapPin size={14} className="text-gold-500 mt-0.5 shrink-0" />
                <span>12 Nungambakkam High Road,<br />Chennai — 600 034,<br />Tamil Nadu</span>
              </li>
              <li className="flex items-center gap-3 text-stone-400 text-sm font-light">
                <Phone size={14} className="text-gold-500 shrink-0" />
                <a href="tel:+914442000000" className="hover:text-white transition-colors">+91 44 4200 0000</a>
              </li>
              <li className="flex items-center gap-3 text-stone-400 text-sm font-light">
                <Mail size={14} className="text-gold-500 shrink-0" />
                <a href="mailto:studio@sumorphotography.com" className="hover:text-white transition-colors">studio@sumorphotography.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-xs">© {new Date().getFullYear()} Sumor Photography Pvt. Ltd. Chennai, India.</p>
          <div className="flex gap-6 text-stone-500 text-xs">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
