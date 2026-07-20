"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#now", label: "Now" },
  { href: "#journey", label: "Journey" },
  { href: "#thoughts", label: "Thoughts" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 pt-3">
      <nav
        className={cn(
          "mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full px-5 transition-all duration-300",
          scrolled ? "glass" : "border border-transparent"
        )}
        aria-label="Main navigation"
      >
        <Link
          href="#top"
          className="font-mono text-sm text-foreground hover:text-primary transition-colors py-3"
        >
          ba<span className="text-primary">.</span>
        </Link>
        <ul className="hidden md:flex items-center gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/25 hover:bg-white/5 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="md:hidden inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/25 hover:bg-white/5 hover:text-foreground"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
