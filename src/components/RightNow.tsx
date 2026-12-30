import Image from "next/image";
import { reading, readingNext, watching, type NowEntry } from "@/data/now";
import { getSpotifyData } from "@/lib/spotify-data";

function Entry({ title, by }: NowEntry) {
  return (
    <div className="min-w-0">
      <span className="block font-medium leading-snug text-white">{title}</span>
      {by && <span className="block text-sm text-neutral-300">{by}</span>}
    </div>
  );
}

export default async function RightNow() {
  const song = (await getSpotifyData())?.topTracksWeek[0];
  const column = "border-t border-neutral-700 pt-4";
  const label = "text-sm text-accent-200";

  return (
    <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.3fr_1fr]">
      {song && (
        <div className={column}>
          <dt className={label}>Listening</dt>
          <dd className="mt-1 flex items-start justify-between gap-4">
            <Entry title={song.name} by={song.artists} />
            {song.albumImage && <Image src={song.albumImage} alt="" width={64} height={64} className="size-14 rounded" />}
          </dd>
        </div>
      )}
      <div className={column}>
        <dt className={label}>Watching</dt>
        {watching.map((show) => (
          <dd key={show.title} className="mt-1 [&+dd]:mt-3">
            <Entry {...show} />
          </dd>
        ))}
      </div>
      <div className={column}>
        <dt className={label}>Reading</dt>
        {reading.map((book) => (
          <dd key={book.title} className="mt-1 [&+dd]:mt-3">
            <Entry {...book} />
          </dd>
        ))}
      </div>
      <div className={column}>
        <dt className={label}>Next up</dt>
        <dd className="mt-1">
          <Entry {...readingNext} />
        </dd>
      </div>
    </dl>
  );
}
