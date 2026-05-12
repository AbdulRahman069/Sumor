// src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export const PLACEHOLDER_IMAGE =
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80';

export const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1920&q=85',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=85',
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&q=85',
];

export const SERVICE_IMAGES: Record<string, string> = {
  'Wedding Photography':
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80',
  'Pre-Wedding Shoots':
    'https://images.unsplash.com/photo-1537907510278-c50d08acdf71?w=800&q=80',
  'Portrait Photography':
    'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
  'Event Coverage':
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
  'Commercial Photography':
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
};
