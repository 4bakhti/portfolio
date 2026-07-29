"use client";

/**
 * The Gallery — projects pegged to a wire strung across a rooftop.
 *
 * The rooftop setting does real work: it gets the frames off a flat wall and
 * gives the scene a horizon, so panning along the wire has parallax (skyline
 * behind, railing in front) instead of sliding a flat strip left and right.
 */

import { useMemo } from "react";

import { RailCamera } from "../camera";
import { InkLine, InkPlane } from "../ink";
import { Cloud, PlankFloor, Plate, Railing, Skyline } from "../pieces";
import { projects } from "@/lib/data";
import { palette, roomAccent } from "@/lib/sketch/palette";
import { skyTexture, sketchPlateTexture, textTexture } from "@/lib/sketch/textures";

const SPACING = 4.3;
const WIRE_Y = 3.15;

/**
 * A colour per project, cycled. Frames on a wire all at the same height need
 * *something* to tell them apart at a glance, and colour does it before any of
 * the lettering is legible.
 */
const PLATE_COLORS = [
  roomAccent.gallery,
  roomAccent.hall,
  roomAccent.studio,
  roomAccent.about,
  roomAccent.reading,
];

export function Gallery({
  onSelect,
  fontDisplay,
  fontBody,
  reducedMotion,
}: {
  onSelect: (index: number) => void;
  fontDisplay: string;
  fontBody: string;
  reducedMotion: boolean;
}) {
  const span = (projects.length - 1) * SPACING;
  const limit = span / 2;

  // Frames alternate height slightly so the row doesn't read as a ruler.
  const hangs = useMemo(
    () =>
      projects.map((p, i) => {
        const color = PLATE_COLORS[i % PLATE_COLORS.length];
        return {
          project: p,
          color,
          x: -limit + i * SPACING,
          drop: 0.34 + (i % 3) * 0.13,
          tilt: ((i % 2 === 0 ? 1 : -1) * (1.4 + (i % 3) * 0.9) * Math.PI) / 180,
          plate: sketchPlateTexture(i + 1, p.title, fontDisplay, color),
        };
      }),
    [limit, fontDisplay],
  );

  const titleMap = useMemo(
    () =>
      textTexture("THE GALLERY", {
        family: fontDisplay,
        size: 130,
        width: 1024,
        height: 220,
        color: roomAccent.gallery,
        stroke: true,
        strokeWidth: 4,
      }),
    [fontDisplay],
  );

  const hintMap = useMemo(
    () =>
      textTexture("click a frame to inspect the project", {
        family: fontBody,
        size: 44,
        width: 1024,
        height: 80,
        color: "#8a8880",
        wobble: false,
      }),
    [fontBody],
  );

  return (
    <>
      <RailCamera
        axis="x"
        min={-limit - 1.2}
        max={limit + 1.2}
        start={-limit}
        height={1.7}
        look={[0.22, 0.14]}
        bob={!reducedMotion}
      />

      {/* Sky, behind everything. Sits inside the fog range so the gradient still
          reads rather than being washed flat. */}
      <InkPlane
        width={span + 120}
        height={60}
        map={skyTexture()}
        outline={false}
        color="#ffffff"
        position={[0, 18, -38]}
      />

      {/* Rooftop deck, and the parapet you're standing behind. */}
      <PlankFloor width={span + 14} length={16} y={0} z={4} color={palette.paving} />
      <Railing width={span + 14} z={-3.4} />

      {/* City behind, at two depths. The far layer is paler — aerial perspective
          does more for the sense of distance here than the parallax does. */}
      <Skyline width={span + 60} seed={11} z={-19} baseY={-1.6} scale={0.85} color={palette.cityNear} />
      <Skyline width={span + 70} seed={29} z={-30} baseY={-2.4} scale={1.25} color={palette.cityFar} />

      {/* Sky. */}
      {[
        { x: -12, y: 7.2, s: 1.5, sp: 0.05 },
        { x: -3, y: 8.4, s: 1.1, sp: 0.07 },
        { x: 8, y: 7.6, s: 1.7, sp: 0.04 },
        { x: 17, y: 8.9, s: 1.25, sp: 0.06 },
      ].map((c, i) => (
        <Cloud key={i} position={[c.x, c.y, -24]} scale={c.s} speed={reducedMotion ? 0 : c.sp} />
      ))}

      {/* The wire, plus a slack sag between each pair of posts. */}
      <InkLine
        points={[
          [-limit - 4, WIRE_Y + 0.12, -2.4],
          [0, WIRE_Y - 0.06, -2.4],
          [limit + 4, WIRE_Y + 0.12, -2.4],
        ]}
        wobble={1.3}
      />

      {/* Hanging frames. */}
      {hangs.map((h, i) => (
        <group key={h.project.title} position={[h.x, 0, -2.4]}>
          {/* Two pegs holding the frame to the wire. */}
          <InkLine
            points={[
              [-0.5, WIRE_Y - 0.02, 0],
              [-0.42, WIRE_Y - h.drop, 0],
            ]}
            wobble={1.1}
          />
          <InkLine
            points={[
              [0.5, WIRE_Y - 0.02, 0],
              [0.42, WIRE_Y - h.drop, 0],
            ]}
            wobble={1.1}
          />
          <Plate
            width={1.52}
            height={2.02}
            map={h.plate}
            title={h.project.title}
            fontFamily={fontDisplay}
            frameColor={h.color}
            onSelect={() => onSelect(i)}
            position={[0, WIRE_Y - h.drop - 1.01, 0.05]}
            rotation={[0, 0, h.tilt]}
          />
        </group>
      ))}

      {/* Room title, floating above the wire like a banner. */}
      <InkPlane
        width={5.6}
        height={1.2}
        map={titleMap}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 5.4, -6]}
      />
      <InkPlane
        width={5.2}
        height={0.4}
        map={hintMap}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 4.7, -6]}
      />
    </>
  );
}
