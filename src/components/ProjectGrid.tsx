import { getParts, type Project } from "@/lib/getProjects";
import ProjectBox from "./ProjectBox";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  const parts = getParts(lead.slug);

  return (
    <div className="grid gap-4 md:gap-6">
      {parts.length > 0 ? <ProjectBox project={lead} parts={parts} /> : <ProjectCard project={lead} wide />}
      <div className="grid gap-4 md:gap-6 md:grid-cols-2">
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
