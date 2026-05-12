'use client';
// src/app/admin/portfolio/page.tsx
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, Star, Play } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const CATEGORIES = [
  { value: 'clothing', label: 'Fashion & Apparel' },
  { value: 'perfume', label: 'Luxury & Fragrance' },
  { value: 'food', label: 'Food & Beverage' },
  { value: 'events', label: 'Events' },
  { value: 'commercial', label: 'Commercial' },
];

interface PortfolioItem {
  id: string;
  brand: string;
  category: string;
  description: string | null;
  images: string[];
  videoUrl: string | null;
  featured: boolean;
  order: number;
}

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageInputs, setImageInputs] = useState(['']);

  const { register, handleSubmit, reset, setValue } = useForm({
    defaultValues: { brand: '', category: 'clothing', description: '', videoUrl: '', featured: false, order: 0 },
  });

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/portfolio');
      const data = await res.json();
      setItems(data.items || []);
    } catch { toast.error('Failed to load portfolio'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchItems(); }, []);

  const onSubmit = async (data: any) => {
    const images = imageInputs.filter(u => u.trim());
    try {
      const url = editingId ? `/api/portfolio/${editingId}` : '/api/portfolio';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, images, order: Number(data.order), videoUrl: data.videoUrl || null }),
      });
      if (res.ok) {
        toast.success(editingId ? 'Updated!' : 'Created!');
        setShowForm(false); setEditingId(null); reset(); setImageInputs(['']);
        fetchItems();
      } else toast.error('Failed to save');
    } catch { toast.error('Error saving'); }
  };

  const handleEdit = (item: PortfolioItem) => {
    setValue('brand', item.brand);
    setValue('category', item.category);
    setValue('description', item.description || '');
    setValue('videoUrl', item.videoUrl || '');
    setValue('featured', item.featured);
    setValue('order', item.order);
    setImageInputs(item.images.length ? item.images : ['']);
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this portfolio item?')) return;
    const res = await fetch(`/api/portfolio/${id}`, { method: 'DELETE' });
    if (res.ok) { toast.success('Deleted'); setItems(items.filter(i => i.id !== id)); }
  };

  const catLabel = (key: string) => CATEGORIES.find(c => c.value === key)?.label || key;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-charcoal">Portfolio</h1>
          <p className="text-stone-400 text-sm mt-1">{items.length} brand projects</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); reset(); setImageInputs(['']); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors"
        >
          <Plus size={16} /> Add Project
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-serif text-xl text-charcoal">{editingId ? 'Edit Project' : 'New Portfolio Project'}</h2>
              <button onClick={() => setShowForm(false)}><X size={20} className="text-stone-400" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Brand Name *</label>
                  <input {...register('brand', { required: true })} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" placeholder="e.g. Raymond" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Category *</label>
                  <select {...register('category')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 bg-white">
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Project Description</label>
                <textarea {...register('description')} rows={3} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 resize-none" placeholder="Brief description of the project..." />
              </div>

              {/* Image URLs */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Image URLs</label>
                <div className="space-y-2">
                  {imageInputs.map((url, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        value={url}
                        onChange={e => {
                          const updated = [...imageInputs];
                          updated[idx] = e.target.value;
                          setImageInputs(updated);
                        }}
                        className="flex-1 px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500"
                        placeholder={`Image ${idx + 1} URL (from Media Library or external)`}
                      />
                      {imageInputs.length > 1 && (
                        <button type="button" onClick={() => setImageInputs(imageInputs.filter((_, i) => i !== idx))}
                          className="px-3 border border-stone-200 text-stone-400 hover:border-red-400 hover:text-red-500">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={() => setImageInputs([...imageInputs, ''])}
                    className="text-xs text-gold-600 hover:text-gold-700 flex items-center gap-1 font-sans">
                    <Plus size={12} /> Add another image
                  </button>
                </div>
                <p className="text-stone-400 text-xs mt-1">Upload images to Media Library first, then paste the URLs here.</p>
              </div>

              {/* Video URL */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">
                  Video URL (Optional)
                </label>
                <input {...register('videoUrl')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" placeholder="https://... (MP4 from Media Library)" />
                <p className="text-stone-400 text-xs mt-1">If provided, a play button will appear on this portfolio item.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Display Order</label>
                  <input {...register('order')} type="number" className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" />
                </div>
                <div className="flex items-end pb-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input {...register('featured')} type="checkbox" className="w-4 h-4 accent-gold-500" />
                    <span className="text-sm text-stone-600">Featured (larger card)</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 py-3 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors flex items-center justify-center gap-2">
                  <Save size={16} /> {editingId ? 'Update' : 'Create'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 border border-stone-200 text-sm text-stone-500">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category groups */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">{[1,2,3,4,5,6].map(i => <div key={i} className="h-48 skeleton rounded-xl" />)}</div>
      ) : (
        <div className="space-y-8">
          {CATEGORIES.map(cat => {
            const catItems = items.filter(i => i.category === cat.value);
            if (!catItems.length) return null;
            return (
              <div key={cat.value}>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="font-serif text-xl text-charcoal">{cat.label}</h2>
                  <span className="text-xs text-stone-400 font-sans">{catItems.length} projects</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {catItems.map(item => (
                    <div key={item.id} className="bg-white border border-stone-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow group">
                      {/* Thumbnail */}
                      <div className="relative h-44 bg-stone-100">
                        {item.images[0] ? (
                          <img src={item.images[0]} alt={item.brand} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-stone-300 text-sm">No image</div>
                        )}
                        {item.videoUrl && (
                          <div className="absolute top-3 right-3 w-7 h-7 bg-gold-500 rounded-full flex items-center justify-center">
                            <Play size={11} fill="white" className="text-white ml-0.5" />
                          </div>
                        )}
                        {item.featured && (
                          <div className="absolute top-3 left-3 flex items-center gap-1 bg-gold-500 text-white text-[9px] px-2 py-0.5 rounded-full">
                            <Star size={9} fill="white" /> Featured
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                          <button onClick={() => handleEdit(item)} className="p-2 bg-white rounded-lg text-charcoal hover:bg-gold-500 hover:text-white transition-colors">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => handleDelete(item.id)} className="p-2 bg-white rounded-lg text-charcoal hover:bg-red-500 hover:text-white transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-serif text-charcoal">{item.brand}</h3>
                        <p className="text-stone-400 text-xs mt-0.5 line-clamp-2 font-light">{item.description}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-[9px] text-stone-400 font-sans">{item.images.length} images</span>
                          <span className="text-[9px] text-stone-300 font-sans">#{item.order}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {items.length === 0 && (
            <div className="text-center py-24 text-stone-400">
              <p className="font-serif text-xl">No portfolio items yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
