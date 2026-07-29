import type { Metadata } from "next";

import { SketchExperience } from "@/components/sketch/experience";
import { site } from "@/lib/data";
import { sketchFontClass } from "@/lib/sketch/fonts";

export const metadata: Metadata = {
  title: `${site.name} — a hand-drawn walkthrough`,
  description:
    "Walk through my work as a hand-drawn 3D sketchbook: a gallery of projects, a timeline, a studio, and a reading room. A plain-text version is at /classic.",
};

export default function Home() {
  return (
    <div className={sketchFontClass}>
      {/*
        Crawlers and anyone who lands here without WebGL should still be able to
        reach the real content, so the plain portfolio is one link away and that
        link is in the markup rather than behind the canvas.
      */}
      <a
        href="/classic"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        Skip the 3D walkthrough — open the standard portfolio
      </a>
      <SketchExperience />
    </div>
  );
}
