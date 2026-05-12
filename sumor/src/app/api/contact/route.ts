// src/app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { contactSchema } from '@/lib/validations';
import { rateLimit } from '@/lib/rate-limit';
import { getRequestSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  if (!rateLimit(req, { limit: 3, windowMs: 60 * 60 * 1000 })) {
    return NextResponse.json(
      { message: 'Too many submissions. Please try again later.' },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { message: 'Validation failed', errors: result.error.flatten() },
        { status: 400 }
      );
    }

    const message = await prisma.contactMessage.create({ data: result.data });
    return NextResponse.json({ success: true, id: message.id }, { status: 201 });
  } catch (error) {
    console.error('Contact error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ messages });
  } catch (error) {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
