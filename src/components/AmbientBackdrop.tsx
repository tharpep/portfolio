"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';

export interface AmbientPhoto {
  id: string;
  url: string;
}

const SETTLE_MS = 150;

function Glow({ url, first, onCovered }: { url: string; first: boolean; onCovered: () => void }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`absolute inset-0 bg-neutral-900 transition-opacity ease-in-out ${first ? 'duration-200' : 'duration-[1200ms]'} ${loaded ? 'opacity-100' : 'opacity-0'}`}
      onTransitionEnd={onCovered}
    >
      <div className="absolute left-0 top-0 h-1/10 w-1/10 origin-top-left [transform:translate(-125%,-125%)_scale(12.5)]">
        <Image
          src={url}
          alt=""
          fill
          sizes="64px"
          onLoad={() => setLoaded(true)}
          className="object-cover opacity-45 blur-[8px] brightness-75 saturate-150"
        />
      </div>
    </div>
  );
}

export default function AmbientBackdrop({ photos }: { photos: AmbientPhoto[] }) {
  const [layers, setLayers] = useState(photos.slice(0, 1).map((photo) => ({ photo, key: 0 })));

  useEffect(() => {
    let settle: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        const photo = photos.find((p) => p.id === (entry?.target as HTMLElement | undefined)?.dataset.ambient);
        if (!photo) return;
        clearTimeout(settle);
        settle = setTimeout(() => {
          setLayers((current) =>
            current[current.length - 1].photo.id === photo.id
              ? current
              : [current[0], ...current.slice(1).slice(-1), { photo, key: current[current.length - 1].key + 1 }]
          );
        }, SETTLE_MS);
      },
      { rootMargin: '-49% 0px -49% 0px' }
    );
    document.querySelectorAll('[data-ambient]').forEach((element) => observer.observe(element));
    return () => {
      clearTimeout(settle);
      observer.disconnect();
    };
  }, [photos]);

  if (layers.length === 0) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {layers.map(({ photo, key }) => (
        <Glow
          key={key}
          url={photo.url}
          first={key === 0}
          onCovered={() => setLayers((current) => current.filter((layer) => layer.key >= key))}
        />
      ))}
      <div className="absolute inset-0 bg-[url(/images/grain.png)]" />
    </div>
  );
}
