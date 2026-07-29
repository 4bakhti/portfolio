"use client";

/**
 * The Reading Room — paper notes pinned above a shelf.
 *
 * These are reading notes on papers, so the set dressing is a library wall: a
 * long shelf of spines below, the notes themselves pinned above it. Clicking one
 * opens the full notes.
 */

import { useMemo } from "react";
import * as THREE from "three";

import { RailCamera } from "../camera";
import { InkLine, InkPlane, Sketched } from "../ink";
import { CeilingLight, CircleInk, PlankFloor, Plate, RoomShell } from "../pieces";
import { thoughts } from "@/lib/data";
import { palette, roomAccent } from "@/lib/sketch/palette";
import { cardTexture, seeded, textTexture } from "@/lib/sketch/textures";

const HEIGHT = 4.6;
const SPACING = 3.1;

/** One colour per note. */
const NOTE_COLORS = ["#a68ed2", "#7fa8d4", "#5fb3a5", "#e9b545", "#ef8a6d", "#d97b8e"];

/** Book spines, so the shelf reads as a real shelf and not a row of blanks. */
const SPINE_COLORS = [
  "#c9dced",
  "#d8cbe8",
  "#f3d5c6",
  "#f5e6bd",
  "#cfe6d8",
  "#eccfd8",
  "#e6ddc9",
];

export function Reading({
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
  const span = (thoughts.length - 1) * SPACING;
  const limit = span / 2 + 1;
  const width = span + 14;

  const notes = useMemo(
    () =>
      thoughts.map((thought, i) => {
        const color = NOTE_COLORS[i % NOTE_COLORS.length];
        return {
          thought,
          color,
          x: -span / 2 + i * SPACING,
          tilt: ((i % 2 === 0 ? 1 : -1) * (1 + (i % 3) * 0.8) * Math.PI) / 180,
          card: cardTexture({
            eyebrow: thought.tags.join(" · "),
            heading: thought.title,
            body: thought.excerpt,
            displayFamily: fontDisplay,
            bodyFamily: fontBody,
            width: 470,
            height: 620,
            accent: color,
          }),
        };
      }),
    [span, fontDisplay, fontBody],
  );

  const titleMap = useMemo(
    () =>
      textTexture("THE READING ROOM", {
        family: fontDisplay,
        size: 112,
        width: 1024,
        height: 180,
        color: roomAccent.reading,
        stroke: true,
        strokeWidth: 4,
      }),
    [fontDisplay],
  );

  const hintMap = useMemo(
    () =>
      textTexture("click a note to read it", {
        family: fontBody,
        size: 44,
        width: 700,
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
        min={-limit}
        max={limit}
        start={-limit}
        height={1.68}
        look={[0.24, 0.15]}
        bob={!reducedMotion}
      />

      <PlankFloor width={width} length={16} z={3} />
      <RoomShell width={width} height={HEIGHT} length={16} endWall={false} accent={roomAccent.reading} />
      <mesh position={[0, HEIGHT / 2, -5]}>
        <planeGeometry args={[width, HEIGHT]} />
        <meshBasicMaterial
          color={palette.wall}
          polygonOffset
          polygonOffsetFactor={2}
          polygonOffsetUnits={2}
        />
      </mesh>
      <InkLine points={[[-width / 2, 0.01, -5], [width / 2, 0.01, -5]]} />
      <InkLine points={[[-width / 2, HEIGHT, -5], [width / 2, HEIGHT, -5]]} opacity={0.6} />

      {Array.from({ length: Math.ceil(width / 8) }, (_, i) => (
        <CeilingLight key={i} position={[-width / 2 + 4 + i * 8, HEIGHT - 0.09, -1]} />
      ))}

      {/* Pinned notes. */}
      {notes.map((note, i) => (
        <group key={note.thought.title} position={[note.x, 0, -4.85]}>
          <Plate
            width={1.62}
            height={2.14}
            map={note.card}
            fontFamily={fontDisplay}
            frameColor={note.color}
            onSelect={() => onSelect(i)}
            position={[0, 2.55, 0]}
            rotation={[0, 0, note.tilt]}
          />
          {/* Coloured pin, matching its note. */}
          <mesh position={[0, 3.68, 0.06]}>
            <circleGeometry args={[0.05, 12]} />
            <meshBasicMaterial color={note.color} />
          </mesh>
          <CircleInk radius={0.05} position={[0, 3.68, 0.062]} />
        </group>
      ))}

      {/* Shelf of spines running under the notes. */}
      <Shelf width={width} count={Math.round(width * 3)} />

      <InkPlane
        width={5.4}
        height={0.95}
        map={titleMap}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 4.15, -4.9]}
      />
      <InkPlane
        width={3.2}
        height={0.37}
        map={hintMap}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 1.12, -4.86]}
      />
    </>
  );
}

/** A run of books, drawn as boxes of varying width and height. */
function Shelf({ width, count }: { width: number; count: number }) {
  const board = useMemo(() => new THREE.BoxGeometry(width - 2, 0.1, 0.62), [width]);

  const books = useMemo(() => {
    const rand = seeded(4177);
    const out: { x: number; w: number; h: number; lean: number; color: string }[] = [];
    let x = -width / 2 + 1.2;
    for (let i = 0; i < count && x < width / 2 - 1.4; i++) {
      const w = 0.09 + rand() * 0.14;
      out.push({
        x,
        w,
        h: 0.42 + rand() * 0.26,
        lean: rand() > 0.9 ? (rand() - 0.5) * 0.5 : 0,
        color: SPINE_COLORS[Math.floor(rand() * SPINE_COLORS.length)],
      });
      x += w + 0.02;
    }
    return out;
  }, [width, count]);

  const spine = useMemo(() => new THREE.BoxGeometry(1, 1, 0.34), []);

  return (
    <group position={[0, 0, -4.7]}>
      <Sketched geometry={board} position={[0, 0.62, 0]} color={palette.wood} />
      {books.map((b, i) => (
        <group key={i} position={[b.x, 0.67 + b.h / 2, 0]} rotation={[0, 0, b.lean]}>
          <Sketched geometry={spine} scale={[b.w, b.h, 1]} color={b.color} wobble={0.8} />
        </group>
      ))}
      {/* Shelf uprights. */}
      <InkLine points={[[-width / 2 + 1, 0, 0.3], [-width / 2 + 1, 1.5, 0.3]]} opacity={0.7} />
      <InkLine points={[[width / 2 - 1, 0, 0.3], [width / 2 - 1, 1.5, 0.3]]} opacity={0.7} />
    </group>
  );
}
