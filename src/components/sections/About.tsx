import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 border-t border-white/5">
      <SectionHeading label="01" title="About" />
      <div className="grid md:grid-cols-3 gap-12" data-reveal>
        <div className="md:col-span-2 space-y-6 text-lg leading-relaxed text-muted">
          <p>{profile.summary}</p>
          <p>
            I focus on clean architecture, performance optimisation, and translating complex
            requirements into elegant user experiences. Based in {profile.location}.
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-muted">Location</span>
            <span>{profile.location}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-muted">Experience</span>
            <span>1.5+ years</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-muted">Focus</span>
            <span>{profile.focus}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span className="text-muted">GitHub</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent transition-colors"
            >
              /khizaramin403
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}