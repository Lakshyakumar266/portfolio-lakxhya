import { Landing } from '@/components/home/landing';
import { QuoteSection } from '@/components/home/quote-section';

export default function Home() {
  return (
    <main className="min-h-full bg-background">
      <Landing />
      <QuoteSection />
    </main>
  );
}
