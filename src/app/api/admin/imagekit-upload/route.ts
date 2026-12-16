import { NextResponse } from 'next/server';
import ImageKit from 'imagekit';
import configPromise from '@payload-config';
import { getPayload } from 'payload';

const AUDIO_EXTENSIONS = new Set([
  '.mp3',
  '.wav',
  '.ogg',
  '.m4a',
  '.aac',
  '.flac',
]);

const ARTWORK_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.avif',
]);

function getExtension(filename: string): string {
  const dot = filename.lastIndexOf('.');
  return dot >= 0 ? filename.slice(dot).toLowerCase() : '';
}

function sanitizeFileName(filename: string, fallbackExt: string): string {
  const ext = getExtension(filename) || fallbackExt;
  const stem = filename.slice(
    0,
    filename.length - getExtension(filename).length,
  );
  const cleanStem =
    stem
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'upload';
  return `${cleanStem}${ext}`;
}

export async function POST(request: Request) {
  try {
    const payload = await getPayload({ config: configPromise });
    const { user } = await payload.auth({ headers: request.headers });
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

    if (!publicKey || !privateKey || !urlEndpoint) {
      return NextResponse.json(
        { error: 'ImageKit credentials are not configured on the server.' },
        { status: 500 },
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const kind = formData.get('kind');

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: 'No non-empty file provided.' },
        { status: 400 },
      );
    }

    if (kind !== 'audio' && kind !== 'artwork') {
      return NextResponse.json(
        { error: 'Invalid upload kind; expected "audio" or "artwork".' },
        { status: 400 },
      );
    }

    const ext = getExtension(file.name);
    const isValidAudio =
      kind === 'audio' &&
      (file.type.startsWith('audio/') || AUDIO_EXTENSIONS.has(ext));
    const isValidArtwork =
      kind === 'artwork' &&
      (file.type.startsWith('image/') || ARTWORK_EXTENSIONS.has(ext));

    if (!isValidAudio && !isValidArtwork) {
      return NextResponse.json(
        {
          error:
            kind === 'audio'
              ? 'Unsupported audio file format.'
              : 'Unsupported image file format.',
        },
        { status: 400 },
      );
    }

    const safeName = sanitizeFileName(
      file.name,
      kind === 'audio' ? '.mp3' : '.png',
    );
    const buffer = Buffer.from(await file.arrayBuffer());

    const imagekit = new ImageKit({
      publicKey,
      privateKey,
      urlEndpoint,
    });

    const uploaded = await imagekit.upload({
      file: buffer,
      fileName: safeName,
      folder: '/music',
      useUniqueFileName: true,
    });

    return NextResponse.json({
      url: uploaded.url,
      fileId: uploaded.fileId,
      name: uploaded.name,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to upload file to ImageKit.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
