"use client";

import { profile } from "@/lib/data";
import { useLenis } from "@/hooks/useLenis";

export default function Footer() {
  const lenis = useLenis();

  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="mx-auto max-w-6xl px-6 py-8 flex items-center justify-between text-xs text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <button
          onClick={() => lenis?.scrollTo(0, { duration: 1.4 })}
          className="hover:text-foreground transition-colors"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}