"use client";

import { profile } from "@/lib/data";
import { useLenis } from "@/hooks/useLenis";

export default function Footer() {
  const lenis = useLenis();

  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <button
          onClick={() => lenis?.scrollTo(0, { duration: 1.2 })}
          className="text-left transition-colors hover:text-foreground"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}