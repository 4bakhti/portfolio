"use client";

import { FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { GlowRing } from "@/components/ui/spotlight-card";
import { Reveal, SectionHeading } from "@/components/reveal";
import { site } from "@/lib/data";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear" as const,
        repeatDelay: 2,
        delay: 0.6,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 },
    ],
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear" as const,
        repeatDelay: 2,
        delay: 1.4,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 },
    ],
  },
  {
    path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear" as const,
        repeatDelay: 2,
        delay: 0.2,
      },
    },
    connectionPoints: [
      { cx: 142, cy: 427, r: 6.5 },
      { cx: 425.5, cy: 274, r: 6 },
    ],
  },
  {
    path: "M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427",
    gradientConfig: {
      initial: { x1: "40%", x2: "50%", y1: "160%", y2: "180%" },
      animate: { x1: "0%", x2: "10%", y1: "-40%", y2: "-20%" },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear" as const,
        repeatDelay: 2,
        delay: 1.0,
      },
    },
    connectionPoints: [
      { cx: 770, cy: 427, r: 6.5 },
      { cx: 493, cy: 274, r: 6 },
    ],
  },
  {
    path: "M380 168V17C380 11.4772 384.477 7 390 7H414",
    gradientConfig: {
      initial: { x1: "-40%", x2: "-10%", y1: "0%", y2: "20%" },
      animate: {
        x1: ["40%", "0%", "0%"],
        x2: ["10%", "0%", "0%"],
        y1: ["0%", "0%", "180%"],
        y2: ["20%", "20%", "200%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear" as const,
        repeatDelay: 2,
        delay: 1.8,
      },
    },
    connectionPoints: [
      { cx: 420.5, cy: 6.5, r: 6 },
      { cx: 380, cy: 168, r: 6 },
    ],
  },
];

// Blue accent family — matches the site palette instead of the stock cyan/violet
const gradientColors = {
  start: "#38BDF8",
  middle: "#3B82F6",
  end: "#6366F1",
};

const links = [
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
  { label: "GitHub", href: site.github, icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, icon: LinkedinIcon },
  { label: "Resume", href: site.resume, icon: FileText },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-24 md:pt-32">
        <SectionHeading
          index="06"
          label="Contact"
          title="Let's build something"
          description="Open to Software Engineering, AI/ML, and Forward Deployed Engineer internships. The fastest way to reach me is email."
        />
      </div>

      <Reveal>
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          baseColor="oklch(0.28 0.006 260)"
          accentColor="oklch(0.4 0.01 260)"
          className="h-[420px] md:h-[520px] bg-transparent"
        >
          <GlowRing glowColor="green" radius={9999}>
          <a
            href={`mailto:${site.email}`}
            className="group relative inline-block rounded-full bg-border p-px text-sm font-semibold leading-6 text-white shadow-2xl shadow-black/40 cursor-pointer no-underline"
          >
            <span className="absolute inset-0 overflow-hidden rounded-full">
              <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(52,211,153,0.4)_0%,rgba(52,211,153,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </span>
            <span className="relative z-10 flex h-[88px] w-[260px] md:h-[110px] md:w-[300px] items-center justify-center rounded-full bg-background ring-1 ring-white/10">
              <span className="text-2xl md:text-3xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 via-neutral-400 to-neutral-200 group-hover:from-white group-hover:via-neutral-200 group-hover:to-white transition-colors">
                Get in touch
              </span>
            </span>
          </a>
          </GlowRing>
        </PulseBeams>
      </Reveal>

      <div className="mx-auto max-w-6xl px-6 pb-16">
        <Reveal>
          <ul className="flex flex-wrap justify-center gap-2 md:gap-6">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md"
                >
                  <link.icon className="size-4" aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-xs text-muted-foreground">
            2026 {site.name} · {site.location}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Built with Next.js, TypeScript & Tailwind
          </p>
        </div>
      </footer>
    </section>
  );
}
