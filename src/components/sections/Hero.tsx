import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="hero" className="border-b border-white/5">
      <div className="mx-auto flex min-h-[78vh] max-w-5xl flex-col justify-center px-6 pb-24 pt-36">
        <p className="mb-6 text-xs uppercase tracking-[0.22em] text-muted">
          {profile.role} · {profile.focus}
        </p>
        <h1 className="max-w-4xl text-5xl font-medium leading-[0.95] tracking-tighter text-foreground md:text-7xl lg:text-8xl">
          {profile.name}
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {profile.summary}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Selected work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/30"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}