import { Landing } from '@/components/home/landing';
import { QuoteSection } from '@/components/home/quote-section';
import { getCmsSiteProfile } from '@/lib/cms';
import { buildHomeJsonLd, serializeJsonLd } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const profile = await getCmsSiteProfile();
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
      />
      <QuoteSection
        quoteText={profile.quoteText}
        quoteAuthor={profile.quoteAuthor}
      />
    </main>
  );
}
