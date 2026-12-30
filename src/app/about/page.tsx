import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/components/PageTransitions";
import Music from "@/components/Music";
import { getSpotifyData } from "@/lib/spotify-data";
import PageBackdrop from "@/components/PageBackdrop";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import { text } from "@/lib/typography";

export const metadata: Metadata = {
  title: "About – Pryce Tharpe",
  description: "About Pryce Tharpe: AI Acceleration Fellow at Eli Lilly and Computer Engineering graduate of Purdue.",
  alternates: { canonical: '/about' },
};

const photos = [
  { name: "Japan", href: "/photography/japan", src: "/images/about/japan-crossing.jpg", alt: "People with umbrellas waiting at a railway crossing as a train passes" },
  { name: "Denver", href: "/photography/denver", src: "/images/about/denver.jpg", alt: "The neon sign on Union Station at night" },
  { name: "Wildlife", href: "/photography/wildlife", src: "/images/about/butterfly.jpg", alt: "A yellow swallowtail butterfly on a clover flower" },
];

// DEV PORTFOLIO ABOUT PAGE
// This is the professional about page for the development portfolio
// Keep separate from photography about page at /photography/about

export default async function About() {
  const spotifyData = await getSpotifyData();
  return (
    <main id="main" data-accent="about" className="relative isolate bg-neutral-900 text-neutral-100 px-4 sm:px-8 md:px-16 lg:px-32 py-8 sm:py-10 md:py-12 min-h-screen">
      <PageBackdrop page="about" />

      <ScrollFadeIn>
        {/* Hero Section */}
        <section className="text-center mb-12 sm:mb-16">
          <h1 className={`${text.pageTitle} mb-6`}>
            About Me
          </h1>

          {/* Quick Facts */}
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-4 py-2 text-sm font-medium bg-accent-900/30 text-accent-300 rounded-xl border border-accent-700/50">
              Purdue &apos;26 — Computer Engineering
            </span>
            <span className="px-4 py-2 text-sm font-medium bg-accent-900/30 text-accent-300 rounded-xl border border-accent-700/50">
              AI Acceleration Fellow @ Eli Lilly
            </span>
            <span className="px-4 py-2 text-sm font-medium bg-accent-900/30 text-accent-300 rounded-xl border border-accent-700/50">
              Full-Stack · AI · Cloud
            </span>
          </div>
        </section>

      </ScrollFadeIn>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">

        {/* Bio Section */}
        <ScrollFadeIn>
          <section>
            <div className="space-y-4 text-neutral-300 leading-relaxed">
              <p>
                I follow my curiosity. I started college wanting to be an electrical engineer, but once I got into software, I knew that was where I wanted to be. I switched to computer engineering and haven&apos;t looked back.
              </p>
              <p>
                That same instinct shapes how I work now. I gravitate toward problems that feel interesting: full-stack development, AI systems, cloud infrastructure.
              </p>
              <p>
                Right now I&apos;m focused on my fellowship at Eli Lilly, studying software architecture, and working on how to use AI effectively in software, like{" "}
                <Link href="/projects/kelsier" className="text-accent-400 hover:text-accent-300 transition-colors">Kelsier</Link>, a terminal workspace for running several coding agents at once.
              </p>
            </div>
          </section>
        </ScrollFadeIn>


        <ScrollFadeIn>
          <section>
            <h2 className={`${text.sectionTitle} mb-6`}>
              How I feel about AI
            </h2>
            <div className="space-y-4 text-neutral-300 leading-relaxed">
              <p>
                AI is a tool, and I use it a lot. It helped me design this site. It also makes it easy to build faster than I can understand, and I&apos;m still working on that.
              </p>
              <p>
                I don&apos;t support using AI to make art, especially art that someone is selling. I won&apos;t take money for anything AI helped me make artistically. Using it as a tool on your own work is different. I&apos;ve upscaled some of my photos in Lightroom, and they&apos;re still my photos.
              </p>
              <p>
                I think the future of AI is on hardware people own, not in giant data centers. It&apos;s like a game built on a really expensive PC that runs badly on everyone else&apos;s. If AI had to fit on a normal computer, people would have to make it efficient. IThat&apos;s part of why I like working on{" "}apos;m building one version of that myself:{" "}
                <Link href="/projects/local-harness" className="text-accent-400 hover:text-accent-300 transition-colors">Local Harness</Link>, which runs on my own PC.
              </p>
              <p>
                Needing that much hardware also leaves AI in the hands of a few big companies. I think that&apos;s where most of the ethical problems come from.
              </p>
            </div>
          </section>
        </ScrollFadeIn>

        {/* Personal Interests */}
        <ScrollFadeIn>
          <section>
            <h2 className={`${text.sectionTitle} mb-6`}>
              Beyond Code
            </h2>
            <div className="space-y-4 text-neutral-300 leading-relaxed mb-8">
              <p>
                Outside of software, I shoot photography, build custom PCs, and play guitar and bass. I also built a <Link href="/photography" className="text-accent-400 hover:text-accent-300 transition-colors">photography portfolio</Link> alongside this site.
              </p>
            </div>


            <ul className="grid grid-cols-3 gap-2 sm:gap-4">
              {photos.map((photo) => (
                <li key={photo.name}>
                  <Link href={photo.href} className="group block">
                    <div className="overflow-hidden rounded-lg">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={828}
                        height={552}
                        sizes="(min-width: 896px) 290px, 32vw"
                        className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2 text-sm text-neutral-300 transition-colors group-hover:text-accent-300">{photo.name}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </ScrollFadeIn>

        <Music data={spotifyData} />
      </div>
    </main>
  );
}
