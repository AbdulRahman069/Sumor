'use client';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { homepageSchema, type HomepageFormData } from '@/lib/validations';
import { Save, Eye, Film } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function AdminHomepagePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<HomepageFormData>({
    resolver: zodResolver(homepageSchema), defaultValues: { featuredIds: [] },
  });

  useEffect(() => {
    fetch('/api/homepage').then(r => r.json()).then(d => {
      if (d.homepage) reset({ heroTitle: d.homepage.heroTitle, heroSubtitle: d.homepage.heroSubtitle, tagline: d.homepage.tagline, featuredIds: d.homepage.featuredIds || [] });
    }).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (data: HomepageFormData) => {
    setSaving(true);
    try {
      const res = await fetch('/api/homepage', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) toast.success('Homepage updated!');
      else toast.error('Failed to update');
    } catch { toast.error('Error saving'); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="h-64 skeleton rounded-xl" />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="font-serif text-3xl text-charcoal">Homepage Editor</h1><p className="text-stone-400 text-sm mt-1">Edit text content for the homepage</p></div>
        <Link href="/" target="_blank" className="flex items-center gap-2 text-sm text-stone-500 hover:text-gold-600"><Eye size={16} />Preview</Link>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8 flex items-start gap-3">
        <Film size={16} className="text-blue-500 mt-0.5 shrink-0" />
        <p className="text-sm text-blue-700">
          Hero slideshow images are managed separately in <Link href="/admin/slides" className="underline font-medium">Hero Slides</Link>.
          This page controls the text overlay on the slideshow.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
        <div className="bg-white border border-stone-100 rounded-xl p-6 space-y-5">
          <h2 className="font-serif text-xl text-charcoal pb-4 border-b border-stone-100">Slideshow Text Overlay</h2>
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-500 font-sans mb-2">Main Headline *</label>
            <input {...register('heroTitle')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" />
            {errors.heroTitle && <p className="text-red-500 text-xs mt-1">{errors.heroTitle.message}</p>}
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-500 font-sans mb-2">Subheadline *</label>
            <textarea {...register('heroSubtitle')} rows={2} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 resize-none" />
          </div>
        </div>

        <div className="bg-white border border-stone-100 rounded-xl p-6">
          <h2 className="font-serif text-xl text-charcoal pb-4 border-b border-stone-100 mb-5">Brand Tagline</h2>
          <input {...register('tagline')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" />
          <p className="text-stone-400 text-xs mt-1.5">Displayed in the dark band below the slideshow</p>
        </div>

        <button type="submit" disabled={saving} className="flex items-center gap-2 px-8 py-3.5 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors disabled:opacity-50">
          <Save size={16} />{saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
