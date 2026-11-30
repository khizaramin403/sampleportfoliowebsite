import HeroCanvas from "@/components/sections/HeroCanvas";
import AnimatedText from "@/components/ui/AnimatedText";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-6 pt-32 pb-40 min-h-[85vh] flex items-center"
    >
      <div className="relative z-10 max-w-3xl">
        <p className="text-sm text-muted mb-6 uppercase tracking-widest">
          {profile.role} · {profile.focus}
        </p>
        <AnimatedText
          text={profile.name}
          className="text-6xl md:text-8xl font-medium tracking-tighter leading-[0.95] mb-8 bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent"
        />
        <p className="text-lg md:text-xl text-muted max-w-xl mb-10 leading-relaxed">
          {profile.summary}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-white/20 text-sm font-medium hover:border-white/40 hover:bg-white/5 transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 z-0">
        <HeroCanvas />
      </div>
    </section>
  );
}