import { Link } from 'next-view-transitions';
import Image from 'next/image';
import type { CloudinaryPhoto } from '@/lib/cloudinary';
import type { Collection } from '@/lib/collections';
import { heroTransitionName } from '@/lib/photoTransitionName';

interface PlaceCardProps {
  collection: Collection;
  cover: { photo: CloudinaryPhoto; count: number } | null;
  wide?: boolean;
}

export default function PlaceCard({ collection, cover, wide = false }: PlaceCardProps) {
  return (
    <Link
      href={`/photography/${collection.slug}`}
      data-ambient={cover?.photo.id}
      className={`group relative block overflow-hidden rounded-2xl bg-neutral-800 focus-visible:rounded-2xl! focus-visible:outline-white! ${
        wide ? 'aspect-[4/5] sm:col-span-2 sm:aspect-[16/9]' : 'aspect-[4/5]'
      }`}
    >
      {cover && (
        <div className="absolute inset-0" style={{ viewTransitionName: heroTransitionName(cover.photo.id) }}>
          <Image
            src={cover.photo.url}
            alt=""
            fill
            sizes={wide ? '(min-width: 1280px) 1216px, max(100vw, 750px)' : '(min-width: 1280px) 1125px, max(94vw, 750px)'}
            placeholder={cover.photo.blurDataURL ? 'blur' : 'empty'}
            blurDataURL={cover.photo.blurDataURL}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-[url(/images/photography/card-fade.png)] bg-[length:64px_100%]" />
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
        <h2 className={`font-[family-name:var(--font-display)] font-semibold leading-none tracking-tight text-white ${wide ? 'text-4xl md:text-6xl' : 'text-4xl md:text-5xl'}`}>
          {collection.title}
        </h2>
        {cover && (
          <p className="mt-3 text-sm text-neutral-200">
            {[collection.year, `${cover.count} ${cover.count === 1 ? 'photo' : 'photos'}`].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>
    </Link>
  );
}
