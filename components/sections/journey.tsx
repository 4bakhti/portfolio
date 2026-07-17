"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Reveal, SectionHeading } from "@/components/reveal";
import { journey } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Journey() {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const uid = useId();

  return (
    <section id="journey" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          index="04"
          label="Journey"
          title="How I got here"
          description="Not a list of buzzwords — a timeline of the problems I chased and what each one taught me. Click any milestone to expand it."
        />

        <ol className="relative border-l border-border ml-3 md:ml-6 space-y-2">
          {journey.map((milestone, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={`${milestone.year}-${milestone.title}`} delay={Math.min(i * 0.05, 0.3)}>
                <li className="relative pl-8 md:pl-12 pb-3">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[5px] top-4 size-[9px] rounded-full border-2 transition-colors",
                      isOpen ? "bg-primary border-primary" : "bg-background border-muted-foreground/40"
                    )}
                  />
                  <GlowCard
                    customSize
                    dim
                    glowColor="yellow"
                    className={cn("p-0", isOpen && "ring-1 ring-primary/30")}
                  >
                  <div
                    className={cn(
                      "rounded-xl transition-colors",
                      isOpen ? "bg-card" : "hover:bg-card/60"
                    )}
                  >
                  <button
                    id={`${uid}-trigger-${i}`}
                    onClick={(e) => {
                      // A drag that ends inside the header is the user selecting
                      // text, not asking to toggle the panel.
                      const sel = window.getSelection();
                      if (sel && !sel.isCollapsed && e.currentTarget.contains(sel.anchorNode)) {
                        return;
                      }
                      setOpen(isOpen ? null : i);
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-panel-${i}`}
                    className={cn(
                      "w-full text-left rounded-xl p-5 md:p-6 cursor-pointer select-text",
                      "focus-visible:outline-2 focus-visible:outline-ring"
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs text-primary mb-1.5">{milestone.year}</p>
                        <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                          {milestone.title}
                        </h3>
                        <p className="mt-1.5 text-sm md:text-base text-muted-foreground">
                          {milestone.summary}
                        </p>
                      </div>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-5 shrink-0 mt-1 text-muted-foreground transition-transform duration-300",
                          isOpen && "rotate-180 text-primary"
                        )}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${uid}-panel-${i}`}
                        role="region"
                        aria-labelledby={`${uid}-trigger-${i}`}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 md:px-6 pb-5 md:pb-6 space-y-4">
                          <p className="text-sm md:text-base leading-relaxed text-foreground/90">
                            {milestone.details}
                          </p>
                          {milestone.highlights && (
                            <ul className="space-y-2">
                              {milestone.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="flex gap-2.5 text-sm md:text-base text-muted-foreground leading-relaxed"
                                >
                                  <span aria-hidden="true" className="text-primary mt-0.5 select-none">
                                    ▸
                                  </span>
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          )}
                          <div className="flex flex-wrap gap-2">
                            {milestone.tech.map((t) => (
                              <Badge key={t} variant="secondary" className="font-mono text-xs">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  </div>
                  </GlowCard>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
