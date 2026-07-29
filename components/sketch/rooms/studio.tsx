"use client";

/**
 * The Studio — the workbench. Skills pinned on a board to the left, the desk in
 * the middle, and what I'm currently on to the right.
 *
 * Laid out as one wide wall you pan across rather than a corridor, because these
 * are reference lists: you want to compare them side by side, not discover them
 * one at a time.
 */

import { useMemo } from "react";
import * as THREE from "three";

import { RailCamera } from "../camera";
import { InkLine, InkPlane, Sketched } from "../ink";
import { CeilingLight, PlankFloor, Plate, RoomShell } from "../pieces";
import { now, skillGroups } from "@/lib/data";
import { palette, roomAccent } from "@/lib/sketch/palette";
import { cardTexture, textTexture } from "@/lib/sketch/textures";

const HEIGHT = 4.6;

/** One colour per skill group, so the board reads as sorted at a glance. */
const SKILL_COLORS = ["#7fa8d4", "#5fb3a5", "#ef8a6d", "#e9b545", "#a68ed2", "#8ab765"];
/** The four "now" cards, in a warmer family than the skills board. */
const NOW_COLORS = ["#ef8a6d", "#e9b545", "#d97b8e", "#8ab765"];

/** Board heading, e.g. "SKILLS" — module scope so it isn't a render-time dep. */
function boardLabel(text: string, family: string, color: string) {
  return textTexture(text, { family, size: 92, width: 512, height: 140, color });
}

export function Studio({
  fontDisplay,
  fontBody,
  reducedMotion,
}: {
  fontDisplay: string;
  fontBody: string;
  reducedMotion: boolean;
}) {
  const skillCards = useMemo(
    () =>
      skillGroups.map((group, i) =>
        cardTexture({
          eyebrow: group.category,
          heading: group.skills.slice(0, 2).join(" · "),
          bullets: group.skills,
          displayFamily: fontDisplay,
          bodyFamily: fontBody,
          width: 460,
          height: 580,
          accent: SKILL_COLORS[i % SKILL_COLORS.length],
        }),
      ),
    [fontDisplay, fontBody],
  );

  const nowCards = useMemo(
    () => [
      { title: "Building", items: now.building },
      { title: "Learning", items: now.learning },
      { title: "Goals", items: now.goals },
      { title: "Reading", items: now.reading },
    ].map((section, i) =>
      cardTexture({
        eyebrow: `Now · ${now.updated}`,
        heading: section.title,
        bullets: section.items,
        displayFamily: fontDisplay,
        bodyFamily: fontBody,
        width: 460,
        height: 580,
        accent: NOW_COLORS[i % NOW_COLORS.length],
      }),
    ),
    [fontDisplay, fontBody],
  );

  const titleMap = useMemo(
    () =>
      textTexture("THE STUDIO", {
        family: fontDisplay,
        size: 130,
        width: 1024,
        height: 200,
        color: roomAccent.studio,
        stroke: true,
        strokeWidth: 4,
      }),
    [fontDisplay],
  );

  const skillsLabel = useMemo(() => boardLabel("SKILLS", fontDisplay, roomAccent.hall), [fontDisplay]);
  const nowLabel = useMemo(
    () => boardLabel("WHAT I'M ON", fontDisplay, roomAccent.gallery),
    [fontDisplay],
  );

  const width = 34;
  const limit = width / 2 - 4;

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
      <RoomShell width={width} height={HEIGHT} length={16} endWall={false} accent={roomAccent.studio} />
      {/* Back wall, spanning the full width. */}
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

      {[-11, -4, 4, 11].map((x) => (
        <CeilingLight key={x} position={[x, HEIGHT - 0.09, -1]} />
      ))}

      {/* --- Skills board, left --- */}
      <InkPlane
        width={2.6}
        height={0.71}
        map={skillsLabel}
        transparent
        outline={false}
        color="#ffffff"
        position={[-11, 3.6, -4.9]}
      />
      {skillCards.map((card, i) => (
        <Plate
          key={skillGroups[i].category}
          width={1.55}
          height={1.95}
          map={card}
          fontFamily={fontDisplay}
          frameColor={SKILL_COLORS[i % SKILL_COLORS.length]}
          position={[-15 + (i % 3) * 2.1, i < 3 ? 2.55 : 0.85 + 0.05, -4.86]}
          rotation={[0, 0, (((i % 2 ? 1 : -1) * 1.2) * Math.PI) / 180]}
        />
      ))}

      {/* --- The desk, centre --- */}
      <Desk fontBody={fontBody} />

      {/* --- Now board, right --- */}
      <InkPlane
        width={3.4}
        height={0.93}
        map={nowLabel}
        transparent
        outline={false}
        color="#ffffff"
        position={[11, 3.6, -4.9]}
      />
      {nowCards.map((card, i) => (
        <Plate
          key={i}
          width={1.62}
          height={2.02}
          map={card}
          fontFamily={fontDisplay}
          frameColor={NOW_COLORS[i % NOW_COLORS.length]}
          position={[8 + (i % 2) * 2.2, i < 2 ? 2.55 : 0.9, -4.86]}
          rotation={[0, 0, (((i % 2 ? -1 : 1) * 1.4) * Math.PI) / 180]}
        />
      ))}

      {/* Title floating over the middle of the room. */}
      <InkPlane
        width={5.2}
        height={1.02}
        map={titleMap}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 4.05, -4.9]}
      />
    </>
  );
}

/** Desk, monitor and the small clutter that makes a room look worked in. */
function Desk({ fontBody }: { fontBody: string }) {
  const top = useMemo(() => new THREE.BoxGeometry(4.2, 0.09, 1.5), []);
  const leg = useMemo(() => new THREE.BoxGeometry(0.11, 0.74, 0.11), []);
  const screen = useMemo(() => new THREE.BoxGeometry(2.1, 1.25, 0.08), []);
  const stand = useMemo(() => new THREE.BoxGeometry(0.24, 0.34, 0.16), []);
  const base = useMemo(() => new THREE.BoxGeometry(0.8, 0.05, 0.4), []);
  const keyboard = useMemo(() => new THREE.BoxGeometry(1.3, 0.05, 0.42), []);
  const mug = useMemo(() => new THREE.CylinderGeometry(0.13, 0.11, 0.26, 14), []);
  const tower = useMemo(() => new THREE.BoxGeometry(0.5, 1.05, 0.9), []);

  const code = useMemo(
    () =>
      textTexture("while (true) {\n  learn();\n  ship();\n}", {
        family: fontBody,
        size: 44,
        width: 512,
        height: 320,
        // Terminal green — it has to sit on the dark screen fill behind it.
        color: "#7fd6a0",
        align: "left",
        wobble: false,
      }),
    [fontBody],
  );

  return (
    <group position={[0, 0, -4]}>
      {/* Desk */}
      <Sketched geometry={top} position={[0, 0.78, 0]} color={palette.wood} />
      {[
        [-1.95, 0.6],
        [1.95, 0.6],
        [-1.95, -0.6],
        [1.95, -0.6],
      ].map(([x, z], i) => (
        <Sketched key={i} geometry={leg} position={[x, 0.37, z]} color={palette.trim} />
      ))}

      {/* Monitor — dark bezel, and the screen itself is the brightest thing in
          the room, which is what pulls your eye to the desk. */}
      <Sketched geometry={base} position={[0, 0.85, -0.35]} color="#4a4640" />
      <Sketched geometry={stand} position={[0, 1.04, -0.35]} color="#4a4640" />
      <Sketched geometry={screen} position={[0, 1.83, -0.35]} color="#3c3934" />
      <InkPlane
        width={1.98}
        height={1.14}
        color="#1e2a33"
        outline={false}
        position={[0, 1.83, -0.305]}
      />
      <InkPlane
        width={1.9}
        height={1.08}
        map={code}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 1.83, -0.3]}
      />

      {/* Peripherals and clutter */}
      <Sketched geometry={keyboard} position={[0, 0.85, 0.34]} color="#e8e2d4" />
      <Sketched geometry={mug} position={[1.35, 0.96, 0.3]} color={roomAccent.gallery} />
      <Sketched geometry={tower} position={[2.6, 0.52, -0.2]} color="#55504a" />

      {/* Chair, suggested with a few lines rather than modelled. */}
      <InkLine points={[[-0.55, 0.5, 1.5], [0.55, 0.5, 1.5]]} />
      <InkLine points={[[-0.55, 0.5, 1.5], [-0.55, 0.5, 2.0]]} />
      <InkLine points={[[0.55, 0.5, 1.5], [0.55, 0.5, 2.0]]} />
      <InkLine points={[[-0.55, 0.5, 2.0], [0.55, 0.5, 2.0]]} />
      <InkLine points={[[-0.5, 0.5, 2.0], [-0.5, 1.25, 2.1]]} />
      <InkLine points={[[0.5, 0.5, 2.0], [0.5, 1.25, 2.1]]} />
      <InkLine points={[[-0.5, 1.25, 2.1], [0.5, 1.25, 2.1]]} />
      <InkLine points={[[0, 0.5, 1.75], [0, 0.08, 1.75]]} />
    </group>
  );
}
