// src/app/api/slides/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getRequestSession } from '@/lib/auth';
import { z } from 'zod';

const slideSchema = z.object({
  mediaUrl: z.string().url(),
  mediaType: z.enum(['image', 'gif', 'video']),
  headline: z.string().max(200).optional(),
  subline: z.string().max(300).optional(),
  order: z.number().default(0),
  active: z.boolean().default(true),
});

export async function GET() {
  try {
    const slides = await prisma.heroSlide.findMany({ orderBy: { order: 'asc' } });
    return NextResponse.json({ slides });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const result = slideSchema.safeParse(body);
    if (!result.success) return NextResponse.json({ message: 'Validation failed', errors: result.error.flatten() }, { status: 400 });
    const slide = await prisma.heroSlide.create({ data: result.data });
    return NextResponse.json({ slide }, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
