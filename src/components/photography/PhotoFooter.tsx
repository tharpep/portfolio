import { Link } from 'next-view-transitions';

export default function PhotoFooter() {
  return (
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 pb-6 pt-14 text-sm text-neutral-300 sm:px-8">
      <a
        href="https://www.instagram.com/pryce_tharpe/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline-offset-4 hover:text-white hover:underline"
      >
        More on Instagram ↗︎
      </a>
      <Link href="/" className="underline-offset-4 hover:text-white hover:underline">
        I built this site too →
      </Link>
    </div>
  );
}
