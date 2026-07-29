/** Room graph for the sketch experience. */

export type RoomId = "hall" | "gallery" | "about" | "studio" | "reading";

export const ROOM_LABELS: Record<RoomId, string> = {
  hall: "The Hall",
  gallery: "The Gallery",
  about: "About",
  studio: "The Studio",
  reading: "The Reading Room",
};

/** What the HUD says you can do in each room. */
export const ROOM_CONTROLS: Record<RoomId, string> = {
  hall: "Scroll or drag to walk · move your mouse to look · click a door to enter",
  gallery: "Scroll or drag to pan along the wire · click a frame to inspect",
  about: "Scroll or drag to walk the timeline",
  studio: "Scroll or drag to look around the studio",
  reading: "Scroll or drag along the shelf · click a paper to read my notes",
};
