import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload';

async function triggerPortfolioRevalidation(blogSlug?: string) {
  try {
    const { revalidatePath } = await import('next/cache');
    revalidatePath('/');
    revalidatePath('/work');
    revalidatePath('/blog');
    revalidatePath('/resume');
    revalidatePath('/experimental');
    revalidatePath('/sitemap.xml');
    revalidatePath('/feed.xml');
    revalidatePath('/llms.txt');
    revalidatePath('/llms-full.txt');
    if (blogSlug) {
      revalidatePath(`/blog/${blogSlug}`);
    }
  } catch {
    // Safe no-op when executed outside a Next.js server request lifecycle
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({
  doc,
  collection,
}) => {
  const slug =
    collection.slug === 'posts' &&
    doc &&
    typeof doc === 'object' &&
    'slug' in doc
      ? String(doc.slug ?? '')
      : undefined;
  await triggerPortfolioRevalidation(slug);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({
  doc,
  collection,
}) => {
  const slug =
    collection.slug === 'posts' &&
    doc &&
    typeof doc === 'object' &&
    'slug' in doc
      ? String(doc.slug ?? '')
      : undefined;
  await triggerPortfolioRevalidation(slug);
  return doc;
};

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = async ({
  doc,
}) => {
  await triggerPortfolioRevalidation();
  return doc;
};
