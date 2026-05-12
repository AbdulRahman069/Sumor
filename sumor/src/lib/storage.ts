// src/lib/storage.ts
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';

const s3Client = new S3Client({
  region: process.env.S3_REGION || 'ap-south-1',
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
  },
  forcePathStyle: process.env.S3_ENDPOINT?.includes('localhost') || false,
});

const BUCKET = process.env.S3_BUCKET_NAME || 'sumor-media';
const BASE_URL = process.env.NEXT_PUBLIC_S3_BASE_URL || '';

export async function uploadToS3(
  file: Buffer,
  originalName: string,
  mimeType: string,
  category: string = 'general'
): Promise<{ url: string; key: string }> {
  const ext = originalName.split('.').pop() || 'jpg';
  const key = `${category}/${uuidv4()}.${ext}`;

  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: file,
      ContentType: mimeType,
      CacheControl: 'public, max-age=31536000',
    })
  );

  const url = `${BASE_URL}/${key}`;
  return { url, key };
}

export async function deleteFromS3(key: string): Promise<void> {
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  );
}

export async function getPresignedUrl(key: string, expiresIn = 3600): Promise<string> {
  const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
  return getSignedUrl(s3Client, command, { expiresIn });
}

export async function getUploadPresignedUrl(
  fileName: string,
  mimeType: string,
  category: string = 'general'
): Promise<{ uploadUrl: string; key: string; publicUrl: string }> {
  const ext = fileName.split('.').pop() || 'jpg';
  const key = `${category}/${uuidv4()}.${ext}`;

  const command = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ContentType: mimeType,
    CacheControl: 'public, max-age=31536000',
  });

  const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
  const publicUrl = `${BASE_URL}/${key}`;

  return { uploadUrl, key, publicUrl };
}
