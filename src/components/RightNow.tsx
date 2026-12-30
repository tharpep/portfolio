import Image from "next/image";
import { reading, watching } from "@/data/now";
import { getSpotifyData } from "@/lib/spotify-data";

export default async function RightNow() {
  const song = (await getSpotifyData())?.topTracksWeek[0];
  const items: { label: string; title: string; by: string; image?: string }[] = [
    ...(song ? [{ label: "Listening", title: song.name, by: song.artists, image: song.albumImage }] : []),
    { label: "Watching", ...watching },
    { label: "Reading", ...reading },
  ];

  return (
    <dl className="mt-8 grid gap-6 sm:auto-cols-fr sm:grid-flow-col">
      {items.map(({ label, title, by, image }) => (
        <div key={label} className="border-t border-neutral-700 pt-4">
          <dt className="text-sm text-accent-300">{label}</dt>
          <dd className="mt-1 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <span className="block font-medium leading-snug text-white">{title}</span>
              <span className="block text-sm text-neutral-300">{by}</span>
            </div>
            {image && <Image src={image} alt="" width={64} height={64} className="size-14 rounded" />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
