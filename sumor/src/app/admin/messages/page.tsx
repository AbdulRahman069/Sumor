'use client';
// src/app/admin/messages/page.tsx
import { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, CheckCircle } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);

  useEffect(() => {
    fetch('/api/contact')
      .then(r => r.json())
      .then(d => setMessages(d.messages || []))
      .catch(() => toast.error('Failed to load messages'))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id: string) => {
    try {
      await fetch(`/api/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: true }),
      });
      setMessages(msgs => msgs.map(m => m.id === id ? { ...m, read: true } : m));
    } catch { /* silent */ }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-charcoal">Contact Messages</h1>
        <p className="text-stone-400 text-sm mt-1">
          {messages.filter(m => !m.read).length} unread · {messages.length} total
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">{[1,2,3,4,5].map(i => <div key={i} className="h-16 skeleton rounded-xl" />)}</div>
      ) : (
        <div className="bg-white border border-stone-100 rounded-xl overflow-hidden">
          {messages.length === 0 ? (
            <div className="text-center py-24 text-stone-400">
              <Mail size={40} className="mx-auto mb-4 opacity-30" />
              <p>No messages yet</p>
            </div>
          ) : (
            <div className="divide-y divide-stone-50">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`p-5 hover:bg-stone-50 cursor-pointer transition-colors ${!msg.read ? 'bg-gold-50/30' : ''}`}
                  onClick={() => { setSelected(msg); markRead(msg.id); }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${!msg.read ? 'bg-gold-500 text-white' : 'bg-stone-100 text-stone-500'}`}>
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <span className={`font-medium text-sm ${!msg.read ? 'text-charcoal' : 'text-stone-600'}`}>
                            {msg.name}
                          </span>
                          <span className="text-stone-400 text-xs ml-2">{msg.email}</span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {!msg.read && <span className="w-2 h-2 bg-gold-500 rounded-full" />}
                          <span className="text-stone-400 text-xs">{formatDate(msg.createdAt)}</span>
                        </div>
                      </div>
                      <p className="text-stone-500 text-sm mt-1 truncate">{msg.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Message Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl">
            <div className="p-6 border-b border-stone-100">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl text-charcoal">Message from {selected.name}</h2>
                <button onClick={() => setSelected(null)} className="text-stone-400 hover:text-charcoal">✕</button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Mail size={14} className="text-gold-500" />
                  <a href={`mailto:${selected.email}`} className="hover:underline">{selected.email}</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Phone size={14} className="text-gold-500" />
                  <a href={`tel:${selected.phone}`} className="hover:underline">{selected.phone}</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-400 col-span-2">
                  <Calendar size={14} />
                  {formatDate(selected.createdAt)}
                </div>
              </div>
              <div className="bg-stone-50 p-4 rounded-lg">
                <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>
              <div className="flex gap-3">
                <a
                  href={`mailto:${selected.email}?subject=Re: Your Photography Inquiry`}
                  className="flex-1 py-2.5 bg-charcoal text-white text-xs tracking-widest uppercase text-center hover:bg-gold-500 transition-colors"
                >
                  Reply via Email
                </a>
                <a
                  href={`tel:${selected.phone}`}
                  className="px-6 py-2.5 border border-stone-200 text-sm text-stone-600 hover:border-gold-400 hover:text-gold-600 transition-colors"
                >
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
