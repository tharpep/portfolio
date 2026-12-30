import type { Project } from "@/lib/getProjects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  const columns = rest.length % 3 === 0 ? "xl:grid-cols-3" : "md:grid-cols-2";

  return (
    <div className="grid gap-4 md:gap-6">
      <ProjectCard project={lead} wide />
      <div className={`grid gap-4 md:gap-6 ${columns}`}>
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
