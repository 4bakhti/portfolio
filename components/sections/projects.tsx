"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { GlowCard, GlowRing } from "@/components/ui/spotlight-card";
import { GithubIcon } from "@/components/icons";
import { Reveal, SectionHeading } from "@/components/reveal";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Preview cards shown before the visitor asks for the full list. */
const PREVIEW_COUNT = 3;

export function Projects() {
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLDivElement>(null);

  const visible = expanded ? projects : projects.slice(0, PREVIEW_COUNT);
  const hiddenCount = projects.length - PREVIEW_COUNT;

  function toggle() {
    if (!expanded) {
      setExpanded(true);
      return;
    }

    // Collapsing removes everything the reader scrolled past, so the browser
    // would dump them at the new page bottom. Commit the shorter list first,
    // then pull them back to the button they just clicked. Scroll easing is
    // left to `html { scroll-smooth }`, which globals.css already drops for
    // prefers-reduced-motion.
    flushSync(() => setExpanded(false));
    toggleRef.current?.scrollIntoView({ block: "center" });
  }

  return (
    <section id="projects">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <SectionHeading
          index="01"
          label="Projects"
          title="Case studies, not repo links"
          description="Each project is a problem I chose because it was hard. Open one to see what I built, how it works, and what went wrong along the way."
        />

        <div id="projects-list" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.title} className="h-full" delay={i * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {hiddenCount > 0 && (
          <div ref={toggleRef} className="mt-16 flex flex-col items-center gap-4">
            <GlowRing glowColor="green">
              <button
                type="button"
                onClick={toggle}
                aria-expanded={expanded}
                aria-controls="projects-list"
                className={cn(buttonVariants({ variant: "outline" }), "h-11 px-6 gap-2")}
              >
                {expanded ? "Show fewer projects" : `View all ${projects.length} projects`}
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 transition-transform duration-300",
                    expanded && "rotate-180"
                  )}
                />
              </button>
            </GlowRing>
            <p aria-live="polite" className="font-mono text-xs text-muted-foreground">
              {expanded
                ? `Showing all ${projects.length}`
                : `${hiddenCount} more ${hiddenCount === 1 ? "case study" : "case studies"}`}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/** Compact preview: image, title, tagline — the case study lives in the dialog. */
function ProjectCard({ project }: { project: Project }) {
  return (
    <GlowCard customSize dim glowColor="yellow" className="flex h-full flex-col p-4 md:p-5">
      <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-card">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover opacity-85"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((t) => (
            <Badge
              key={t}
              variant="secondary"
              className="font-mono text-xs bg-background/80 backdrop-blur-sm"
            >
              {t}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
          {project.tagline}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <Dialog>
            <GlowRing glowColor="green">
              <DialogTrigger
                render={<Button variant="outline" className="h-10 px-4 gap-2" />}
              >
                Read more
                <ArrowRight aria-hidden="true" className="size-4" />
              </DialogTrigger>
            </GlowRing>
            <ProjectDialogContent project={project} />
          </Dialog>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className={cn(buttonVariants({ variant: "ghost" }), "h-10 px-3 gap-2")}
          >
            <GithubIcon />
          </a>
        </div>
      </div>
    </GlowCard>
  );
}

/** The full case study, opened from the preview card's "Read more" button. */
function ProjectDialogContent({ project }: { project: Project }) {
  return (
    <DialogContent className="max-h-[85dvh] gap-0 overflow-y-auto p-6 sm:max-w-2xl">
      {/* Block-flow wrapper: DialogContent is display:grid, where a grid track
          can't size this fill-image box from aspect-ratio alone — the track
          collapses and the image overlaps the text below. A plain block wrapper
          restores normal flow so aspect-[16/7] resolves to a real height (the
          same reason it works in the project card). */}
      <div>
        <div className="relative mb-6 aspect-[16/7] overflow-hidden rounded-lg border border-border bg-card">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, 672px"
            className="object-cover opacity-85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-popover/70 via-transparent to-transparent"
          />
        </div>
      </div>

      <DialogHeader>
        <DialogTitle className="text-2xl font-semibold tracking-tight md:text-3xl">
          {project.title}
        </DialogTitle>
        <DialogDescription className="text-base leading-relaxed">
          {project.tagline}
        </DialogDescription>
      </DialogHeader>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((t) => (
          <Badge key={t} variant="secondary" className="font-mono text-xs">
            {t}
          </Badge>
        ))}
      </div>

      <dl className="mt-7 space-y-5">
        <CaseStudyRow label="Problem">{project.problem}</CaseStudyRow>
        <CaseStudyRow label="Solution">{project.solution}</CaseStudyRow>
        <CaseStudyList label="Architecture" items={project.architecture} />
        <CaseStudyList label="Challenges" items={project.challenges} />
        <CaseStudyList label="Lessons" items={project.lessons} />
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        <GlowRing glowColor="green">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4 gap-2")}
          >
            <GithubIcon />
            GitHub
          </a>
        </GlowRing>
        {project.demo && (
          <GlowRing glowColor="green">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "secondary" }), "h-10 px-4 gap-2")}
            >
              Live Demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </GlowRing>
        )}
      </div>
    </DialogContent>
  );
}

function CaseStudyRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-widest text-primary mb-2">{label}</dt>
      <dd className="text-sm text-foreground/85 leading-relaxed">{children}</dd>
    </div>
  );
}

function CaseStudyList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-widest text-primary mb-2">{label}</dt>
      <dd>
        <ul className="space-y-1.5">
          {items.map((line) => (
            <li key={line} className="flex gap-2.5 text-sm text-foreground/85 leading-relaxed">
              <span aria-hidden="true" className="text-primary mt-0.5 select-none">
                ▸
              </span>
              {line}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}
