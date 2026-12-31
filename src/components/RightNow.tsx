import { reading, readingNext, watching, type NowEntry } from "@/data/now";

function Entry({ title, by }: NowEntry) {
  return (
    <div className="min-w-0">
      <span className="block font-medium leading-snug text-white">{title}</span>
      {by && <span className="block text-sm text-neutral-300">{by}</span>}
    </div>
  );
}

export default function RightNow() {
  const column = "border-t border-neutral-700 pt-4";
  const label = "text-sm text-accent-200";

  return (
    <dl className="mt-8 grid gap-6 sm:grid-cols-[1fr_1.3fr_1fr]">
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
