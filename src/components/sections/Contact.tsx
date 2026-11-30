import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 border-t border-white/5">
      <SectionHeading label="05" title="Contact" />
      <div className="max-w-2xl" data-reveal>
        <h3 className="text-4xl md:text-6xl font-medium tracking-tighter leading-tight mb-8">
          Let&apos;s build something together.
        </h3>
        <MagneticButton
          href={`mailto:${profile.email}`}
          className="inline-block text-xl text-accent hover:underline underline-offset-4 mb-12"
        >
          {profile.email}
        </MagneticButton>
        <div className="flex flex-wrap gap-8 text-sm">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted hover:text-foreground transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="text-muted hover:text-foreground transition-colors"
          >
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}