import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Reveal, SectionHeading } from "@/components/reveal";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          index="02"
          label="Skills"
          title="Tools I think in"
          description="No progress bars — percentages on skills are noise. These are grouped by how I actually use them."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={Math.min(i * 0.06, 0.3)} className="h-full">
              <GlowCard customSize glowColor="green" className="h-full p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm py-1 px-2.5">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
