import Link from "next/link";
import { profile } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="text-sm font-medium tracking-tight text-foreground">
          {profile.name}
        </Link>
        <ul className="hidden items-center gap-7 text-xs uppercase tracking-[0.18em] text-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${profile.email}`}
          className="text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}