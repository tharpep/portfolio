"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';

export interface AmbientPhoto {
  id: string;
  url: string;
}

function Glow({ url }: { url: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: loaded ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      <Image
        src={url}
        alt=""
        fill
        sizes="64px"
        onLoad={() => setLoaded(true)}
        className="scale-125 object-cover opacity-45 blur-[80px] brightness-75 saturate-150"
      />
    </motion.div>
  );
}

export default function AmbientBackdrop({ photos }: { photos: AmbientPhoto[] }) {
  const [activeId, setActiveId] = useState<string | undefined>(photos[0]?.id);
  const active = photos.find((photo) => photo.id === activeId) ?? photos[0];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setActiveId((entry.target as HTMLElement).dataset.ambient);
      },
      { rootMargin: '-49% 0px -49% 0px' }
    );
    document.querySelectorAll('[data-ambient]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [photos]);

  if (!active) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <AnimatePresence initial={false}>
        <Glow key={active.id} url={active.url} />
      </AnimatePresence>
      <div className="absolute inset-0 bg-[url(/images/photography/grain.png)]" />
    </div>
  );
}
