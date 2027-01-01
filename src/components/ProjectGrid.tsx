import { getParts, type Project } from "@/lib/getProjects";
import ProjectBox from "./ProjectBox";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  const parts = getParts(lead.slug);
  const columns = rest.length % 3 === 0 ? "md:grid-cols-2 xl:grid-cols-3 md:max-xl:[&>:last-child]:col-span-2" : "md:grid-cols-2";

  return (
    <div className="grid gap-4 md:gap-6">
      {parts.length > 0 ? <ProjectBox project={lead} parts={parts} /> : <ProjectCard project={lead} wide />}
      <div className={`grid gap-4 md:gap-6 ${columns}`}>
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
