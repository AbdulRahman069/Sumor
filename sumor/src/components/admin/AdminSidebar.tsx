'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Camera, Star, MessageSquare, Phone,
  Image as ImageIcon, LogOut, Home, ExternalLink, Film, Grid3x3,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const navGroups = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Content',
    items: [
      { label: 'Hero Slides', href: '/admin/slides', icon: Film },
      { label: 'Homepage', href: '/admin/homepage', icon: Home },
      { label: 'Services', href: '/admin/services', icon: Camera },
      { label: 'Portfolio', href: '/admin/portfolio', icon: Grid3x3 },
      { label: 'Reviews', href: '/admin/reviews', icon: Star },
      { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
    ],
  },
  {
    label: 'Leads',
    items: [
      { label: 'Contact Messages', href: '/admin/messages', icon: MessageSquare },
      { label: 'Callback Leads', href: '/admin/leads', icon: Phone },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    toast.success('Logged out');
    router.push('/admin/login');
  };

  return (
    <aside className="w-64 bg-white border-r border-stone-100 flex flex-col h-screen sticky top-0 overflow-y-auto">
      {/* Logo */}
      <div className="p-5 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-charcoal flex items-center justify-center">
            <Camera className="text-gold-500" size={16} />
          </div>
          <div>
            <p className="font-serif text-sm text-charcoal tracking-wide">SUMOR</p>
            <p className="text-[9px] text-stone-400 font-sans uppercase tracking-widest">Admin Studio</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-6">
            <p className="text-[9px] uppercase tracking-[0.3em] text-stone-300 font-sans mb-2 px-3">{group.label}</p>
            <ul className="space-y-0.5">
              {group.items.map(({ label, href, icon: Icon }) => {
                const active = pathname === href || pathname.startsWith(href + '/');
                return (
                  <li key={href}>
                    <Link href={href} className={cn('admin-nav-link', active ? 'active' : '')}>
                      <Icon size={15} />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-stone-100 space-y-1">
        <Link href="/" target="_blank" className="admin-nav-link text-stone-400">
          <ExternalLink size={15} /> View Live Site
        </Link>
        <button onClick={handleLogout} className="admin-nav-link w-full text-left text-red-400 hover:text-red-600 hover:bg-red-50">
          <LogOut size={15} /> Logout
        </button>
      </div>
    </aside>
  );
}
