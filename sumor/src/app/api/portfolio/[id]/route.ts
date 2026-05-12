import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getRequestSession } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const item = await prisma.portfolioItem.update({ where: { id: params.id }, data: body });
    return NextResponse.json({ item });
  } catch { return NextResponse.json({ message: 'Error' }, { status: 500 }); }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    await prisma.portfolioItem.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ message: 'Error' }, { status: 500 }); }
}
