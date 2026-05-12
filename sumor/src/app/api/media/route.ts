import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getRequestSession } from '@/lib/auth';
import { uploadToS3, deleteFromS3 } from '@/lib/storage';

export async function GET(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const category = req.nextUrl.searchParams.get('category');
    const media = await prisma.media.findMany({
      where: category ? { category } : undefined,
      orderBy: { uploadedAt: 'desc' },
    });
    return NextResponse.json({ media });
  } catch { return NextResponse.json({ message: 'Internal server error' }, { status: 500 }); }
}

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const category = (formData.get('category') as string) || 'general';
    if (!file) return NextResponse.json({ message: 'No file provided' }, { status: 400 });

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ message: 'Invalid file type. Allowed: JPG, PNG, WebP, GIF, MP4, WebM' }, { status: 400 });
    }

    const isVideo = file.type.startsWith('video/');
    const isGif = file.type === 'image/gif';
    const maxSize = isVideo ? 100 * 1024 * 1024 : 10 * 1024 * 1024; // 100MB for video, 10MB for images
    if (file.size > maxSize) {
      return NextResponse.json({ message: `File too large. Max ${isVideo ? '100MB' : '10MB'}` }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const { url, key } = await uploadToS3(buffer, file.name, file.type, category);

    const mediaType = isVideo ? 'video' : isGif ? 'gif' : 'image';
    const media = await prisma.media.create({
      data: { url, key, type: mediaType, category, filename: file.name },
    });
    return NextResponse.json({ media }, { status: 201 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ message: 'Upload failed' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const { id } = await req.json();
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) return NextResponse.json({ message: 'Not found' }, { status: 404 });
    await deleteFromS3(media.key);
    await prisma.media.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ message: 'Internal server error' }, { status: 500 }); }
}
