import { Link } from 'next-view-transitions';
import Image from 'next/image';
import PhotoNav from '@/components/PhotoNav';
import PhotoFooter from '@/components/photography/PhotoFooter';
import PlaceCard from '@/components/photography/PlaceCard';
import AmbientBackdrop from '@/components/photography/AmbientBackdrop';
import { getAllCollections, getOpeningPhoto } from '@/lib/collections';
import { getCollectionCover } from '@/lib/cloudinary';
import type { Metadata } from 'next';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const cover = await getOpeningPhoto();

  const ogImages = cover
    ? [{ url: cover.url, width: cover.width, height: cover.height, alt: 'Photography by Pryce Tharpe' }]
    : [];

  return {
    title: 'Photography – Pryce Tharpe',
    description: 'Travel and street photography by Pryce Tharpe — collections from Japan, New York, Denver and more.',
    alternates: { canonical: '/photography' },
    openGraph: {
      type: 'website',
      title: 'Photography – Pryce Tharpe',
      description: 'Travel and street photography by Pryce Tharpe — collections from Japan, New York, Denver and more.',
      url: '/photography',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Photography – Pryce Tharpe',
      description: 'Travel and street photography by Pryce Tharpe — collections from Japan, New York, Denver and more.',
      images: ogImages.map((img) => img.url),
    },
  };
}

export default async function Photography() {
  const collections = await getAllCollections();
  const places = await Promise.all(
    collections.map(async (collection) => ({ collection, cover: await getCollectionCover(collection.folder, collection.cover) }))
  );
  const opening = (await getOpeningPhoto()) ?? places.find((place) => place.cover)?.cover?.photo;
  const ambient = [opening, ...places.map((place) => place.cover?.photo)]
    .filter((photo) => photo !== undefined)
    .map(({ id, url }) => ({ id, url }));

  return (
    <>
      <PhotoNav transparent={!!opening} />
      <main style={{ viewTransitionName: 'photo-main' }} className="relative isolate min-h-screen bg-neutral-900 text-white">
        <AmbientBackdrop photos={ambient} />
        <section data-ambient={opening?.id} className={`relative flex items-end overflow-hidden ${opening ? 'h-[100svh] min-h-[560px]' : 'pt-32'}`}>
          {opening && (
            <Image
              src={opening.url}
              alt=""
              fill
              priority
              quality={90}
              sizes="max(100vw, 150vh)"
              className="object-cover object-[22%_50%] [mask-image:url(/images/photography/opening-mask.png)] [mask-size:64px_100%]"
            />
          )}
          <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 sm:px-8 md:pb-14">
            <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-none tracking-tight md:text-8xl">
              Pryce Tharpe
            </h1>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-base text-neutral-200 md:text-lg">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link href={`/photography/${collection.slug}`} className="underline-offset-4 hover:text-white hover:underline">
                    {collection.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-2 sm:gap-6 sm:px-8">
          {places.length === 0 && <p className="text-neutral-300">The photos aren&apos;t loading right now.</p>}
          {places.map(({ collection, cover }, index) => (
            <PlaceCard
              key={collection.slug}
              collection={collection}
              cover={cover}
              wide={index % 3 === 0 || (index % 3 === 1 && index === places.length - 1)}
            />
          ))}
        </div>

        <PhotoFooter />
      </main>
    </>
  );
}
