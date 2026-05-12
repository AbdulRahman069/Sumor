// src/app/api/homepage/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { homepageSchema } from '@/lib/validations';
import { getRequestSession } from '@/lib/auth';

export async function GET() {
  try {
    const homepage = await prisma.homepageContent.findFirst({ where: { id: 'main' } });
    return NextResponse.json({ homepage });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    const result = homepageSchema.partial().safeParse(body);
    if (!result.success) return NextResponse.json({ message: 'Validation failed' }, { status: 400 });

    const homepage = await prisma.homepageContent.upsert({
      where: { id: 'main' },
      update: result.data,
      create: { id: 'main', ...result.data },
    });
    return NextResponse.json({ homepage });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
