import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-white/5">
      <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
        <SectionHeading label="03" title="Projects" />
        <div className="grid gap-4 md:grid-cols-2" data-reveal>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}