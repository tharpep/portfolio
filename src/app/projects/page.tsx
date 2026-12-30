import { getProjectGroups } from "@/lib/getProjects";
import type { Metadata } from "next";
import PageBackdrop from "@/components/PageBackdrop";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import ProjectGrid from "@/components/ProjectGrid";
import { text } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Projects – Pryce Tharpe",
  description: "Portfolio projects across data, AI, creative tech, and research.",
  alternates: { canonical: '/projects' },
};

// Enable static generation for better performance
export const dynamic = 'force-static';

export default function Projects() {
  
  return (
    <main id="main" data-accent="projects" className="relative isolate bg-neutral-900 text-neutral-100 px-4 sm:px-8 md:px-16 lg:px-32 py-12 min-h-screen overflow-visible">
      <PageBackdrop page="projects" />
      <ScrollFadeIn>
        {/* Hero Section */}
        <section className="text-center mb-16 overflow-visible">
          <div className="inline-block py-3 overflow-visible">
            <h1 className={`${text.pageTitle} mb-6`}>
              Projects
            </h1>
          </div>
          <p className="text-xl text-neutral-300 leading-relaxed max-w-4xl mx-auto">
            Projects spanning data pipelines, AI systems, full-stack development, and research.
            From embedded systems to cloud automation, these reflect what I&apos;ve built and learned.
          </p>
        </section>

      </ScrollFadeIn>

      {getProjectGroups().map((group) => (
        <section key={group.id} className="mb-16 max-w-6xl mx-auto">
          <ScrollFadeIn>
            <h2 className={`${text.sectionTitle} mb-6 md:mb-8`}>{group.name}</h2>
            <ProjectGrid projects={group.projects} />
          </ScrollFadeIn>
        </section>
      ))}
    </main>
  );
}
