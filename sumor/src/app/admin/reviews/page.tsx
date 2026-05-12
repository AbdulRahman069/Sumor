'use client';
// src/app/admin/reviews/page.tsx
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, Star } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reviewSchema, type ReviewFormData } from '@/lib/validations';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Review {
  id: string;
  name: string;
  rating: number;
  photo: string | null;
  review: string;
  featured: boolean;
  createdAt: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { register, handleSubmit, reset, control, setValue, formState: { errors } } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 5, featured: false },
  });

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      setReviews(data.reviews || []);
    } catch { toast.error('Failed to load reviews'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchReviews(); }, []);

  const onSubmit = async (data: ReviewFormData) => {
    try {
      const url = editingId ? `/api/reviews/${editingId}` : '/api/reviews';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success(editingId ? 'Review updated!' : 'Review created!');
        setShowForm(false);
        setEditingId(null);
        reset();
        fetchReviews();
      }
    } catch { toast.error('Error saving review'); }
  };

  const handleEdit = (review: Review) => {
    setValue('name', review.name);
    setValue('rating', review.rating);
    setValue('review', review.review);
    setValue('photo', review.photo || '');
    setValue('featured', review.featured);
    setEditingId(review.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this review?')) return;
    const res = await fetch(`/api/reviews/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Review deleted');
      setReviews(reviews.filter(r => r.id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-charcoal">Reviews</h1>
          <p className="text-stone-400 text-sm mt-1">{reviews.length} reviews</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); reset({ rating: 5, featured: false }); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors"
        >
          <Plus size={16} />
          Add Review
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-serif text-xl text-charcoal">{editingId ? 'Edit Review' : 'New Review'}</h2>
              <button onClick={() => setShowForm(false)}><X size={20} className="text-stone-400" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Client Name *</label>
                <input {...register('name')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Rating *</label>
                <Controller
                  name="rating"
                  control={control}
                  render={({ field }) => (
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map(n => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => field.onChange(n)}
                          className={n <= field.value ? 'text-gold-500' : 'text-stone-200'}
                        >
                          <Star size={24} fill={n <= field.value ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                  )}
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Review *</label>
                <textarea {...register('review')} rows={4} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 resize-none" />
                {errors.review && <p className="text-red-500 text-xs mt-1">{errors.review.message}</p>}
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Photo URL (Optional)</label>
                <input {...register('photo')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" placeholder="https://..." />
              </div>
              <div className="flex items-center gap-3">
                <input {...register('featured')} type="checkbox" id="featured" className="w-4 h-4 accent-gold-500" />
                <label htmlFor="featured" className="text-sm text-stone-600">Feature on homepage</label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 py-3 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors flex items-center justify-center gap-2">
                  <Save size={16} />
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 border border-stone-200 text-sm text-stone-500 hover:border-stone-400">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reviews List */}
      {loading ? (
        <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-32 skeleton rounded-xl" />)}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map(review => (
            <div key={review.id} className="bg-white border border-stone-100 rounded-xl p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <p className="font-serif text-charcoal">{review.name}</p>
                  <div className="flex gap-0.5 mt-1">
                    {[1,2,3,4,5].map(n => (
                      <Star key={n} size={12} className={n <= review.rating ? 'text-gold-500 fill-gold-500' : 'text-stone-200 fill-stone-200'} />
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  {review.featured && <span className="text-xs bg-gold-100 text-gold-700 px-2 py-0.5 rounded-full">Featured</span>}
                  <button onClick={() => handleEdit(review)} className="p-1.5 border border-stone-200 rounded-lg text-stone-400 hover:text-gold-600 hover:border-gold-400"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(review.id)} className="p-1.5 border border-stone-200 rounded-lg text-stone-400 hover:text-red-500 hover:border-red-400"><Trash2 size={14} /></button>
                </div>
              </div>
              <p className="text-stone-500 text-sm line-clamp-3 italic">"{review.review}"</p>
              <p className="text-stone-300 text-xs mt-3">{formatDate(review.createdAt)}</p>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="col-span-2 text-center py-24 text-stone-400">
              <Star size={40} className="mx-auto mb-4 opacity-30" />
              <p>No reviews yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
