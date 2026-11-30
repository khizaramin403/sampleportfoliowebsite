import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const content = (
    <div className="group flex h-full flex-col justify-between border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20 hover:bg-white/[0.03]">
      <div>
        <div className="mb-10 flex items-center justify-between text-xs text-muted">
          <span>
            ({String(index + 1).padStart(2, "0")})
            {project.type === "featured" && " · Featured"}
          </span>
          {project.url && (
            <span className="text-foreground opacity-0 transition-opacity group-hover:opacity-100">
              Visit ↗
            </span>
          )}
        </div>
        <h3 className="mb-3 pr-6 text-xl font-medium tracking-tight">{project.title}</h3>
        <p className="mb-6 text-sm leading-relaxed text-muted">{project.description[0]}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="border border-white/10 px-2 py-1 text-xs text-muted">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );

  if (project.url) {
    return (
      <a href={project.url} target="_blank" rel="noreferrer" className="block h-full">
        {content}
      </a>
    );
  }

  return <div className="h-full">{content}</div>;
}