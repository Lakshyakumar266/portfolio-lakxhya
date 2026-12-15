import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { PERSON } from '@/lib/site';

export const alt = `${PERSON.name} — System Architect & Full-Stack CTO`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const buf = await readFile(
    path.join(process.cwd(), 'public', 'og-image.png'),
  );
  return new Response(buf, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
