'use client';
// src/app/admin/services/page.tsx
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, GripVertical } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { serviceSchema, type ServiceFormData } from '@/lib/validations';
import toast from 'react-hot-toast';

interface Service {
  id: string;
  title: string;
  description: string;
  price: string | null;
  images: string[];
  order: number;
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: { images: [], order: 0 },
  });

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      setServices(data.services || []);
    } catch {
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchServices(); }, []);

  const onSubmit = async (data: ServiceFormData) => {
    try {
      const url = editingId ? `/api/services/${editingId}` : '/api/services';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast.success(editingId ? 'Service updated!' : 'Service created!');
        setShowForm(false);
        setEditingId(null);
        reset();
        fetchServices();
      } else {
        toast.error('Failed to save service');
      }
    } catch {
      toast.error('Error saving service');
    }
  };

  const handleEdit = (service: Service) => {
    setValue('title', service.title);
    setValue('description', service.description);
    setValue('price', service.price || '');
    setValue('images', service.images);
    setValue('order', service.order);
    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Service deleted');
        setServices(services.filter((s) => s.id !== id));
      }
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-charcoal">Services</h1>
          <p className="text-stone-400 text-sm mt-1">{services.length} services</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); reset(); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors"
        >
          <Plus size={16} />
          Add Service
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <h2 className="font-serif text-xl text-charcoal">
                {editingId ? 'Edit Service' : 'New Service'}
              </h2>
              <button onClick={() => setShowForm(false)}><X size={20} className="text-stone-400" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Title *</label>
                <input {...register('title')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Description *</label>
                <textarea {...register('description')} rows={4} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500 resize-none" />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Price (Optional)</label>
                  <input {...register('price')} className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" placeholder="Starting from ₹25,000" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Display Order</label>
                  <input {...register('order', { valueAsNumber: true })} type="number" className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-gold-500" />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 py-3 bg-charcoal text-white text-xs tracking-widest uppercase hover:bg-gold-500 transition-colors flex items-center justify-center gap-2">
                  <Save size={16} />
                  {editingId ? 'Update Service' : 'Create Service'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 border border-stone-200 text-sm text-stone-500 hover:border-stone-400 transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Services List */}
      {loading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-24 skeleton rounded-xl" />)}
        </div>
      ) : (
        <div className="space-y-4">
          {services.map((service) => (
            <div key={service.id} className="bg-white border border-stone-100 rounded-xl p-6 flex items-start gap-4 hover:shadow-md transition-shadow">
              <GripVertical className="text-stone-300 mt-1 shrink-0 cursor-grab" size={18} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg text-charcoal">{service.title}</h3>
                    <p className="text-stone-500 text-sm mt-1 line-clamp-2">{service.description}</p>
                    {service.price && (
                      <span className="text-gold-600 text-xs font-sans mt-2 block">{service.price}</span>
                    )}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleEdit(service)}
                      className="p-2 border border-stone-200 text-stone-500 hover:border-gold-400 hover:text-gold-600 transition-colors rounded-lg"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="p-2 border border-stone-200 text-stone-500 hover:border-red-400 hover:text-red-500 transition-colors rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {services.length === 0 && (
            <div className="text-center py-24 text-stone-400">
              <Camera size={40} className="mx-auto mb-4 opacity-30" />
              <p>No services yet. Create your first service.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
