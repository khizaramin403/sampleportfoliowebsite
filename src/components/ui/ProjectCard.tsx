import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const content = (
    <div className="group relative h-full flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-colors">
      <div>
        <div className="flex items-center justify-between mb-8 text-xs">
          <span className="text-muted">
            ({String(index + 1).padStart(2, "0")})
            {project.type === "featured" && " · Featured"}
          </span>
          {project.url && (
            <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">
              Visit ↗
            </span>
          )}
        </div>
        <h3 className="text-2xl font-medium mb-4 pr-6">{project.title}</h3>
        <p className="text-sm text-muted leading-relaxed mb-6">{project.description[0]}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="text-xs px-2 py-1 rounded-full border border-white/10 text-muted">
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