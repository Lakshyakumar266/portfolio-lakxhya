import { OG_SIZE, renderOgCard } from '@/lib/og-card';
import { PERSON } from '@/lib/site';

export const alt = `${PERSON.name} — System Architect, Full-Stack Developer & CTO at HermesWorkspace`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function TwitterImage() {
  return renderOgCard();
}
