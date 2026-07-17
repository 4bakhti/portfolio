"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, FileText } from "lucide-react";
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
import { Reveal, SectionHeading } from "@/components/reveal";
import { thoughts, type Thought } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Preview cards shown before the visitor asks for the full list. */
const PREVIEW_COUNT = 3;

export function Thoughts() {
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLDivElement>(null);

  const visible = expanded ? thoughts : thoughts.slice(0, PREVIEW_COUNT);
  const hiddenCount = thoughts.length - PREVIEW_COUNT;

  function toggle() {
    if (!expanded) {
      setExpanded(true);
      return;
    }

    // Same collapse trick as the projects section: commit the shorter list,
    // then bring the reader back to the button they clicked.
    flushSync(() => setExpanded(false));
    toggleRef.current?.scrollIntoView({ block: "center" });
  }

  return (
    <section id="thoughts" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          index="05"
          label="Thoughts"
          title="Lessons, written down"
          description="Notes from the papers and articles I read — writing them down is how I make sure I actually understood."
        />

        <div id="thoughts-list" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((thought, i) => (
            <Reveal key={thought.title} className="h-full" delay={Math.min(i * 0.06, 0.25)}>
              <ThoughtCard thought={thought} />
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
                aria-controls="thoughts-list"
                className={cn(buttonVariants({ variant: "outline" }), "h-11 px-6 gap-2")}
              >
                {expanded ? "Show fewer notes" : `View all ${thoughts.length} notes`}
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
                ? `Showing all ${thoughts.length}`
                : `${hiddenCount} more ${hiddenCount === 1 ? "note" : "notes"}`}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/** Compact preview: source line, title, excerpt — the full notes live in the dialog. */
function ThoughtCard({ thought }: { thought: Thought }) {
  return (
    <GlowCard customSize glowColor="green" className="flex h-full flex-col p-6 md:p-7">
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="font-mono text-xs text-muted-foreground">{thought.meta}</p>
        <div className="flex gap-2">
          {thought.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="font-mono text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <h3 className="text-lg md:text-xl font-semibold tracking-tight text-balance">
        {thought.title}
      </h3>
      <p className="mt-3 flex-1 text-sm text-muted-foreground leading-relaxed">
        {thought.excerpt}
      </p>

      <div className="mt-6">
        <Dialog>
          <GlowRing glowColor="green">
            <DialogTrigger render={<Button variant="outline" className="h-10 px-4 gap-2" />}>
              Read more
              <ArrowRight aria-hidden="true" className="size-4" />
            </DialogTrigger>
          </GlowRing>
          <ThoughtDialogContent thought={thought} />
        </Dialog>
      </div>
    </GlowCard>
  );
}

/** The full reading notes, opened from the preview card's "Read more" button. */
function ThoughtDialogContent({ thought }: { thought: Thought }) {
  const hasFooter = thought.links?.length || thought.highlightsPdf;

  return (
    <DialogContent className="max-h-[85dvh] gap-0 overflow-y-auto p-6 sm:max-w-2xl">
      <DialogHeader>
        <p className="font-mono text-xs text-muted-foreground">{thought.meta}</p>
        <DialogTitle className="text-2xl font-semibold tracking-tight md:text-3xl">
          {thought.title}
        </DialogTitle>
        <DialogDescription className="text-base leading-relaxed">
          {thought.excerpt}
        </DialogDescription>
      </DialogHeader>

      <div className="mt-4 flex flex-wrap gap-2">
        {thought.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="font-mono text-xs">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-7 space-y-6">
        {thought.sections.map((section) => (
          <section key={section.heading}>
            <h4 className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
              {section.heading}
            </h4>
            {section.body && (
              <p className="text-sm text-foreground/85 leading-relaxed">{section.body}</p>
            )}
            {section.bullets && (
              <ul className={cn("space-y-1.5", section.body && "mt-3")}>
                {section.bullets.map((line) => (
                  <li
                    key={line}
                    className="flex gap-2.5 text-sm text-foreground/85 leading-relaxed"
                  >
                    <span aria-hidden="true" className="text-primary mt-0.5 select-none">
                      ▸
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {hasFooter && (
        <div className="mt-8 flex flex-wrap gap-3">
          {thought.highlightsPdf && (
            <GlowRing glowColor="green">
              <a
                href={thought.highlightsPdf}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4 gap-2")}
              >
                <FileText className="size-4" aria-hidden="true" />
                My highlights (PDF)
              </a>
            </GlowRing>
          )}
          {thought.links?.map((link) => (
            <GlowRing key={link.url} glowColor="green">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "secondary" }), "h-10 px-4 gap-2")}
              >
                {link.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </GlowRing>
          ))}
        </div>
      )}
    </DialogContent>
  );
}
