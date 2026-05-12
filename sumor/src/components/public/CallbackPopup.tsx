'use client';
// src/components/public/CallbackPopup.tsx
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Phone, CheckCircle, Building2 } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15).regex(/^[+\d\s-]+$/, 'Invalid phone'),
  company: z.string().optional(),
});
type FormData = z.infer<typeof schema>;
const STORAGE_KEY = 'sumor-callback-v2';

export default function CallbackPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    let shown = false;
    const timer = setTimeout(() => { if (!shown) { shown = true; setIsOpen(true); } }, 10000);
    const onScroll = () => {
      if (shown) return;
      const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (pct >= 50) { shown = true; setIsOpen(true); clearTimeout(timer); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', onScroll); };
  }, []);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) { setSubmitted(true); localStorage.setItem(STORAGE_KEY, 'true'); reset(); }
      else { const e = await res.json(); toast.error(e.message || 'Something went wrong'); }
    } catch { toast.error('Network error'); }
    finally { setLoading(false); }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      <div className="relative bg-white w-full max-w-md shadow-2xl overflow-hidden animate-fade-up">
        <div className="h-1 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400" />
        <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-charcoal transition-colors">
          <X size={20} />
        </button>
        <div className="p-8">
          {submitted ? (
            <div className="text-center py-6">
              <CheckCircle className="text-gold-500 mx-auto mb-4" size={48} />
              <h3 className="font-serif text-2xl text-charcoal mb-2">We'll Be in Touch!</h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                Our studio team in Chennai will call you back within one business day.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-7">
                <div className="w-12 h-12 bg-gold-50 flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-gold-500" size={20} />
                </div>
                <h3 className="font-serif text-2xl text-charcoal mb-2">Request a Callback</h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Leave your details and our studio team will call you back to discuss your brand's photography needs.
                </p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {[
                  { field: 'name', type: 'text', placeholder: 'Your Name' },
                  { field: 'company', type: 'text', placeholder: 'Company / Brand (optional)' },
                  { field: 'email', type: 'email', placeholder: 'Email Address' },
                  { field: 'phone', type: 'tel', placeholder: 'Phone Number' },
                ].map(({ field, type, placeholder }) => (
                  <div key={field}>
                    <input
                      {...register(field as keyof FormData)}
                      type={type}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 transition-colors font-sans"
                    />
                    {errors[field as keyof FormData] && (
                      <p className="text-red-500 text-xs mt-1">{errors[field as keyof FormData]?.message}</p>
                    )}
                  </div>
                ))}
                <button type="submit" disabled={loading}
                  className="w-full py-3.5 bg-charcoal text-white text-[10px] tracking-widest uppercase font-sans hover:bg-gold-500 transition-colors duration-300 disabled:opacity-50">
                  {loading ? 'Submitting...' : 'Request Callback'}
                </button>
              </form>
              <p className="text-stone-400 text-xs text-center mt-4">Chennai studio · We respond within 24 hours</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
