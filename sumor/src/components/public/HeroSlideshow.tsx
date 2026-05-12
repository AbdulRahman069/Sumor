'use client';
// src/components/public/HeroSlideshow.tsx
import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Slide {
  id: string;
  mediaUrl: string;
  mediaType: string; // 'image' | 'gif' | 'video'
  headline?: string | null;
  subline?: string | null;
}

interface Props {
  slides: Slide[];
  heroTitle: string;
  heroSubtitle: string;
}

export default function HeroSlideshow({ slides, heroTitle, heroSubtitle }: Props) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = slides.length;

  const goTo = useCallback(
    (index: number) => {
      if (transitioning || index === current) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(index);
        setTransitioning(false);
      }, 600);
    },
    [current, transitioning]
  );

  const next = useCallback(() => goTo((current + 1) % total), [current, total, goTo]);
  const prev = useCallback(() => goTo((current - 1 + total) % total), [current, total, goTo]);

  // Auto-advance: 6s for images/gifs, wait for video to end
  useEffect(() => {
    const slide = slides[current];
    if (!slide) return;

    if (slide.mediaType === 'video') {
      const vid = videoRefs.current[current];
      if (vid) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
        const onEnd = () => next();
        vid.addEventListener('ended', onEnd);
        return () => vid.removeEventListener('ended', onEnd);
      }
    } else {
      timerRef.current = setTimeout(next, 6000);
      return () => { if (timerRef.current) clearTimeout(timerRef.current); };
    }
  }, [current, slides, next]);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  if (!slides.length) {
    return (
      <section className="relative h-screen min-h-[600px] flex items-center justify-center bg-charcoal">
        <DefaultHeroContent heroTitle={heroTitle} heroSubtitle={heroSubtitle} />
      </section>
    );
  }

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={cn(
            'absolute inset-0 transition-opacity duration-700',
            i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          )}
        >
          {/* Media */}
          {slide.mediaType === 'video' ? (
            <video
              ref={(el) => { videoRefs.current[i] = el; }}
              src={slide.mediaUrl}
              muted
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            /* Both 'image' and 'gif' — use <img> for GIF to preserve animation */
            slide.mediaType === 'gif' ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={slide.mediaUrl}
                alt={slide.headline || 'Hero'}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <Image
                src={slide.mediaUrl}
                alt={slide.headline || 'Hero'}
                fill
                priority={i === 0}
                className="object-cover"
                sizes="100vw"
              />
            )
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />

          {/* Slide caption */}
          {(slide.headline || slide.subline) && (
            <div
              className={cn(
                'absolute bottom-32 left-12 lg:left-20 z-20 transition-all duration-700 delay-300',
                i === current && !transitioning
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              )}
            >
              {slide.headline && (
                <p className="text-xs tracking-[0.4em] text-gold-400 uppercase font-sans mb-2">
                  {slide.headline}
                </p>
              )}
              {slide.subline && (
                <p className="font-serif text-white/80 text-lg font-light italic">
                  {slide.subline}
                </p>
              )}
            </div>
          )}
        </div>
      ))}

      {/* Main hero text — always on top */}
      <div
        className={cn(
          'relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-6',
          'transition-all duration-1000',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gold-500/60" />
            <p className="text-[10px] tracking-[0.6em] text-gold-400 uppercase font-sans">
              Sumor Photography · Chennai
            </p>
            <div className="h-px w-12 bg-gold-500/60" />
          </div>

          <h1
            className={cn(
              'font-serif text-5xl sm:text-6xl lg:text-8xl font-light leading-[1.05] mb-8',
              'transition-all duration-1000 delay-200',
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            {heroTitle}
          </h1>

          <p
            className={cn(
              'text-lg sm:text-xl text-white/75 font-light mb-12 max-w-2xl mx-auto leading-relaxed font-sans',
              'transition-all duration-1000 delay-400',
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
          >
            {heroSubtitle}
          </p>

          <div
            className={cn(
              'flex flex-col sm:flex-row gap-4 justify-center',
              'transition-all duration-1000 delay-600',
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
          >
            <a
              href="/contact"
              className="px-10 py-4 bg-gold-500 text-white text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-600 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-0.5"
            >
              Get a Quote
            </a>
            <a
              href="#portfolio"
              className="px-10 py-4 border border-white/30 text-white text-[10px] tracking-[0.3em] uppercase font-sans hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
            >
              View Our Work
            </a>
          </div>
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute top-1/2 -translate-y-1/2 right-8 z-30 flex flex-col items-center gap-3 hidden lg:flex">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={cn(
              'transition-all duration-300',
              i === current
                ? 'w-px h-10 bg-gold-500'
                : 'w-px h-4 bg-white/30 hover:bg-white/60'
            )}
          />
        ))}
      </div>

      {/* Dot indicators mobile */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 lg:hidden">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={cn(
              'rounded-full transition-all duration-300',
              i === current ? 'w-6 h-1 bg-gold-500' : 'w-1.5 h-1.5 bg-white/40'
            )}
          />
        ))}
      </div>

      {/* Arrow controls */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-500 hover:text-gold-400 transition-all duration-300 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-500 hover:text-gold-400 transition-all duration-300 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5 text-white/40 animate-bounce">
        <span className="text-[9px] tracking-[0.4em] uppercase font-sans">Scroll</span>
        <ChevronDown size={14} />
      </div>
    </section>
  );
}

function DefaultHeroContent({ heroTitle, heroSubtitle }: { heroTitle: string; heroSubtitle: string }) {
  return (
    <div className="text-center text-white px-6">
      <h1 className="font-serif text-6xl font-light mb-6">{heroTitle}</h1>
      <p className="text-white/70 text-xl font-light">{heroSubtitle}</p>
    </div>
  );
}
