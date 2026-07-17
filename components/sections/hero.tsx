"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { ScrambledText } from "@/components/ui/modern-animated-hero-section";
import { GlowCard, GlowRing } from "@/components/ui/spotlight-card";
import { site, scramblePhrases } from "@/lib/data";
import { cn } from "@/lib/utils";

const heroButton = (variant: "default" | "secondary" | "outline") =>
  cn(buttonVariants({ variant }), "h-11 px-5 gap-2 text-sm");

export function Hero() {
  const reduced = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 28 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  return (
    <section id="top" className="relative min-h-screen flex items-center">
      {/* Soft radial glow behind the headline — subtle, not decorative noise */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_45%_at_50%_35%,oklch(0.623_0.188_259.8/0.09),transparent)]"
      />
      <div className="mx-auto w-full max-w-6xl px-6 pt-28 pb-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-20 items-center">
          <div>
            <motion.p {...fadeUp(0.05)} className="font-mono text-sm text-primary mb-6 h-5">
              <ScrambledText phrases={scramblePhrases} />
            </motion.p>
            <motion.p
              {...fadeUp(0.15)}
              className="mb-4 text-xl md:text-2xl text-muted-foreground font-medium"
            >
              {site.role} · {site.subRole}
            </motion.p>
            <motion.h1
              {...fadeUp(0.25)}
              className="text-5xl md:text-7xl font-semibold tracking-tight text-balance leading-[1.05]"
            >
              {site.name}
            </motion.h1>
            <motion.p
              {...fadeUp(0.35)}
              className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
            >
              {site.description}
            </motion.p>
            <motion.div {...fadeUp(0.45)} className="mt-10 flex flex-wrap gap-3">
              <GlowRing glowColor="green">
                <a href="#projects" className={heroButton("default")}>
                  View Projects
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </GlowRing>
              <GlowRing glowColor="green">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={heroButton("secondary")}
                >
                  <FileText className="size-4" aria-hidden="true" />
                  Resume
                </a>
              </GlowRing>
              <GlowRing glowColor="green">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={heroButton("outline")}
                >
                  <GithubIcon />
                  GitHub
                </a>
              </GlowRing>
              <GlowRing glowColor="green">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={heroButton("outline")}
                >
                  <LinkedinIcon />
                  LinkedIn
                </a>
              </GlowRing>
            </motion.div>
          </div>

          <motion.aside {...fadeUp(0.55)} aria-label="Current focus">
            <GlowCard customSize glowColor="green" className="p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
              Current focus
            </p>
            <ul className="space-y-4">
              {site.focus.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-primary shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#now"
              className="mt-6 inline-flex items-center gap-1 py-2 text-sm text-primary hover:underline underline-offset-4"
            >
              See what I&apos;m up to now
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            </GlowCard>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
