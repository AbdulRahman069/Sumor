// src/app/api/portfolio/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getRequestSession } from '@/lib/auth';
import { z } from 'zod';

const portfolioSchema = z.object({
  brand: z.string().min(1).max(200),
  category: z.enum(['clothing', 'perfume', 'food', 'events', 'commercial']),
  description: z.string().max(2000).optional(),
  images: z.array(z.string()).default([]),
  videoUrl: z.string().url().optional().or(z.literal('')),
  featured: z.boolean().default(false),
  order: z.number().default(0),
});

export async function GET() {
  try {
    const items = await prisma.portfolioItem.findMany({ orderBy: { order: 'asc' } });
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const result = portfolioSchema.safeParse(body);
    if (!result.success) return NextResponse.json({ message: 'Validation failed', errors: result.error.flatten() }, { status: 400 });
    const data = { ...result.data, videoUrl: result.data.videoUrl || null };
    const item = await prisma.portfolioItem.create({ data });
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
