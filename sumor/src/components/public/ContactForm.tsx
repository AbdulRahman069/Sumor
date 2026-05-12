'use client';
// src/components/public/ContactForm.tsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15).regex(/^[+\d\s-]+$/),
  company: z.string().min(1, 'Company name is required').max(200),
  message: z.string().min(10).max(2000),
});
type FormData = z.infer<typeof schema>;

const SERVICE_OPTIONS = [
  'Brand & Product Photography',
  'Fashion & Apparel Shoots',
  'Food & Beverage Photography',
  'Corporate & Event Coverage',
  'Fragrance & Luxury Goods',
  'Video Production',
  'Other / Not Sure Yet',
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) { setSubmitted(true); reset(); }
      else { const e = await res.json(); toast.error(e.message || 'Something went wrong'); }
    } catch { toast.error('Network error'); }
    finally { setLoading(false); }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-80 text-center py-16">
        <CheckCircle className="text-gold-500 mb-6" size={56} />
        <h3 className="font-serif text-3xl text-charcoal mb-4">Brief Received!</h3>
        <p className="text-stone-500 font-light max-w-sm leading-relaxed">
          Thank you for reaching out. Our studio team will review your brief and get back to you within 24 hours.
        </p>
      </div>
    );
  }

  const inputClass = "w-full px-4 py-3.5 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 transition-colors font-sans bg-white";
  const labelClass = "block text-[10px] uppercase tracking-widest text-stone-500 font-sans mb-2";
  const errorClass = "text-red-500 text-xs mt-1.5";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Your Name *</label>
          <input {...register('name')} className={inputClass} placeholder="Full name" />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Company / Brand *</label>
          <input {...register('company')} className={inputClass} placeholder="Brand or agency name" />
          {errors.company && <p className={errorClass}>{errors.company.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Email Address *</label>
          <input {...register('email')} type="email" className={inputClass} placeholder="your@company.com" />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Phone Number *</label>
          <input {...register('phone')} type="tel" className={inputClass} placeholder="+91 98765 43210" />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>Tell Us About Your Project *</label>
        <textarea
          {...register('message')}
          rows={6}
          className={`${inputClass} resize-none`}
          placeholder="Describe your brand, the type of shoot you need, timeline, location preferences, and any references that inspire you..."
        />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-charcoal text-white text-[10px] tracking-[0.3em] uppercase font-sans hover:bg-gold-500 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Sending Brief...' : 'Submit Brief'}
      </button>

      <p className="text-stone-400 text-xs text-center font-light">
        We respond within 24 hours on business days · Based in Chennai, India
      </p>
    </form>
  );
}
