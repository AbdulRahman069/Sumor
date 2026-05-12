// src/app/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import PublicLayout from '@/components/public/PublicLayout';
import HeroSlideshow from '@/components/public/HeroSlideshow';
import PortfolioGrid from '@/components/public/PortfolioGrid';
import { Star, ArrowRight, Camera, Play, Award, Users, Clock } from 'lucide-react';
import { truncate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Sumor Photography | Chennai\'s Premier B2B Photography Studio',
  description:
    'Sumor Photography — Chennai\'s leading B2B visual studio for fashion, food, fragrance, events and commercial brands. Trusted by Raymond, ITC, TVS, Titan and more.',
};

export const revalidate = 60;

async function getData() {
  const [homepage, heroSlides, services, reviews, portfolioItems] = await Promise.all([
    prisma.homepageContent.findFirst({ where: { id: 'main' } }),
    prisma.heroSlide.findMany({ where: { active: true }, orderBy: { order: 'asc' } }),
    prisma.service.findMany({ orderBy: { order: 'asc' }, take: 6 }),
    prisma.review.findMany({ where: { featured: true }, orderBy: { createdAt: 'desc' }, take: 4 }),
    prisma.portfolioItem.findMany({ orderBy: { order: 'asc' } }),
  ]);
  return { homepage, heroSlides, services, reviews, portfolioItems };
}

export default async function HomePage() {
  const { homepage, heroSlides, services, reviews, portfolioItems } = await getData();

  const heroTitle = homepage?.heroTitle || "Chennai's Premier B2B Photography Studio";
  const heroSubtitle = homepage?.heroSubtitle || "We craft visual narratives for India's most ambitious brands";
  const tagline = homepage?.tagline || "From concept to lens — we make your brand unforgettable";

  const stats = [
    { value: '200+', label: 'Brands Served' },
    { value: '12+', label: 'Years in Chennai' },
    { value: '50K+', label: 'Images Delivered' },
    { value: '98%', label: 'Client Retention' },
  ];

  const SERVICE_FALLBACKS: Record<string, string> = {
    'Brand & Product Photography': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    'Fashion & Apparel Shoots': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    'Food & Beverage Photography': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    'Corporate & Event Coverage': 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    'Fragrance & Luxury Goods': 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80',
    'Video Production': 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
  };

  return (
    <PublicLayout>

      {/* ═══════════ HERO SLIDESHOW ═══════════ */}
      <HeroSlideshow
        slides={heroSlides}
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
      />

      {/* ═══════════ TAGLINE BAND ═══════════ */}
      <section className="bg-charcoal py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-px w-10 bg-gold-500" />
            <p className="font-serif text-white text-lg italic font-light tracking-wide">
              {tagline}
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-8 py-3 border border-gold-500 text-gold-400 text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-500 hover:text-white transition-all duration-300"
          >
            Start a Project
          </Link>
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section className="py-16 bg-cream border-b border-stone-100">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-serif text-4xl lg:text-5xl text-gold-600 font-light">{s.value}</div>
              <p className="text-stone-500 text-xs uppercase tracking-[0.2em] font-sans mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ ABOUT / INTRO ═══════════ */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <div>
            <p className="text-[10px] tracking-[0.5em] text-gold-500 uppercase font-sans mb-5">
              About Sumor
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-charcoal font-light leading-tight mb-8">
              Chennai's most trusted eye for brand storytelling
            </h2>
            <div className="h-px w-16 bg-gold-500 mb-8" />
            <p className="text-stone-600 leading-relaxed font-light mb-6">
              Founded in Chennai, Sumor Photography has spent over a decade building visual identities
              for India's most ambitious B2B brands. From the spice markets of Koyambedu to the boardrooms
              of Anna Salai — we understand this city, and we know how to make brands shine within it.
            </p>
            <p className="text-stone-500 leading-relaxed font-light mb-10">
              We are not a generalist studio. Every project we accept is a partnership. We assign
              dedicated art directors, lighting specialists, and post-production artists to each brief —
              ensuring that what reaches your team is production-ready, on-brand, and built to perform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-charcoal text-white text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-500 transition-colors duration-300"
              >
                Our Services <ArrowRight size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-3.5 border border-charcoal text-charcoal text-[10px] tracking-[0.3em] uppercase font-sans hover:border-gold-500 hover:text-gold-600 transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Image collage */}
          <div className="relative grid grid-cols-2 gap-3 h-[520px]">
            <div className="relative overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
                alt="Brand photography"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative overflow-hidden mt-12">
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
                alt="Food photography"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            {/* Gold accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-gold-500 pointer-events-none" />
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-gold-500 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ═══════════ PORTFOLIO ═══════════ */}
      <section id="portfolio" className="py-24 bg-stone-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.5em] text-gold-500 uppercase font-sans mb-4">
              Selected Work
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-light">
              Our Portfolio
            </h2>
            <p className="text-stone-500 text-sm mt-4 max-w-lg mx-auto font-light">
              A curated selection from over 200 brand partnerships across fashion, food, fragrance,
              events, and commercial categories.
            </p>
          </div>
          <PortfolioGrid items={portfolioItems} />
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section className="py-28 bg-charcoal px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.5em] text-gold-400 uppercase font-sans mb-4">
              What We Do
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-light">
              Studio Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-800">
            {services.map((service, i) => (
              <div
                key={service.id}
                className="group bg-charcoal p-8 hover:bg-[#1f1f1f] transition-colors duration-300 relative overflow-hidden"
              >
                {/* Number */}
                <span className="font-serif text-6xl text-stone-800 absolute top-4 right-6 select-none group-hover:text-stone-700 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Image */}
                <div className="relative h-52 overflow-hidden mb-6">
                  <Image
                    src={service.images[0] || SERVICE_FALLBACKS[service.title] || 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80'}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                </div>

                <h3 className="font-serif text-xl text-white mb-3 group-hover:text-gold-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed font-light">
                  {truncate(service.description, 120)}
                </p>
                <div className="mt-6 h-px w-0 bg-gold-500 group-hover:w-12 transition-all duration-500" />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 px-10 py-4 border border-gold-500 text-gold-500 text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-500 hover:text-white transition-all duration-300"
            >
              All Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ CLIENT LOGOS ═══════════ */}
      <section className="py-20 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[9px] tracking-[0.5em] text-stone-400 uppercase font-sans mb-12">
            Trusted by India's Leading Brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {['Raymond', 'ITC Hotels', 'Fabindia', 'TVS Motor', 'Titan', 'Aachi Masala', 'Forest Essentials', 'CII'].map((brand) => (
              <span
                key={brand}
                className="font-serif text-stone-300 text-lg font-light tracking-wide hover:text-gold-500 transition-colors cursor-default"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      {reviews.length > 0 && (
        <section className="py-28 bg-cream px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-[10px] tracking-[0.5em] text-gold-500 uppercase font-sans mb-4">
                Client Voices
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-light">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reviews.map((review, i) => (
                <div
                  key={review.id}
                  className={`bg-white border border-stone-100 p-8 shadow-sm hover:shadow-md hover:border-gold-200 transition-all duration-300 ${i === 0 ? 'md:row-span-2 flex flex-col justify-between' : ''}`}
                >
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} size={13} className="text-gold-500 fill-gold-500" />
                      ))}
                    </div>
                    <p className={`text-stone-600 leading-relaxed font-light italic ${i === 0 ? 'text-lg' : 'text-sm'}`}>
                      "{review.review}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-stone-100">
                    <div className="w-11 h-11 bg-gold-100 rounded-full flex items-center justify-center text-gold-700 font-serif font-semibold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-serif text-charcoal">{review.name}</p>
                      {review.company && (
                        <p className="text-stone-400 text-xs font-sans mt-0.5">{review.company}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/reviews" className="inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-700 font-sans">
                Read all testimonials <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════ WHY US ═══════════ */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.5em] text-gold-500 uppercase font-sans mb-4">
              The Sumor Difference
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-light">
              Why Brands Choose Us
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: Camera, title: 'Full Art Direction', desc: 'Every shoot has a dedicated art director — we brief, style, and execute with zero hand-holding required from your team.' },
              { icon: Award, title: 'B2B Specialists', desc: 'We work exclusively with brands. Our team understands commercial deliverables, brand guidelines, and campaign timelines.' },
              { icon: Clock, title: '48hr Turnaround', desc: 'Commercial shoots delivered within 48 hours. Urgent campaign? We have a dedicated fast-track production pipeline.' },
              { icon: Users, title: 'Chennai Native', desc: 'Born in Chennai, we bring local context to every frame — from the light of the Marina to the textures of Mylapore.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group">
                <div className="w-12 h-12 border border-gold-500/30 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-300">
                  <Icon className="text-gold-500 group-hover:text-white transition-colors" size={18} />
                </div>
                <h3 className="font-serif text-xl text-charcoal mb-3">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="relative py-36 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80"
          alt="CTA background"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/85" />
        <div className="relative z-10 text-center text-white max-w-3xl mx-auto px-6">
          <p className="text-[10px] tracking-[0.5em] text-gold-400 uppercase font-sans mb-5">
            Start a Project
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
            Your brand deserves extraordinary visuals.
          </h2>
          <p className="text-white/65 mb-12 text-lg font-light leading-relaxed">
            Let's talk about your next campaign, product launch, or brand refresh.
            We're based in Chennai and work with brands across India.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-5 bg-gold-500 text-white text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-600 transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/30 hover:-translate-y-0.5"
          >
            Get a Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Google Maps — Chennai */}
      <section className="h-72 w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497699.99741426!2d79.72929959999999!3d13.047779099999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Sumor Photography — Chennai"
        />
      </section>
    </PublicLayout>
  );
}
