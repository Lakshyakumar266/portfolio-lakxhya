import { Landing } from '@/components/home/landing';

export default function Home() {
  return (
    <div className="min-h-full bg-background">
      <Landing />
      <main className="mx-auto w-full max-w-3xl px-4 pb-12 sm:px-6">
        <div className="border-y border-border px-4 py-8 text-center sm:px-10">
          <blockquote className="font-serif text-lg leading-8 text-foreground/85 italic sm:text-xl">
            &ldquo;The impediment to action advances action. What stands in the
            way becomes the way.&rdquo;
          </blockquote>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Marcus Aurelius
          </p>
        </div>
      </main>
    </div>
  );
}
