// src/app/admin/dashboard/page.tsx
import { prisma } from '@/lib/prisma';
import { getServerSession } from '@/lib/auth';
import Link from 'next/link';
import {
  Camera,
  Star,
  MessageSquare,
  Phone,
  Image as ImageIcon,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

async function getDashboardStats() {
  const [services, reviews, messages, leads, media, unreadMessages, unreadLeads] =
    await Promise.all([
      prisma.service.count(),
      prisma.review.count(),
      prisma.contactMessage.count(),
      prisma.callbackLead.count(),
      prisma.media.count(),
      prisma.contactMessage.count({ where: { read: false } }),
      prisma.callbackLead.count({ where: { read: false } }),
    ]);

  const recentMessages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  const recentLeads = await prisma.callbackLead.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  return { services, reviews, messages, leads, media, unreadMessages, unreadLeads, recentMessages, recentLeads };
}

export default async function AdminDashboard() {
  const session = await getServerSession();
  const stats = await getDashboardStats();

  const statCards = [
    {
      label: 'Services',
      value: stats.services,
      icon: Camera,
      href: '/admin/services',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Reviews',
      value: stats.reviews,
      icon: Star,
      href: '/admin/reviews',
      color: 'bg-yellow-50 text-yellow-600',
    },
    {
      label: 'Messages',
      value: stats.messages,
      badge: stats.unreadMessages,
      icon: MessageSquare,
      href: '/admin/messages',
      color: 'bg-green-50 text-green-600',
    },
    {
      label: 'Callback Leads',
      value: stats.leads,
      badge: stats.unreadLeads,
      icon: Phone,
      href: '/admin/leads',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      label: 'Media Files',
      value: stats.media,
      icon: ImageIcon,
      href: '/admin/media',
      color: 'bg-orange-50 text-orange-600',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-charcoal">Dashboard</h1>
        <p className="text-stone-400 text-sm mt-1">Welcome back, {session?.email}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
        {statCards.map(({ label, value, badge, icon: Icon, href, color }) => (
          <Link
            key={href}
            href={href}
            className="bg-white border border-stone-100 rounded-xl p-5 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                <Icon size={18} />
              </div>
              {badge ? (
                <span className="w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-sans">
                  {badge}
                </span>
              ) : null}
            </div>
            <div className="font-serif text-3xl text-charcoal mb-1">{value}</div>
            <div className="text-xs text-stone-400 uppercase tracking-wider">{label}</div>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Messages */}
        <div className="bg-white border border-stone-100 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl text-charcoal">Recent Messages</h2>
            <Link href="/admin/messages" className="text-gold-500 text-xs flex items-center gap-1 hover:underline">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-4">
            {stats.recentMessages.map((msg) => (
              <div key={msg.id} className="flex items-start gap-3 pb-4 border-b border-stone-50 last:border-0">
                <div className="w-9 h-9 bg-gold-100 rounded-full flex items-center justify-center text-gold-700 text-xs font-semibold shrink-0">
                  {msg.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-charcoal truncate">{msg.name}</p>
                    {!msg.read && <span className="w-2 h-2 bg-green-500 rounded-full shrink-0" />}
                  </div>
                  <p className="text-xs text-stone-400 truncate">{msg.message}</p>
                  <p className="text-xs text-stone-300 mt-0.5">{formatDate(msg.createdAt)}</p>
                </div>
              </div>
            ))}
            {stats.recentMessages.length === 0 && (
              <p className="text-stone-400 text-sm text-center py-4">No messages yet</p>
            )}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white border border-stone-100 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl text-charcoal">Callback Leads</h2>
            <Link href="/admin/leads" className="text-gold-500 text-xs flex items-center gap-1 hover:underline">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-4">
            {stats.recentLeads.map((lead) => (
              <div key={lead.id} className="flex items-center gap-3 pb-4 border-b border-stone-50 last:border-0">
                <div className="w-9 h-9 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 text-xs font-semibold shrink-0">
                  {lead.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-charcoal">{lead.name}</p>
                    {!lead.read && <span className="w-2 h-2 bg-green-500 rounded-full" />}
                  </div>
                  <p className="text-xs text-stone-400">{lead.phone}</p>
                  <p className="text-xs text-stone-300">{formatDate(lead.createdAt)}</p>
                </div>
              </div>
            ))}
            {stats.recentLeads.length === 0 && (
              <p className="text-stone-400 text-sm text-center py-4">No leads yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
