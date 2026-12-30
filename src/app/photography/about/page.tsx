import Image from 'next/image';
import PhotoNav from '@/components/PhotoNav';
import AmbientBackdrop from '@/components/photography/AmbientBackdrop';
import PhotoFooter from '@/components/photography/PhotoFooter';
import { getAboutPhoto, getCollectionCoverUrl } from '@/lib/cloudinary';
import type { Metadata } from 'next';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const cover = await getCollectionCoverUrl('about');

  const ogImages = cover
    ? [{ url: cover.url, width: 1600, height: Math.round(1600 / cover.aspectRatio), alt: 'Railway lines running through a city toward a lake' }]
    : [];

  return {
    title: 'About – Pryce Tharpe Photography',
    description: 'Photographer based in the midwest. Travel, street, and everyday life — shot on Sony A7C.',
    alternates: { canonical: '/photography/about' },
    openGraph: {
      type: 'website',
      title: 'About – Pryce Tharpe Photography',
      description: 'Photographer based in the midwest. Travel, street, and everyday life — shot on Sony A7C.',
      url: '/photography/about',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: 'About – Pryce Tharpe Photography',
      description: 'Photographer based in the midwest. Travel, street, and everyday life — shot on Sony A7C.',
      images: ogImages.map((img) => img.url),
    },
  };
}

export default async function PhotographyAbout() {
  const photo = await getAboutPhoto();

  return (
    <>
      <PhotoNav transparent={!!photo} />
      <main className="relative isolate flex min-h-screen flex-col bg-neutral-900 text-white">
        {photo && <AmbientBackdrop photos={[{ id: photo.id, url: photo.url }]} />}
        {photo && (
          <div className="relative h-[62svh] md:absolute md:inset-y-0 md:left-0 md:h-auto md:w-[58%]">
            <Image
              src={photo.url}
              alt="Railway lines running through a city toward a lake, seen from high above"
              fill
              priority
              quality={90}
              sizes="(min-width: 768px) max(58vw, 67vh), 100vw"
              className="object-cover [mask-image:url(/images/photography/opening-mask.png)] [mask-size:64px_100%] md:[mask-image:url(/images/photography/about-mask.png)] md:[mask-size:100%_64px]"
            />
          </div>
        )}
        <div className={`relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 sm:px-8 ${photo ? '-mt-10 md:mt-0 md:pt-40' : 'pt-40'}`}>
          <div className="space-y-5 text-lg leading-relaxed text-neutral-100 md:ml-auto md:w-[42%] md:pl-8">
            <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-none tracking-tight text-white md:text-7xl">
              About
            </h1>
            <p>I used to draw a lot, and I ended up drawing from photos. That got me into taking them.</p>
            <p>I started in middle school on a Pixel 2 Pro and got a Nikon D3500 in high school. Now I bring a Sony A7C pretty much everywhere.</p>
            <p>I shoot a bit of everything, but mostly when I travel.</p>
            <p className="text-base text-neutral-300">I used AI to help design this site. None of the photos are AI-generated.</p>
            <div className="-mx-4 sm:-mx-8">
              <PhotoFooter />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
