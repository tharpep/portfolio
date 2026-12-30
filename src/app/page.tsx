import { preload } from "react-dom";
import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/components/PageTransitions";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import ProjectGrid from "@/components/ProjectGrid";
import { getHomeLessons, lessonGroups } from "@/data/lessons";
import { getFeaturedProjects, getListedCount } from "@/lib/getProjects";
import { text } from "@/lib/typography";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  preload("/images/hero-fade.png", { as: "image", fetchPriority: "high" });
  const featuredProjects = getFeaturedProjects();
  const projectCount = getListedCount();

  return (
    <main id="main" className="text-neutral-100 relative z-10">
      {/* ─────────── Hero Intro ─────────── */}
      <section className="relative text-center min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center px-4 sm:px-8 md:px-16 lg:px-32 py-12 sm:py-20 md:py-24 lg:py-28 pb-24 sm:pb-20 md:pb-24 lg:pb-28">
        {/* Backdrop: runs up behind the nav and fades into the page */}
        <div aria-hidden="true" className="absolute inset-x-0 -top-20 bottom-0">
          <Image src="/images/denver-mountains.jpg" alt="" fill priority quality={90} sizes="100vw" className="object-cover opacity-75 sm:opacity-100" />
          <div className="absolute inset-0 bg-[url(/images/hero-fade.png)] bg-[length:128px_100%]" />
        </div>
        {/* Content */}
        <ScrollFadeIn>
          <div className="relative z-10">
            {/* Portrait: its bottom quarter fades into the page and sits under the heading */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 mx-auto size-60 md:size-[300px] rounded-full bg-neutral-900 [mask-image:linear-gradient(to_bottom,transparent_30%,#000_50%,#000_70%,transparent_98%)]" />
            <div className="relative mx-auto size-60 md:size-[300px] overflow-hidden rounded-full border border-neutral-700 [mask-image:linear-gradient(to_bottom,#000_58%,transparent_92%)]">
              <Image
                src="/images/pryce-tharpe.jpg"
                alt="Portrait of Pryce Tharpe"
                width={800}
                height={800}
                priority
                sizes="(min-width: 768px) 300px, 240px"
                className="h-full w-full object-cover"
              />
            </div>
            <h1 className={`${text.heroTitle} relative -mt-[60px] md:-mt-[75px] mb-4`}>
              Hi, I&apos;m Pryce
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-neutral-300 leading-relaxed max-w-3xl mx-auto mb-8 prose-relaxed">
              I&apos;m an AI Acceleration Fellow at Eli Lilly and a 2026 Purdue Computer Engineering grad. I build full-stack software and explore ways to use AI effectively and responsibly. I love to learn, discuss, and then to teach what I know to enable those around me.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-2xl mx-auto">
              <Link
                href="https://github.com/tharpep"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-600 hover:border-cyan-500/50 text-neutral-300 hover:text-white font-semibold rounded-xl transition-[transform,box-shadow,border-color,color,background] duration-300 ease-out hover:bg-neutral-800/50 hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.157-1.11-1.465-1.11-1.465-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.029-2.687-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.594 1.028 2.687 0 3.847-2.338 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.749 0 .267.18.578.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
                </svg>
                GitHub
              </Link>
            </div>
          </div>
        </ScrollFadeIn>

      </section>

      {/* Main Content Section */}
      <div id="content" className="relative px-4 sm:px-8 md:px-16 lg:px-32 pb-16 scroll-mt-28">

        {/* ─────────── Featured Projects ─────────── */}
        <ScrollFadeIn>
          <section className="mb-12 md:mb-16">
            <h2 className={`${text.sectionTitle} mb-6 md:mb-8 text-center`}>
              Featured Projects
            </h2>
            <div className="max-w-6xl mx-auto">
              <ProjectGrid projects={featuredProjects} />
            </div>
            <div className="text-center mt-10">
              <Link
                href="/projects"
                className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors text-lg group"
              >
                View all {projectCount} projects
                <span className="inline-block group-hover:translate-x-1 transition-transform duration-300 ease-out ml-1">→</span>
              </Link>
            </div>
          </section>
        </ScrollFadeIn>


        <ScrollFadeIn>
          <section className="mb-12 md:mb-16">
            <h2 className={`${text.sectionTitle} mb-6 md:mb-8 text-center`}>
              Things I learned
            </h2>
            <ul className="max-w-6xl mx-auto grid gap-4 md:grid-cols-3 md:gap-6">
              {getHomeLessons().map((lesson) => (
                <li key={lesson.id}>
                  <Link
                    href={`/learned#${lesson.id}`}
                    className="flex h-full items-center rounded-xl border border-neutral-700 bg-neutral-800/30 p-5 font-medium text-neutral-100 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
                  >
                    {lesson.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="text-center mt-8">
              <Link
                href="/learned"
                className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors text-lg group"
              >
                All {lessonGroups.flatMap((group) => group.lessons).length} lessons
                <span className="inline-block group-hover:translate-x-1 transition-transform duration-300 ease-out ml-1">→</span>
              </Link>
            </div>
          </section>
        </ScrollFadeIn>

        {/* ─────────── Current Work ─────────── */}
        <ScrollFadeIn>
          <section className="mb-12 md:mb-16">
            <h2 className={`${text.sectionTitle} mb-6 md:mb-8 text-center`}>
              Currently
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="rounded-2xl border border-neutral-700 bg-neutral-800/30 p-4 md:p-6">
                <ul className="space-y-3 md:space-y-4 text-neutral-300 text-sm md:text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1.5 text-xs">●</span>
                    <span>AI Acceleration Fellow at Eli Lilly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1.5 text-xs">●</span>
                    <span>B.S. Computer Engineering, Purdue University — May 2026</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-1.5 text-xs">●</span>
                    <span>Building Sazed, a personal AI agent with MCP integration</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </ScrollFadeIn>


        {/* ─────────── Let's Connect ─────────── */}
        <ScrollFadeIn>
          <section className="mb-12 md:mb-16">
            <h2 className={`${text.sectionTitle} mb-6 md:mb-8 text-center`}>
              Let&apos;s Connect
            </h2>
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="https://github.com/tharpep"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-600 hover:border-neutral-500 text-neutral-300 hover:text-white font-semibold rounded-xl transition-all duration-300 hover:bg-neutral-800"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.157-1.11-1.465-1.11-1.465-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.029-2.687-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.594 1.028 2.687 0 3.847-2.338 4.695-4.566 4.944.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.749 0 .267.18.578.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/pryce-tharpe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-600 hover:border-neutral-500 text-neutral-300 hover:text-white font-semibold rounded-xl transition-all duration-300 hover:bg-neutral-800"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
                <a
                  href="mailto:tharpep_pro@outlook.com"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-600 hover:border-neutral-500 text-neutral-300 hover:text-white font-semibold rounded-xl transition-all duration-300 hover:bg-neutral-800"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email
                </a>
              </div>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors text-lg group"
                >
                  More About Me
                  <span className="inline-block group-hover:translate-x-1 transition-transform duration-300 ease-out ml-1">→</span>
                </Link>
              </div>
            </div>
          </section>
        </ScrollFadeIn>

      </div>
    </main>
  );
}
