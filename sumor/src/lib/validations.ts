import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15).regex(/^[+\d\s-]+$/, 'Invalid phone'),
  company: z.string().min(1, 'Company name is required').max(200),
  message: z.string().min(10).max(2000),
});

export const callbackLeadSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15).regex(/^[+\d\s-]+$/, 'Invalid phone'),
  company: z.string().optional(),
});

export const serviceSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().min(10).max(5000),
  images: z.array(z.string()).default([]),
  order: z.number().default(0),
});

export const reviewSchema = z.object({
  name: z.string().min(2).max(200),
  company: z.string().optional(),
  rating: z.number().min(1).max(5),
  photo: z.string().optional(),
  review: z.string().min(10).max(2000),
  featured: z.boolean().default(false),
});

export const homepageSchema = z.object({
  heroTitle: z.string().min(2).max(500),
  heroSubtitle: z.string().min(2).max(500),
  tagline: z.string().min(2).max(300),
  featuredIds: z.array(z.string()).default([]),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
export type CallbackLeadFormData = z.infer<typeof callbackLeadSchema>;
export type ServiceFormData = z.infer<typeof serviceSchema>;
export type ReviewFormData = z.infer<typeof reviewSchema>;
export type HomepageFormData = z.infer<typeof homepageSchema>;
