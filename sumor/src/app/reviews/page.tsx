import { Metadata } from 'next';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import PublicLayout from '@/components/public/PublicLayout';
import { Star, Quote, Building2 } from 'lucide-react';
import { getInitials } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Client Testimonials | Sumor Photography Chennai',
  description: 'Read what leading Indian brands say about working with Sumor Photography — Chennai\'s B2B visual studio.',
};
export const revalidate = 60;

export default async function ReviewsPage() {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } });
  const avg = reviews.length ? (reviews.reduce((s,r) => s + r.rating, 0) / reviews.length).toFixed(1) : '5.0';

  return (
    <PublicLayout>
      <section className="relative h-72 sm:h-96 flex items-center justify-center overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1920&q=85" alt="Reviews" fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center text-white">
          <p className="text-[10px] tracking-[0.5em] text-gold-400 uppercase font-sans mb-4">What Brands Say</p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light">Client Testimonials</h1>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <div className="w-1.5 h-1.5 bg-gold-500 rotate-45" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          <div><div className="font-serif text-5xl text-gold-600 font-light">{avg}</div>
            <div className="flex justify-center gap-1 mt-2 mb-1">{[1,2,3,4,5].map(i => <Star key={i} size={13} className="text-gold-500 fill-gold-500" />)}</div>
            <p className="text-stone-500 text-xs uppercase tracking-wider font-sans">Avg Rating</p>
          </div>
          <div><div className="font-serif text-5xl text-gold-600 font-light">{reviews.length}+</div><p className="text-stone-500 text-xs uppercase tracking-wider font-sans mt-3">Happy Brands</p></div>
          <div><div className="font-serif text-5xl text-gold-600 font-light">200+</div><p className="text-stone-500 text-xs uppercase tracking-wider font-sans mt-3">Projects</p></div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white border border-stone-100 hover:border-gold-200 p-8 shadow-sm hover:shadow-lg transition-all duration-300">
              <Quote className="text-gold-200 mb-4" size={28} />
              <div className="flex gap-1 mb-5">{[1,2,3,4,5].map(i => <Star key={i} size={12} className={i <= review.rating ? 'text-gold-500 fill-gold-500' : 'text-stone-200 fill-stone-200'} />)}</div>
              <p className="text-stone-600 text-sm leading-relaxed font-light italic mb-8">"{review.review}"</p>
              <div className="flex items-center gap-4 pt-5 border-t border-stone-100">
                <div className="w-11 h-11 bg-gold-100 rounded-full flex items-center justify-center text-gold-700 font-serif font-semibold">{getInitials(review.name)}</div>
                <div>
                  <p className="font-serif text-charcoal text-sm">{review.name}</p>
                  {review.company && <p className="text-stone-400 text-xs font-sans mt-0.5 flex items-center gap-1"><Building2 size={10} />{review.company}</p>}
                </div>
              </div>
            </div>
          ))}
          {reviews.length === 0 && <div className="col-span-3 text-center py-24 text-stone-400 font-serif text-xl">No testimonials yet.</div>}
        </div>
      </section>
    </PublicLayout>
  );
}
