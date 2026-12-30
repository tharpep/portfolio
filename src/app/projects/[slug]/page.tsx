import type { Metadata } from "next";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import { backdrops } from "@/data/backdrops";
import { Link } from "@/components/PageTransitions";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug, getNextProject, getParentProject, getPreviousProject, getAllProjects, projectStatusLabel } from "@/lib/getProjects";
import { formatDateRange } from "@/lib/dates";
import { text } from "@/lib/typography";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import SystemDiagram from "@/components/SystemDiagram";

// Generate static params for all visible projects
export async function generateStaticParams() {
    const projects = getAllProjects();
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

// Generate metadata for each project
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return { title: "Project Not Found" };
    }

    return {
        title: `${project.title} – Projects – Pryce Tharpe`,
        description: project.description,
        alternates: { canonical: `/projects/${slug}` },
    };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const parent = getParentProject(slug);
    const nextProject = getNextProject(slug);
    const prevProject = getPreviousProject(slug);

    // Check if project uses new challenge/solution/result format
    const hasNewFormat = project.challenge && project.solution && project.result;

    return (
        <main id="main" data-accent="projects" className="relative isolate text-neutral-100 min-h-screen">
          <AmbientBackdrop photos={[{ id: "projects", url: `/images/backdrops/${backdrops.projects.photo}` }]} />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12">

                {/* Back Navigation */}
                <nav className="mb-8">
                    <Link
                        href={parent ? `/projects/${parent.slug}` : "/projects"}
                        className="inline-flex items-center text-accent-300 hover:text-accent-200 transition-colors text-sm"
                    >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M19 12H5m7-7l-7 7 7 7" />
                        </svg>
                        {parent ? "Back to Sazed" : "Back to Projects"}
                    </Link>
                </nav>

                {/* Hero Section */}
                <header className="mb-10">
                    <h1 className={`${text.pageTitle} mb-3`}>
                        {project.title}
                    </h1>

                    <p className={`${text.meta} mb-5`}>
                        {formatDateRange(project.dates)} · {projectStatusLabel(project.status)}
                    </p>

                    <p className="text-lg text-neutral-300 leading-relaxed mb-6">
                        {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className={text.tag}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-all duration-300 border border-neutral-600 hover:border-neutral-500"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                GitHub
                            </a>
                        )}
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-all duration-300 border border-neutral-600 hover:border-neutral-500"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                Live Demo
                            </a>
                        )}
                        {project.paperUrl && (
                            <a
                                href={project.paperUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white font-medium rounded-lg transition-all duration-300 border border-neutral-600 hover:border-neutral-500"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Read Paper
                            </a>
                        )}
                    </div>
                </header>

                {/* Divider */}
                <div className="h-px bg-neutral-700 mb-10"></div>

                {/* Hero Image */}
                {project.images && project.images.length > 0 && (
                    <ScrollFadeIn>
                        <figure className="mb-10">
                            <div className={`overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50`}>
                                <Image
                                    src={`/images/${project.images[0].path}`}
                                    alt={project.images[0].caption || `${project.title}`}
                                    width={900}
                                    height={600}
                                    className="w-full h-auto"
                                    priority
                                />
                            </div>
                            {project.images[0].caption && (
                                <figcaption className="mt-3 text-sm text-neutral-300 text-center">
                                    {project.images[0].caption}
                                </figcaption>
                            )}
                        </figure>
                    </ScrollFadeIn>
                )}

                {/* Architecture Diagram */}
                {project.systemMap && (
                    <ScrollFadeIn>
                        <section className="mb-10">
                            <h2 className={`${text.subTitle} mb-4`}>
                                How it fits together
                            </h2>
                            <SystemDiagram map={project.systemMap} title={project.title} />
                        </section>
                    </ScrollFadeIn>
                )}

                {project.systemMap && (
                    <ScrollFadeIn>
                        <section className="mb-10">
                            <h2 className={`${text.subTitle} mb-4`}>The parts</h2>
                            <dl className="grid gap-3 sm:grid-cols-2">
                                {project.systemMap.nodes.filter((part) => part.text).map((part) => (
                                    <div key={part.id} className="rounded-lg border border-neutral-800 bg-neutral-800/30 p-4">
                                        <dt className="font-semibold text-white">{part.name}</dt>
                                        <dd className="mt-1 text-sm text-neutral-300 leading-relaxed">
                                            {part.text}
                                            {part.slug && (
                                                <Link href={`/projects/${part.slug}`} aria-label={`More about the ${part.name}`} className="ml-2 whitespace-nowrap text-accent-300 hover:text-accent-200 transition-colors">
                                                    More →
                                                </Link>
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    </ScrollFadeIn>
                )}

                {/* Challenge / Solution / Result - New Format */}
                {hasNewFormat ? (
                    <>
                        <ScrollFadeIn>
                            <section className="mb-8">
                                <h2 className={`${text.subTitle} mb-3`}>Why I built it</h2>
                                <p className="text-neutral-300 leading-relaxed">{project.challenge}</p>
                            </section>
                        </ScrollFadeIn>

                        <ScrollFadeIn>
                            <section className="mb-8">
                                <h2 className={`${text.subTitle} mb-3`}>What I did</h2>
                                <div className="space-y-2">
                                    {project.solution?.map((point, index) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <span className="text-accent-300 mt-1">•</span>
                                            <p className="text-neutral-300 leading-relaxed">{point}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </ScrollFadeIn>

                        <ScrollFadeIn>
                            <section className="mb-10">
                                <h2 className={`${text.subTitle} mb-3`}>How it turned out</h2>
                                <p className="text-neutral-300 leading-relaxed">{project.result}</p>
                            </section>
                        </ScrollFadeIn>

                        {project.note && (
                            <ScrollFadeIn>
                                <section className="mb-10">
                                    <h2 className={`${text.subTitle} mb-3`}>Always changing</h2>
                                    <p className="text-neutral-300 leading-relaxed">{project.note}</p>
                                </section>
                            </ScrollFadeIn>
                        )}
                    </>
                ) : (
                    /* Fallback to highlights for projects not yet migrated */
                    <>
                        {project.highlights.length > 0 && (
                            <ScrollFadeIn>
                                <section className="mb-10">
                                    <h2 className={`${text.subTitle} mb-4`}>Key Achievements</h2>
                                    <div className="space-y-3">
                                        {project.highlights.map((highlight, index) => (
                                            <div key={index} className="flex items-start gap-3">
                                                <span className="text-accent-300 mt-1">•</span>
                                                <p className="text-neutral-300 leading-relaxed">{highlight}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </ScrollFadeIn>
                        )}
                    </>
                )}

                {/* Secondary Images (if more than 1 image) */}
                {project.images && project.images.length > 1 && (
                    <ScrollFadeIn>
                        <section className="mt-10 pt-8 border-t border-neutral-700">
                            <h2 className={`${text.subTitle} mb-4`}>Additional Screenshots</h2>
                            <div className="space-y-6">
                                {project.images.slice(1).map((image, index) => (
                                    <figure key={index}>
                                        <div className={`overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50`}>
                                            <Image
                                                src={`/images/${image.path}`}
                                                alt={image.caption || `${project.title} screenshot`}
                                                width={900}
                                                height={600}
                                                className="w-full h-auto"
                                            />
                                        </div>
                                        {image.caption && (
                                            <figcaption className="mt-3 text-sm text-neutral-300 text-center">
                                                {image.caption}
                                            </figcaption>
                                        )}
                                    </figure>
                                ))}
                            </div>
                        </section>
                    </ScrollFadeIn>
                )}

                {/* Bottom Navigation */}
                <ScrollFadeIn>
                    <nav className="mt-12 pt-8 border-t border-neutral-700">
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                            {prevProject ? (
                                <Link
                                    href={`/projects/${prevProject.slug}`}
                                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-800/50 transition-all hover:text-accent-300 flex-1`}
                                >
                                    <svg className="w-5 h-5 text-neutral-400 group-hover:text-current flex-shrink-0 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M19 12H5m7-7l-7 7 7 7" />
                                    </svg>
                                    <div className="min-w-0">
                                        <div className="text-xs text-neutral-300 font-mono">Previous</div>
                                        <div className="text-sm text-neutral-300 group-hover:text-current font-medium truncate">{prevProject.title}</div>
                                    </div>
                                </Link>
                            ) : (
                                <div className="flex-1"></div>
                            )}

                            <Link
                                href="/projects"
                                className={`group flex items-center justify-center gap-2 px-4 py-3 rounded-lg hover:bg-neutral-800/50 transition-all hover:text-accent-300`}
                            >
                                <svg className="w-5 h-5 text-neutral-400 group-hover:text-current" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                                <span className="text-sm text-neutral-300 group-hover:text-current font-medium font-mono">All Projects</span>
                            </Link>

                            {nextProject ? (
                                <Link
                                    href={`/projects/${nextProject.slug}`}
                                    className={`group flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-800/50 transition-all hover:text-accent-300 flex-1 justify-end text-right`}
                                >
                                    <div className="min-w-0">
                                        <div className="text-xs text-neutral-300 font-mono">Next</div>
                                        <div className="text-sm text-neutral-300 group-hover:text-current font-medium truncate">{nextProject.title}</div>
                                    </div>
                                    <svg className="w-5 h-5 text-neutral-400 group-hover:text-current flex-shrink-0 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M5 12h14m-7-7l7 7-7 7" />
                                    </svg>
                                </Link>
                            ) : (
                                <div className="flex-1"></div>
                            )}
                        </div>
                    </nav>
                </ScrollFadeIn>

            </div>
        </main>
    );
}
