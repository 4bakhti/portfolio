import { BookOpen, Compass, GraduationCap, Hammer } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Reveal, SectionHeading } from "@/components/reveal";
import { now } from "@/lib/data";

const blocks = [
  { title: "Currently Learning", icon: GraduationCap, items: now.learning },
  { title: "Currently Reading", icon: BookOpen, items: now.reading },
  { title: "Currently Building", icon: Hammer, items: now.building },
  { title: "Current Goals", icon: Compass, items: now.goals },
];

export function Now() {
  return (
    <section id="now" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          index="03"
          label="Now"
          title="What I'm doing right now"
          description={`A living snapshot, inspired by nownownow.com. Last updated ${now.updated}.`}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {blocks.map((block, i) => (
            <Reveal key={block.title} delay={Math.min(i * 0.06, 0.2)} className="h-full">
              <GlowCard customSize glowColor="green" className="h-full p-6 md:p-7">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <block.icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold tracking-tight">{block.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span aria-hidden="true" className="text-primary mt-0.5 select-none">
                        ▸
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
