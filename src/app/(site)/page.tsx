import { Landing } from '@/components/home/landing';
import { QuoteSection } from '@/components/home/quote-section';
import { getCmsMusicTracks, getCmsSiteProfile } from '@/lib/cms';
import { buildHomeJsonLd, serializeJsonLd } from '@/lib/site';

export const revalidate = 3600;

export default async function Home() {
  const [profile, { items: musicTracks }] = await Promise.all([
    getCmsSiteProfile(),
    getCmsMusicTracks(),
  ]);
  const homeJsonLd = buildHomeJsonLd();

  return (
    <main className="min-h-full bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <Landing
        aboutSubtitle={profile.aboutSubtitle}
        highlights={profile.highlights}
        shortBioPoints={profile.shortBioPoints}
        longBio={profile.longBio}
        musicTracks={musicTracks}
      />
      <QuoteSection
        quoteText={profile.quoteText}
        quoteAuthor={profile.quoteAuthor}
      />
    </main>
  );
}
