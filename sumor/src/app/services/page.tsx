// src/app/services/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import PublicLayout from '@/components/public/PublicLayout';
import { ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'B2B Photography Services | Chennai',
  description: 'Brand photography, fashion shoots, food photography, corporate events, fragrance and commercial video production in Chennai.',
};

export const revalidate = 60;

const SERVICE_FALLBACKS: Record<string, string> = {
  'Brand & Product Photography': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85',
  'Fashion & Apparel Shoots': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=85',
  'Food & Beverage Photography': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=85',
  'Corporate & Event Coverage': 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=85',
  'Fragrance & Luxury Goods': 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=900&q=85',
  'Video Production': 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=900&q=85',
};

const SERVICE_TAGS: Record<string, string[]> = {
  'Brand & Product Photography': ['E-commerce', 'Print Campaigns', 'Packshot', 'Lifestyle'],
  'Fashion & Apparel Shoots': ['Lookbooks', 'Catalogue', 'Campaign', 'Editorial'],
  'Food & Beverage Photography': ['Menu Photography', 'Packaged Goods', 'Ad Campaigns', 'Social Content'],
  'Corporate & Event Coverage': ['Conferences', 'Product Launches', 'Brand Activations', 'Press'],
  'Fragrance & Luxury Goods': ['Still Life', 'Lifestyle', 'Dark Studio', 'Campaign'],
  'Video Production': ['Brand Films', 'Product Reels', 'Social Ads', 'Testimonials'],
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({ orderBy: { order: 'asc' } });

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative h-72 sm:h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=85"
          alt="Services"
          fill className="object-cover" sizes="100vw" priority
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center text-white">
          <p className="text-[10px] tracking-[0.5em] text-gold-400 uppercase font-sans mb-4">B2B Visual Studio</p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light">Studio Services</h1>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-1.5 h-1.5 bg-gold-500 rotate-45" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <p className="text-white/60 text-sm mt-4 font-light max-w-md mx-auto">
            Specialist B2B photography and video for brands across Chennai and India
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-28">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              {/* Image */}
              <div className="relative h-80 sm:h-[520px] overflow-hidden group">
                <Image
                  src={service.images[0] || SERVICE_FALLBACKS[service.title] || 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=900&q=80'}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-6 border border-gold-500/15 pointer-events-none" />
              </div>

              {/* Content */}
              <div className="lg:px-6">
                <p className="text-[10px] tracking-[0.5em] text-gold-500 uppercase font-sans mb-4">
                  {String(idx + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-light mb-5">
                  {service.title}
                </h2>
                <div className="h-px w-14 bg-gold-500 mb-7" />
                <p className="text-stone-600 leading-relaxed font-light mb-8 text-[15px]">
                  {service.description}
                </p>

                {/* Tags */}
                {SERVICE_TAGS[service.title] && (
                  <div className="flex flex-wrap gap-2 mb-10">
                    {SERVICE_TAGS[service.title].map((tag) => (
                      <span key={tag} className="flex items-center gap-1.5 text-xs text-stone-500 border border-stone-200 px-3 py-1.5 font-sans">
                        <CheckCircle size={11} className="text-gold-500" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-8 py-3.5 bg-charcoal text-white text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-500 transition-colors duration-300"
                >
                  Enquire About This Service <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process section */}
      <section className="py-24 bg-charcoal px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.5em] text-gold-400 uppercase font-sans mb-4">How We Work</p>
            <h2 className="font-serif text-4xl text-white font-light">Our Production Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Brief & Discovery', desc: 'We deep-dive into your brand guidelines, campaign goals, and target audience.' },
              { step: '02', title: 'Concept & Moodboard', desc: 'Our art director builds a visual concept aligned with your brief for your approval.' },
              { step: '03', title: 'Production Day', desc: 'Full studio or location shoot with our complete crew — styled, lit, and art-directed.' },
              { step: '04', title: 'Delivery', desc: 'Colour-graded, retouched finals delivered within 48 hours via private gallery.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="font-serif text-5xl text-stone-700 mb-4">{step}</div>
                <div className="w-8 h-px bg-gold-500 mb-4" />
                <h3 className="font-serif text-lg text-white mb-3">{title}</h3>
                <p className="text-stone-400 text-sm font-light leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6 bg-cream">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-light mb-4">
            Ready to Brief Us?
          </h2>
          <p className="text-stone-500 font-light mb-10 leading-relaxed">
            Share your brief and we'll respond with a custom production proposal within 24 hours.
            Based in Chennai · Serving brands across India.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 bg-charcoal text-white text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-500 transition-colors duration-300"
          >
            Submit a Brief <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
