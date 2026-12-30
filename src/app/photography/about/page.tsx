import Image from 'next/image';
import { Link } from 'next-view-transitions';
import PhotoNav from '@/components/PhotoNav';
import { getAboutPhoto, getCollectionCoverUrl } from '@/lib/cloudinary';
import type { Metadata } from 'next';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const cover = await getCollectionCoverUrl('about');

  const ogImages = cover
    ? [{ url: cover.url, width: 1600, height: Math.round(1600 / cover.aspectRatio), alt: 'Pryce Tharpe' }]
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
      <PhotoNav />
      <main className="min-h-screen bg-neutral-900">
        <div className="px-6 md:px-12 lg:px-16 pt-28 pb-24">

          {photo ? (
            /* Two-column layout: photo left, text right */
            <div className="flex flex-col md:flex-row md:gap-14 lg:gap-20 md:items-start max-w-5xl mx-auto">
              {/* Left: photo */}
              <div className="md:w-[42%] flex-shrink-0">
                <div
                  className="relative w-full overflow-hidden rounded-2xl bg-neutral-800"
                  style={{ aspectRatio: photo.aspectRatio }}
                >
                  <Image
                    src={photo.url}
                    alt="Pryce Tharpe"
                    fill
                    className="object-cover select-none pointer-events-none"
                    sizes="(max-width: 768px) 100vw, 42vw"
                    priority
                  />
                </div>
              </div>

              {/* Right: text */}
              <div className="mt-10 md:mt-0 md:flex-1">
                <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold text-white mb-8 leading-tight">
                  About
                </h1>
                <div className="border-t border-neutral-700 mb-10" />
                <Prose />
              </div>
            </div>
          ) : (
            /* Single-column fallback */
            <div className="max-w-2xl">
              <h1 className="font-[family-name:var(--font-display)] text-5xl font-semibold text-white mb-8 leading-tight">
                About
              </h1>
              <div className="border-t border-neutral-700 mb-10" />
              <Prose />
            </div>
          )}

        </div>
      </main>
    </>
  );
}

function Prose() {
  return (
    <div className="space-y-6 text-neutral-300 leading-relaxed text-base">
      <p>
        When I was younger, art was a big part of my life. Most of all, I loved to draw.
        I would draw what I saw, and eventually started working from photos I liked. After
        a while, I realized how much I loved the art behind the image itself. I started
        shooting in middle school on a Pixel 2 Pro, which I got just for the sake of
        starting photography. In high school I took it further. I took a few classes and got
        my first real camera, a Nikon D3500. Then it kept growing and truly became a passion.
      </p>
      <p>
        In college I started traveling more, and photography became how I process each trip.
        I shoot it all, but it always comes back to travel. Every place has a rhythm to it,
        and I like trying to catch a piece of that. I shoot on a Sony A7C now and bring it
        pretty much everywhere.
      </p>
      <p>
        Photography is how I see the world. It&apos;s a way to share my perspective and hold
        onto moments that matter to me. A lot of what I shoot doesn&apos;t get posted, so I
        made this site to share the work properly. If you want to see more as it
        happens, Instagram is the best place — it&apos;s more of a time capsule for me,
        where I process the memories.{' '}
        <a
          href="https://www.instagram.com/pryce_tharpe/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-4 decoration-neutral-500 hover:decoration-white transition-colors"
        >
          @pryce_tharpe &rarr;
        </a>
      </p>
      <p>
        Oh &mdash; and I built this site myself. Check out my{' '}
        <Link
          href="/"
          className="text-white underline underline-offset-4 decoration-neutral-500 hover:decoration-white transition-colors"
        >
          portfolio &rarr;
        </Link>
      </p>
    </div>
  );
}
