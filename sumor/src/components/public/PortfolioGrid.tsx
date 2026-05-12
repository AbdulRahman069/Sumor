'use client';
// src/components/public/PortfolioGrid.tsx
import { useState } from 'react';
import Image from 'next/image';
import { Play, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PortfolioItem {
  id: string;
  brand: string;
  category: string;
  description?: string | null;
  images: string[];
  videoUrl?: string | null;
  featured: boolean;
}

interface Props {
  items: PortfolioItem[];
}

const CATEGORIES = [
  { key: 'all', label: 'All Work' },
  { key: 'clothing', label: 'Fashion & Apparel' },
  { key: 'perfume', label: 'Luxury & Fragrance' },
  { key: 'food', label: 'Food & Beverage' },
  { key: 'events', label: 'Events' },
  { key: 'commercial', label: 'Commercial' },
];

export default function PortfolioGrid({ items }: Props) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightbox, setLightbox] = useState<{ item: PortfolioItem; imgIndex: number } | null>(null);

  const filtered =
    activeCategory === 'all'
      ? items
      : items.filter((i) => i.category === activeCategory);

  const openLightbox = (item: PortfolioItem, imgIndex: number) => {
    setLightbox({ item, imgIndex });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = '';
  };

  const lbNext = () => {
    if (!lightbox) return;
    const max = lightbox.item.images.length - 1;
    setLightbox({ ...lightbox, imgIndex: lightbox.imgIndex < max ? lightbox.imgIndex + 1 : 0 });
  };

  const lbPrev = () => {
    if (!lightbox) return;
    const max = lightbox.item.images.length - 1;
    setLightbox({ ...lightbox, imgIndex: lightbox.imgIndex > 0 ? lightbox.imgIndex - 1 : max });
  };

  return (
    <div>
      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap justify-center mb-12">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={cn(
              'px-5 py-2 text-[10px] tracking-[0.3em] uppercase font-sans transition-all duration-300',
              activeCategory === cat.key
                ? 'bg-charcoal text-white'
                : 'border border-stone-200 text-stone-500 hover:border-gold-400 hover:text-gold-600'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
        {filtered.map((item, idx) => {
          const isFeatured = item.featured && idx % 5 === 0;
          return (
            <div
              key={item.id}
              className={cn(
                'group relative overflow-hidden bg-stone-900 cursor-pointer',
                isFeatured ? 'sm:col-span-2 sm:row-span-2' : ''
              )}
              style={{ aspectRatio: isFeatured ? '16/9' : '4/3' }}
              onClick={() => openLightbox(item, 0)}
            >
              {item.images[0] && (
                <Image
                  src={item.images[0]}
                  alt={item.brand}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              )}

              {/* Video badge */}
              {item.videoUrl && (
                <div className="absolute top-4 right-4 w-8 h-8 bg-gold-500/90 rounded-full flex items-center justify-center z-10">
                  <Play size={12} fill="white" className="text-white ml-0.5" />
                </div>
              )}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <p className="text-[9px] tracking-[0.4em] text-gold-400 uppercase font-sans mb-1">
                    {CATEGORIES.find((c) => c.key === item.category)?.label}
                  </p>
                  <h3 className="font-serif text-xl text-white mb-1">{item.brand}</h3>
                  {item.description && (
                    <p className="text-white/60 text-xs font-light line-clamp-2">{item.description}</p>
                  )}
                  <div className="flex items-center gap-1.5 mt-3 text-gold-400">
                    <ZoomIn size={12} />
                    <span className="text-[9px] tracking-wider uppercase font-sans">
                      {item.images.length} {item.images.length === 1 ? 'image' : 'images'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-24 text-stone-400">
          <p className="font-serif text-xl">No work in this category yet.</p>
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:border-gold-500 hover:text-gold-400 transition-colors"
          >
            <X size={18} />
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full mx-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video or Image */}
            {lightbox.item.videoUrl && lightbox.imgIndex === 0 ? (
              <video
                src={lightbox.item.videoUrl}
                controls
                autoPlay
                className="w-full max-h-[70vh] object-contain"
              />
            ) : (
              <div className="relative" style={{ aspectRatio: '16/10' }}>
                <Image
                  src={lightbox.item.images[lightbox.imgIndex]}
                  alt={lightbox.item.brand}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>
            )}

            {/* Caption */}
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-[9px] tracking-[0.4em] text-gold-400 uppercase font-sans">
                  {CATEGORIES.find((c) => c.key === lightbox.item.category)?.label}
                </p>
                <h3 className="font-serif text-2xl text-white mt-1">{lightbox.item.brand}</h3>
                {lightbox.item.description && (
                  <p className="text-stone-400 text-sm mt-1 font-light">{lightbox.item.description}</p>
                )}
              </div>
              <span className="text-stone-500 text-sm font-sans">
                {lightbox.imgIndex + 1} / {lightbox.item.images.length}
              </span>
            </div>

            {/* Thumbnails */}
            {lightbox.item.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                {lightbox.item.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox({ ...lightbox, imgIndex: i })}
                    className={cn(
                      'relative w-16 h-12 shrink-0 overflow-hidden border-2 transition-colors',
                      i === lightbox.imgIndex ? 'border-gold-500' : 'border-transparent'
                    )}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Arrows */}
          {lightbox.item.images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); lbPrev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:border-gold-500 hover:text-gold-400 transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); lbNext(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:border-gold-500 hover:text-gold-400 transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
