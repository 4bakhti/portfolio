/**
 * The colour scheme for the sketch world.
 *
 * The look is a coloring book that's been filled in: the black ink outlines stay
 * exactly as they were, and colour goes *inside* them as flat crayon fills. That
 * ordering matters — if the colour carried the shapes instead of the lines, the
 * whole thing would stop reading as drawn.
 *
 * Every fill is desaturated and light. Fills sit behind a paper-grain multiply
 * overlay, which deepens and warms whatever is underneath, so colours that look
 * correct in isolation come out muddy on screen. These are picked to survive
 * that pass.
 */

export const palette = {
  /** Page and ink. Ink is a warm near-black, never pure #000. */
  paper: "#fdfbf4",
  ink: "#2b2620",

  /* -------------------------------------------------------------- interiors */

  wall: "#fdf6e8",
  /** Side walls sit a shade deeper than the ceiling so corners read. */
  wallSide: "#f7edda",
  ceiling: "#fefaf1",
  floor: "#e7c49a",
  trim: "#dcb488",

  /** Warm bulb glow for the strip lights. */
  glow: "#fff4d2",

  /* ---------------------------------------------------------------- outdoors */

  sky: "#d3e9f6",
  skyHigh: "#b6dbf0",
  cloud: "#ffffff",
  /** Two skyline depths — the far one is paler, for aerial perspective. */
  cityNear: "#c3d3e8",
  cityFar: "#dee7f3",
  paving: "#ecd6c4",

  /* ----------------------------------------------------------------- objects */

  wood: "#e5c795",
  frame: "#f6ead0",
  mount: "#fffdf7",
  book: "#f3e8d5",

  /* ------------------------------------------------------------------ accents
   *
   * One colour per room, used for that room's door, its signage and its HUD
   * highlight. Doors are the main thing you navigate by, so making each a
   * different colour is wayfinding, not decoration.
   */
  hall: "#7ba7d1",
  gallery: "#ef8a6d",
  about: "#5fb3a5",
  studio: "#e9b545",
  reading: "#a68ed2",
} as const;

/** Room accent lookup, mirroring the RoomId union in components/sketch/state. */
export const roomAccent = {
  hall: palette.hall,
  gallery: palette.gallery,
  about: palette.about,
  studio: palette.studio,
  reading: palette.reading,
} as const;

/** A softer wash of an accent, for large fills that shouldn't shout. */
export function wash(hex: string, amount = 0.62): string {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return `#${((mix(r) << 16) | (mix(g) << 8) | mix(b)).toString(16).padStart(6, "0")}`;
}
