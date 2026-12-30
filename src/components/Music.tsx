import Image from "next/image";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import { albums } from "@/data/albums";
import type { SpotifyDisplayData } from "@/lib/spotify-types";
import { text } from "@/lib/typography";

const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export default function Music({ data }: { data: SpotifyDisplayData | null }) {
  return (
    <>
      <ScrollFadeIn>
        <section>
          <h2 className={`${text.sectionTitle} mb-6`}>Albums I love</h2>
          <ul className="grid grid-cols-3 gap-3 sm:gap-6">
            {albums.map((album) => (
              <li key={album.title}>
                <a href={album.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <Image src={album.cover} alt="" width={640} height={640} sizes="(min-width: 896px) 280px, 31vw" className="h-auto w-full rounded" />
                  <p className="mt-3 text-sm sm:text-base font-medium leading-snug text-white transition-colors group-hover:text-accent-300">{album.title}</p>
                  <p className="mt-0.5 text-sm text-neutral-300">{album.artist}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </ScrollFadeIn>

      {data && (
        <ScrollFadeIn>
          <section>
            <h2 className={text.sectionTitle}>On repeat</h2>
            <p className="mb-4 mt-2 text-sm text-neutral-300">
              My top songs on Spotify over four weeks. Last updated {month.format(new Date(data.lastUpdated))}.
            </p>
            <ol className="divide-y divide-neutral-800 border-y border-neutral-800">
              {data.topTracksWeek.map((track) => (
                <li key={track.spotifyUrl}>
                  <a href={track.spotifyUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-3">
                    <Image src={track.albumImage} alt="" width={48} height={48} className="size-12 rounded" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-white transition-colors group-hover:text-accent-300">{track.name}</span>
                      <span className="block truncate text-sm text-neutral-300">{track.artists}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </ScrollFadeIn>
      )}
    </>
  );
}
