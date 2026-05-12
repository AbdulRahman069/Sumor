// src/app/contact/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import PublicLayout from '@/components/public/PublicLayout';
import ContactForm from '@/components/public/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Brief | Chennai B2B Photography Studio',
  description: 'Submit a photography brief to Sumor Photography, Chennai. We work with fashion, food, fragrance, events and commercial brands across India.',
};

export default function ContactPage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative h-72 sm:h-80 flex items-center justify-center overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1920&q=85" alt="Contact" fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center text-white">
          <p className="text-[10px] tracking-[0.5em] text-gold-400 uppercase font-sans mb-4">Chennai Studio</p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light">Brief Us</h1>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-1.5 h-1.5 bg-gold-500 rotate-45" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Info — 2 cols */}
          <div className="lg:col-span-2">
            <p className="text-[10px] tracking-[0.5em] text-gold-500 uppercase font-sans mb-5">Get In Touch</p>
            <h2 className="font-serif text-4xl text-charcoal font-light mb-5 leading-tight">
              Let's create something extraordinary together.
            </h2>
            <div className="h-px w-14 bg-gold-500 mb-8" />
            <p className="text-stone-600 leading-relaxed font-light mb-10 text-[15px]">
              Whether you're launching a new product line, refreshing your brand's visual identity,
              or need coverage for a major event — our Chennai studio is ready to discuss your brief.
            </p>

            <div className="space-y-6 mb-10">
              {[
                { icon: MapPin, label: 'Studio Address', value: '12 Nungambakkam High Road\nChennai — 600 034, Tamil Nadu' },
                { icon: Phone, label: 'Studio Phone', value: '+91 44 4200 0000', href: 'tel:+914442000000' },
                { icon: Mail, label: 'Email', value: 'studio@sumorphotography.com', href: 'mailto:studio@sumorphotography.com' },
                { icon: Clock, label: 'Studio Hours', value: 'Mon–Sat: 9am – 7pm IST\nSunday: By appointment' },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="text-gold-500" size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-sans mb-1">{label}</p>
                    {href ? (
                      <a href={href} className="text-charcoal text-sm hover:text-gold-600 transition-colors whitespace-pre-line">{value}</a>
                    ) : (
                      <p className="text-charcoal text-sm whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/914442000000?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20brand%20photography%20project%20with%20Sumor."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#25D366] text-white text-xs tracking-widest uppercase font-sans hover:bg-[#1fbc5a] transition-colors"
            >
              <MessageCircle size={16} fill="white" />
              WhatsApp Us
            </a>
          </div>

          {/* Form — 3 cols */}
          <div className="lg:col-span-3 bg-stone-50 p-8 lg:p-10">
            <h3 className="font-serif text-2xl text-charcoal mb-8">Submit Your Brief</h3>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Chennai Map */}
      <section className="h-80 w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5832835098!2d80.24212181482245!3d13.059767390790986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267f05c0f9a4b%3A0x5e8b9b4a95b9dc32!2sNungambakkam%20High%20Rd%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu%20600034!5e0!3m2!1sen!2sin!4v1710000000001"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" title="Sumor Photography Chennai"
        />
      </section>
    </PublicLayout>
  );
}
