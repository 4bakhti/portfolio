"use client";

/**
 * About — the journey as a corridor you walk forward through in time.
 *
 * Milestones alternate walls so you're always turning your head, and each is a
 * hung card. The earliest year is at your back when you arrive; walking forward
 * moves you toward "Next destination?" at the far end, which is the one bit of
 * staging the timeline really wants.
 */

import { useMemo } from "react";

import { RailCamera } from "../camera";
import { InkLine, InkPlane } from "../ink";
import { CeilingLight, PlankFloor, Plate, RoomShell } from "../pieces";
import { journey } from "@/lib/data";
import { roomAccent } from "@/lib/sketch/palette";
import { cardTexture, textTexture } from "@/lib/sketch/textures";

const WIDTH = 7.4;
const HEIGHT = 4.4;
const SPACING = 5.4;
const WALL = WIDTH / 2 - 0.06;

/** Cool early years warming toward the present. */
const TIMELINE_COLORS = [
  "#7fa8d4",
  "#6fb0c4",
  "#5fb3a5",
  "#8ab765",
  "#d4b74a",
  "#e9a54a",
  "#ef8a6d",
  "#d97b8e",
];

export function About({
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
  const length = journey.length * SPACING + 10;
  const startZ = length / 2 - 4;

  const stops = useMemo(
    () =>
      journey.map((milestone, i) => ({
        milestone,
        z: startZ - 4 - i * SPACING,
        left: i % 2 === 0,
        card: cardTexture({
          eyebrow: milestone.year,
          heading: milestone.title,
          body: milestone.summary,
          displayFamily: fontDisplay,
          bodyFamily: fontBody,
          width: 512,
          height: 620,
          // Warms gradually along the corridor, so walking the timeline reads as
          // moving through time even before you look at the years.
          accent: TIMELINE_COLORS[i % TIMELINE_COLORS.length],
        }),
      })),
    [startZ, fontDisplay, fontBody],
  );

  const titleMap = useMemo(
    () =>
      textTexture("ABOUT", {
        family: fontDisplay,
        size: 150,
        width: 512,
        height: 220,
        color: roomAccent.about,
        stroke: true,
        strokeWidth: 4,
      }),
    [fontDisplay],
  );

  const endMap = useMemo(
    () =>
      textTexture("still\nbeing\nwritten", {
        family: fontDisplay,
        size: 84,
        width: 512,
        height: 400,
        color: "#8a8880",
      }),
    [fontDisplay],
  );

  return (
    <>
      <RailCamera
        axis="z"
        min={-length / 2 + 3.6}
        max={startZ}
        start={startZ}
        look={[0.42, 0.16]}
        bob={!reducedMotion}
      />

      <PlankFloor width={WIDTH} length={length} />
      <RoomShell width={WIDTH} height={HEIGHT} length={length} accent={roomAccent.about} />

      {Array.from({ length: Math.ceil(length / 8) }, (_, i) => (
        <CeilingLight key={i} position={[0, HEIGHT - 0.09, length / 2 - 4 - i * 8]} />
      ))}

      {/* Title above the entrance, behind you as you set off. */}
      <InkPlane
        width={3}
        height={1.3}
        map={titleMap}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 3.1, length / 2 - 0.08]}
        rotation={[0, Math.PI, 0]}
      />

      {/* A single line running the length of the corridor: the timeline itself. */}
      <InkLine
        points={[
          [-WALL + 0.04, 1.05, length / 2 - 1],
          [-WALL + 0.04, 1.05, -length / 2 + 1],
        ]}
        opacity={0.45}
      />
      <InkLine
        points={[
          [WALL - 0.04, 1.05, length / 2 - 1],
          [WALL - 0.04, 1.05, -length / 2 + 1],
        ]}
        opacity={0.45}
      />

      {stops.map((stop, i) => (
        <group
          key={stop.milestone.title}
          position={[stop.left ? -WALL : WALL, 0, stop.z]}
          rotation={[0, stop.left ? Math.PI / 2 : -Math.PI / 2, 0]}
        >
          <Plate
            width={1.8}
            height={2.2}
            map={stop.card}
            fontFamily={fontDisplay}
            frameColor={TIMELINE_COLORS[i % TIMELINE_COLORS.length]}
            onSelect={() => onSelect(i)}
            position={[0, 2.05, 0.06]}
          />
          {/* Tick joining the card down to the timeline line. */}
          <InkLine
            points={[
              [0, 0.94, 0.05],
              [0, 0.6, 0.05],
            ]}
            opacity={0.6}
          />
          <InkLine
            points={[
              [-0.12, 0.6, 0.05],
              [0.12, 0.6, 0.05],
            ]}
            opacity={0.6}
          />
        </group>
      ))}

      {/* The far wall: the timeline runs out. */}
      <InkPlane
        width={2.4}
        height={1.9}
        map={endMap}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 2.3, -length / 2 + 0.08]}
      />
    </>
  );
}
