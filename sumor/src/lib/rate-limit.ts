// src/lib/rate-limit.ts
import { NextRequest } from 'next/server';

// Simple in-memory rate limiter (use Redis for production)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

export function rateLimit(req: NextRequest, options: RateLimitOptions): boolean {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0] ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const now = Date.now();
  const key = `${ip}:${req.nextUrl.pathname}`;
  const record = rateLimitMap.get(key);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + options.windowMs });
    return true;
  }

  if (record.count >= options.limit) {
    return false;
  }

  record.count++;
  return true;
}

// Clean up expired entries periodically
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    for (const [key, value] of rateLimitMap.entries()) {
      if (now > value.resetTime) {
        rateLimitMap.delete(key);
      }
    }
  }, 60000);
}
