import Image from 'next/image';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import PhotoNav from '@/components/PhotoNav';
import PhotoGallery from '@/components/PhotoGallery';
import AmbientBackdrop from '@/components/photography/AmbientBackdrop';
import PhotoFooter from '@/components/photography/PhotoFooter';
import PlaceCard from '@/components/photography/PlaceCard';
import { getAllCollections, getCollection, type Collection } from '@/lib/collections';
import { heroTransitionName } from '@/lib/photoTransitionName';
import { getCollectionCover, getCollectionPhotos, getDiscoveredCollectionSlugs, pickCover } from '@/lib/cloudinary';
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
  const cover = (await getCollectionCover(collection.folder, collection.cover))?.photo;

  const yearSuffix = collection.year ? ` (${collection.year})` : '';
  const title = `${collection.title}${yearSuffix} – Photography – Pryce Tharpe`;
  const description = collection.description || `Photography collection: ${collection.title}.`;

  const ogImages = cover
    ? [{ url: cover.url, width: cover.width, height: cover.height, alt: collection.title }]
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

  const [photos, collections] = await Promise.all([
    getCollectionPhotos(collection.folder),
    getAllCollections(),
  ]);
  const cover = pickCover(photos, collection.cover);
  const position = collections.findIndex((c) => c.slug === slug);
  const others = [...collections.slice(position + 1), ...collections.slice(0, position)];
  let next: { collection: Collection; cover: NonNullable<Awaited<ReturnType<typeof getCollectionCover>>> } | null = null;
  for (const other of others) {
    const otherCover = await getCollectionCover(other.folder, other.cover);
    if (otherCover) {
      next = { collection: other, cover: otherCover };
      break;
    }
  }

  const ambient = [cover, ...photos, next?.cover.photo]
    .filter((photo) => photo !== undefined)
    .map(({ id, url }) => ({ id, url }));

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
      <main style={{ viewTransitionName: 'photo-main' }} className="relative isolate min-h-screen bg-neutral-900 text-white">
        <AmbientBackdrop photos={ambient} />
        <section data-ambient={cover?.id} className={`relative flex items-end overflow-hidden ${cover ? 'h-[82svh] min-h-[480px]' : 'pt-32'}`}>
          {cover && (
            <div className="absolute inset-0" style={{ viewTransitionName: heroTransitionName(cover.id) }}>
              <Image
                src={cover.url}
                alt=""
                fill
                priority
                quality={90}
                sizes="max(100vw, 123vh)"
                className="object-cover [mask-image:url(/images/photography/opening-mask.png)] [mask-size:64px_100%]"
              />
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

        {next && (
          <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-8">
            <p className="mb-4 text-base text-neutral-300">Next</p>
            <PlaceCard collection={next.collection} cover={next.cover} wide />
          </section>
        )}

        <PhotoFooter />
      </main>
    </>
  );
}
