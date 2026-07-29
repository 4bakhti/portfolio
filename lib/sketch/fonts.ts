/**
 * Hand-lettered type for the sketch experience.
 *
 * Loaded through next/font so it is self-hosted and preloaded. The
 * `style.fontFamily` strings are what the canvas texture generator writes with,
 * which keeps the lettering inside the 3D scene identical to the HUD.
 */

import { Caveat, Patrick_Hand } from "next/font/google";

/** Signage and headings — a marker hand with strong character. */
export const handDisplay = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand-display",
  display: "swap",
});

/** Body copy — a neat print hand that stays readable at small sizes. */
export const handBody = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand-body",
  display: "swap",
});

export const sketchFontClass = `${handDisplay.variable} ${handBody.variable}`;
