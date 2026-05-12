'use client';
// src/components/public/Navbar.tsx
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled || !isHome
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className={cn(
                'font-serif text-2xl font-light tracking-[0.3em] transition-colors duration-300',
                scrolled || !isHome ? 'text-charcoal' : 'text-white',
                'group-hover:text-gold-500'
              )}
            >
              SUMOR
            </span>
            <span
              className={cn(
                'text-[9px] tracking-[0.5em] font-sans uppercase transition-colors duration-300',
                scrolled || !isHome ? 'text-gold-500' : 'text-gold-300'
              )}
            >
              Photography
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm tracking-widest uppercase font-sans transition-all duration-300 relative group',
                  scrolled || !isHome ? 'text-charcoal' : 'text-white',
                  pathname === link.href && 'text-gold-500'
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 w-0 h-px bg-gold-500 transition-all duration-300 group-hover:w-full',
                    pathname === link.href && 'w-full'
                  )}
                />
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-6 py-2.5 text-xs tracking-widest uppercase font-sans border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white transition-all duration-300"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'md:hidden transition-colors duration-300',
              scrolled || !isHome ? 'text-charcoal' : 'text-white'
            )}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden bg-white border-t border-stone-100 overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-6 py-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm tracking-widest uppercase text-charcoal hover:text-gold-500 transition-colors',
                pathname === link.href && 'text-gold-500'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="text-center px-6 py-3 text-xs tracking-widest uppercase border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white transition-all"
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
