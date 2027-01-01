import { Link } from "@/components/PageTransitions";
import { projectStatusLabel, type Project } from "@/lib/getProjects";
import { formatDateRange } from "@/lib/dates";
import { text } from "@/lib/typography";
import ProjectLinks from "./ProjectLinks";

export default function ProjectBox({ project, parts }: { project: Project; parts: Project[] }) {
  return (
    <article className="group relative rounded-2xl border border-neutral-700 bg-neutral-800/40 p-5 md:p-6 transition-[border-color] duration-300 ease-out hover:not-has-[li:hover]:border-accent-500/50">
      <h3 className={text.cardTitle}>
        <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-accent-300 after:absolute after:inset-0 after:rounded-2xl after:content-['']">
          {project.title}
        </Link>
      </h3>

      <p className={`${text.meta} mt-1`}>
        {formatDateRange(project.dates)} · {projectStatusLabel(project.status)}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-neutral-300">{project.description}</p>

      <ul className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-6">
        {parts.map((part, index) => (
          <li
            key={part.slug}
            className={`group/part relative z-10 rounded-xl border border-neutral-700 bg-neutral-900/50 p-4 transition-[border-color,box-shadow] duration-300 ease-out hover:border-accent-500/50 hover:shadow-xl focus-within:border-accent-500/50 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2 md:max-lg:last:col-span-2"}`}
          >
            <h4 className="font-semibold text-white transition-colors group-hover/part:text-accent-300">
              <Link href={`/projects/${part.slug}`} className="after:absolute after:inset-0 after:rounded-xl after:content-['']">
                {part.title}
              </Link>
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-neutral-300">{part.description}</p>
          </li>
        ))}
      </ul>

      <div className="mt-5 group-has-[li:hover]:[&_span]:translate-x-0">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
