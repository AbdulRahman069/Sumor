'use client';
// src/app/admin/leads/page.tsx
import { useState, useEffect } from 'react';
import { Phone, Mail, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  read: boolean;
  createdAt: string;
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/leads')
      .then(r => r.json())
      .then(d => setLeads(d.leads || []))
      .catch(() => toast.error('Failed to load leads'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-charcoal">Callback Leads</h1>
        <p className="text-stone-400 text-sm mt-1">
          {leads.filter(l => !l.read).length} new · {leads.length} total
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 skeleton rounded-xl" />)}</div>
      ) : (
        <div className="bg-white border border-stone-100 rounded-xl overflow-hidden">
          {leads.length === 0 ? (
            <div className="text-center py-24 text-stone-400">
              <Phone size={40} className="mx-auto mb-4 opacity-30" />
              <p>No callback leads yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-stone-50 border-b border-stone-100">
                  <tr>
                    {['Name', 'Email', 'Phone', 'Date', 'Status'].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 text-xs uppercase tracking-widest text-stone-400 font-sans">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {leads.map(lead => (
                    <tr key={lead.id} className={`hover:bg-stone-50 transition-colors ${!lead.read ? 'bg-gold-50/20' : ''}`}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${!lead.read ? 'bg-gold-500 text-white' : 'bg-stone-100 text-stone-500'}`}>
                            {lead.name.charAt(0)}
                          </div>
                          <span className="text-sm font-medium text-charcoal">{lead.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <a href={`mailto:${lead.email}`} className="text-sm text-stone-600 hover:text-gold-600 flex items-center gap-1">
                          <Mail size={12} />
                          {lead.email}
                        </a>
                      </td>
                      <td className="px-5 py-4">
                        <a href={`tel:${lead.phone}`} className="text-sm text-stone-600 hover:text-gold-600 flex items-center gap-1">
                          <Phone size={12} />
                          {lead.phone}
                        </a>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-stone-400 text-xs flex items-center gap-1">
                          <Calendar size={11} />
                          {formatDate(lead.createdAt)}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {!lead.read ? (
                          <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-sans">New</span>
                        ) : (
                          <span className="text-xs bg-stone-100 text-stone-500 px-2.5 py-1 rounded-full font-sans">Seen</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
