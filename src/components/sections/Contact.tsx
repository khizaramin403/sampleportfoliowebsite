import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/5">
      <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
        <SectionHeading label="05" title="Contact" />
        <div className="max-w-2xl" data-reveal>
          <h3 className="text-4xl font-medium leading-tight tracking-tighter md:text-6xl">
            Let&apos;s build something considered.
          </h3>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block text-lg text-foreground underline decoration-white/20 underline-offset-4 transition-colors hover:decoration-white/60 md:text-xl"
          >
            {profile.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub ↗
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="transition-colors hover:text-foreground"
            >
              {profile.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}