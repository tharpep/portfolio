import Image from 'next/image';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import PhotoNav from '@/components/PhotoNav';
import PhotoGallery from '@/components/PhotoGallery';
import PhotoFooter from '@/components/photography/PhotoFooter';
import PlaceCard from '@/components/photography/PlaceCard';
import { getAllCollections, getCollection } from '@/lib/collections';
import { heroTransitionName } from '@/lib/photoTransitionName';
import { getCollectionCover, getCollectionPhotos, getDiscoveredCollectionSlugs, getCollectionCoverUrl } from '@/lib/cloudinary';
import type { Metadata } from 'next';

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getDiscoveredCollectionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return {};
  const cover = await getCollectionCoverUrl(collection.folder);

  const yearSuffix = collection.year ? ` (${collection.year})` : '';
  const title = `${collection.title}${yearSuffix} – Photography – Pryce Tharpe`;
  const description = collection.description || `Photography collection: ${collection.title}.`;

  const ogImages = cover
    ? [{ url: cover.url, width: 1600, height: Math.round(1600 / cover.aspectRatio), alt: collection.title }]
    : [];

  return {
    title,
    description,
    alternates: { canonical: `/photography/${slug}` },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `/photography/${slug}`,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages.map((img) => img.url),
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === 'featured') notFound();

  const collection = await getCollection(slug);
  if (!collection) notFound();

  const [photos, cover, collections] = await Promise.all([
    getCollectionPhotos(collection.folder),
    getCollectionCover(collection.folder, collection.cover),
    getAllCollections(),
  ]);
  const next = collections[(collections.findIndex((c) => c.slug === slug) + 1) % collections.length];
  const nextCover = next && next.slug !== slug ? await getCollectionCover(next.folder, next.cover) : null;

  return (
    <>
      <Script
        id={`schema-collection-${collection.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ImageGallery',
            name: collection.title,
            description: collection.description,
            author: { '@type': 'Person', name: 'Pryce Tharpe' },
            url: `https://pryce-tharpe.dev/photography/${collection.slug}`,
          }),
        }}
      />
      <PhotoNav transparent={!!cover} />
      <main style={{ viewTransitionName: 'photo-main' }} className="min-h-screen bg-neutral-900 text-white">
        <section className={`relative flex items-end overflow-hidden ${cover ? 'h-[82svh] min-h-[480px]' : 'pt-32'}`}>
          {cover && (
            <div className="absolute inset-0" style={{ viewTransitionName: heroTransitionName(cover.photo.id) }}>
              <Image src={cover.photo.url} alt="" fill priority quality={90} sizes="max(100vw, 123vh)" className="object-cover" />
              <div className="absolute inset-0 bg-[url(/images/photography/opening-fade.png)] bg-[length:64px_100%]" />
            </div>
          )}
          <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 sm:px-8 md:pb-12">
            <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-none tracking-tight md:text-8xl">
              {collection.title}
            </h1>
            <p className="mt-4 text-base text-neutral-200">
              {[collection.location, collection.year, collection.camera, `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}`]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
          <PhotoGallery photos={photos} />
        </section>

        {nextCover && (
          <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-8">
            <p className="mb-4 text-base text-neutral-300">Next</p>
            <PlaceCard collection={next} cover={nextCover} wide />
          </section>
        )}

        <PhotoFooter />
      </main>
    </>
  );
}
