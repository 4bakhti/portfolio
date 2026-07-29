import type { Metadata } from "next";

import { IntroGate } from "@/components/intro-gate";
import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Now } from "@/components/sections/now";
import { Journey } from "@/components/sections/journey";
import { Thoughts } from "@/components/sections/thoughts";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "The standard, scrollable version of the portfolio — every project, milestone and paper note in plain HTML.",
};

export default function Classic() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md"
      >
        Skip to main content
      </a>
      <IntroGate />
      <SiteNav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Now />
        <Journey />
        <Thoughts />
        <Contact />
      </main>
    </>
  );
}
