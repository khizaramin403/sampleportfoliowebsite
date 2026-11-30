import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="border-t border-white/5">
      <div className="mx-auto max-w-5xl px-6 py-24 md:py-28">
        <SectionHeading label="01" title="About" />
        <div className="grid gap-12 md:grid-cols-12" data-reveal>
          <div className="space-y-6 text-base leading-relaxed text-muted md:col-span-7 md:text-lg">
            <p>{profile.summary}</p>
            <p>
              I focus on clean architecture, performance optimisation, and translating complex
              requirements into elegant user experiences. Based in {profile.location}.
            </p>
          </div>
          <div className="space-y-4 text-sm md:col-span-4 md:col-start-9">
            <div className="flex justify-between border-b border-white/5 pb-3">
              <span className="text-muted">Location</span>
              <span>{profile.location}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-3">
              <span className="text-muted">Experience</span>
              <span>1.5+ years</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-3">
              <span className="text-muted">Focus</span>
              <span>{profile.focus}</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-3">
              <span className="text-muted">GitHub</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                /khizaramin403
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}