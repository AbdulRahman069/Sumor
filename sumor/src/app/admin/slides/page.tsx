'use client';
// src/app/admin/slides/page.tsx
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, Eye, EyeOff, Image as ImageIcon, Film, Gif } from 'lucide-react';
import { useForm } from 'react-hook-form';
import Image from 'next/image';
import toast from 'react-hot-toast';

interface Slide {
  id: string;
  mediaUrl: string;
  mediaType: 'image' | 'gif' | 'video';
  headline: string | null;
  subline: string | null;
  order: number;
  active: boolean;
}

const MEDIA_TYPE_ICONS = {
  image: ImageIcon,
  gif: ImageIcon,
  video: Film,
};

const MEDIA_TYPE_LABELS = {
  image: 'Image',
  gif: 'GIF',
  video: 'Video',
};

export default function AdminSlidesPage() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { register, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: { mediaUrl: '', mediaType: 'image', headline: '', subline: '', order: 0, active: true },
  });

  const mediaType = watch('mediaType');

  const fetchSlides = async () => {
    try {
      const res = await fetch('/api/slides');
      const data = await res.json();
      setSlides(data.slides || []);
    } catch { toast.error('Failed to load slides'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchSlides(); }, []);

  const onSubmit = async (data: any) => {
    try {
      const url = editingId ? `/api/slides/${editingId}` : '/api/slides';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, order: Number(data.order) }) });
      if (res.ok) {
        toast.success(editingId ? 'Slide updated!' : 'Slide added!');
        setShowForm(false); setEditingId(null); reset();
        fetchSlides();
      } else toast.error('Failed to save slide');
    } catch { toast.error('Error saving'); }
  };

  const handleEdit = (slide: Slide) => {
    setValue('mediaUrl', slide.mediaUrl);
    setValue('mediaType', slide.mediaType);
    setValue('headline', slide.headline || '');
    setValue('subline', slide.subline || '');
    setValue('order', slide.order);
    setValue('active', slide.active);
    setEditingId(slide.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this slide?')) return;
    const res = await fetch(`/api/slides/${id}`, { method: 'DELETE' });
    if (res.ok) { toast.success('Deleted'); setSlides(slides.filter(s => s.id !== id)); }
  };

  const toggleActive = async (slide: Slide) => {
    const res = await fetch(`/api/slides/${slide.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !slide.active }),
    });
    if (res.ok) setSlides(slides.map(s => s.id === slide.id ? { ...s, active: !s.active } : s));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-charcoal">Hero Slides</h1>
          <p className="text-stone-400 text-sm mt-1">Manage homepage slideshow — supports images, GIFs, and videos</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); reset(); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors"
        >
          <Plus size={16} /> Add Slide
        </button>
      </div>

      {/* Type guide */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { icon: ImageIcon, type: 'Image', desc: 'JPG, PNG, WebP — standard hero photography', color: 'bg-blue-50 text-blue-600' },
          { icon: ImageIcon, type: 'GIF', desc: 'Animated GIF — cinemagraphs and looping motion', color: 'bg-purple-50 text-purple-600' },
          { icon: Film, type: 'Video', desc: 'MP4 video — muted autoplay, loops to next slide', color: 'bg-gold-50 text-gold-600' },
        ].map(({ icon: Icon, type, desc, color }) => (
          <div key={type} className="bg-white border border-stone-100 rounded-xl p-4 flex items-start gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
              <Icon size={16} />
            </div>
            <div>
              <p className="text-sm font-medium text-charcoal">{type}</p>
              <p className="text-xs text-stone-400 mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-serif text-xl text-charcoal">{editingId ? 'Edit Slide' : 'New Slide'}</h2>
              <button onClick={() => setShowForm(false)}><X size={20} className="text-stone-400" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              {/* Media Type */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-3">Media Type *</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['image', 'gif', 'video'] as const).map((type) => {
                    const Icon = MEDIA_TYPE_ICONS[type];
                    return (
                      <label
                        key={type}
                        className={`flex flex-col items-center gap-2 p-3 border-2 cursor-pointer rounded-lg transition-colors ${mediaType === type ? 'border-gold-500 bg-gold-50' : 'border-stone-200 hover:border-stone-400'}`}
                      >
                        <input {...register('mediaType')} type="radio" value={type} className="hidden" />
                        <Icon size={20} className={mediaType === type ? 'text-gold-600' : 'text-stone-400'} />
                        <span className={`text-xs font-sans ${mediaType === type ? 'text-gold-700' : 'text-stone-500'}`}>
                          {MEDIA_TYPE_LABELS[type]}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* URL */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">
                  {mediaType === 'video' ? 'Video URL (MP4)' : mediaType === 'gif' ? 'GIF URL' : 'Image URL'} *
                </label>
                <input
                  {...register('mediaUrl', { required: true })}
                  className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500"
                  placeholder={mediaType === 'video' ? 'https://example.com/video.mp4' : 'https://...'}
                />
                <p className="text-stone-400 text-xs mt-1.5">
                  {mediaType === 'video'
                    ? 'Upload video to Media Library first, then paste the URL here.'
                    : mediaType === 'gif'
                    ? 'Upload GIF to Media Library first, then paste the URL here.'
                    : 'Upload image to Media Library or use an external URL.'}
                </p>
              </div>

              {/* Preview */}
              {watch('mediaUrl') && mediaType !== 'video' && (
                <div className="relative h-40 bg-stone-100 overflow-hidden rounded-lg">
                  <img src={watch('mediaUrl')} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Category Label</label>
                  <input {...register('headline')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" placeholder="e.g. Fashion & Apparel" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Subline</label>
                  <input {...register('subline')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" placeholder="e.g. Elevating Tamil Nadu's brands" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Display Order</label>
                  <input {...register('order')} type="number" className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" />
                </div>
                <div className="flex items-end pb-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input {...register('active')} type="checkbox" className="w-4 h-4 accent-gold-500" />
                    <span className="text-sm text-stone-600">Active (show in slideshow)</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 py-3 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors flex items-center justify-center gap-2">
                  <Save size={16} /> {editingId ? 'Update Slide' : 'Add Slide'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 border border-stone-200 text-sm text-stone-500 hover:border-stone-400">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Slides list */}
      {loading ? (
        <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-28 skeleton rounded-xl" />)}</div>
      ) : (
        <div className="space-y-3">
          {slides.map((slide) => {
            const Icon = MEDIA_TYPE_ICONS[slide.mediaType];
            return (
              <div key={slide.id} className={`bg-white border rounded-xl overflow-hidden flex items-stretch gap-0 ${slide.active ? 'border-stone-100' : 'border-stone-100 opacity-60'}`}>
                {/* Thumbnail */}
                <div className="relative w-40 shrink-0 bg-stone-100">
                  {slide.mediaType === 'video' ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-stone-800">
                      <Film className="text-stone-400" size={28} />
                    </div>
                  ) : (
                    <img src={slide.mediaUrl} alt="" className="w-full h-full object-cover" />
                  )}
                  <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/60 text-white text-[9px] uppercase tracking-wider rounded flex items-center gap-1">
                    <Icon size={9} />
                    {MEDIA_TYPE_LABELS[slide.mediaType]}
                  </div>
                </div>
                {/* Info */}
                <div className="flex-1 p-5 flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-stone-400 font-sans">#{slide.order}</span>
                      {!slide.active && <span className="text-xs bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">Hidden</span>}
                    </div>
                    <p className="font-serif text-charcoal">{slide.headline || <span className="text-stone-400 font-sans text-sm italic">No headline</span>}</p>
                    {slide.subline && <p className="text-stone-500 text-sm mt-0.5 font-light">{slide.subline}</p>}
                    <p className="text-stone-300 text-xs mt-2 font-mono truncate max-w-xs">{slide.mediaUrl}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => toggleActive(slide)} className={`p-2 border rounded-lg transition-colors ${slide.active ? 'border-stone-200 text-stone-400 hover:border-stone-400' : 'border-green-300 text-green-600 hover:border-green-500'}`}>
                      {slide.active ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                    <button onClick={() => handleEdit(slide)} className="p-2 border border-stone-200 rounded-lg text-stone-400 hover:border-gold-400 hover:text-gold-600 transition-colors">
                      <Edit2 size={15} />
                    </button>
                    <button onClick={() => handleDelete(slide.id)} className="p-2 border border-stone-200 rounded-lg text-stone-400 hover:border-red-400 hover:text-red-500 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {slides.length === 0 && (
            <div className="text-center py-20 text-stone-400">
              <Film size={40} className="mx-auto mb-4 opacity-30" />
              <p>No slides yet. Add your first hero slide.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
