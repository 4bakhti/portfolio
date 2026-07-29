"use client";

/**
 * The Hall — the hub corridor you land in.
 *
 * Doors sit in the side walls with signs above them, so they read as you walk
 * past rather than all competing for attention at once. The corridor is longer
 * than it needs to be on purpose: the run of receding plank lines and ceiling
 * lights is what sells the depth.
 */

import { useMemo } from "react";
import * as THREE from "three";

import { RailCamera } from "../camera";
import { InkLine, InkPlane, Sketched } from "../ink";
import { CeilingLight, Door, PlankFloor, Plate, RoomShell } from "../pieces";
import type { RoomId } from "../state";
import { projects, site } from "@/lib/data";
import { palette, roomAccent } from "@/lib/sketch/palette";
import { textTexture } from "@/lib/sketch/textures";

const WIDTH = 7;
const HEIGHT = 4.4;
const LENGTH = 48;
const WALL = WIDTH / 2 - 0.02;

export function Hall({
  onNavigate,
  onContact,
  fontDisplay,
  fontBody,
  reducedMotion,
}: {
  onNavigate: (room: RoomId) => void;
  onContact: () => void;
  fontDisplay: string;
  fontBody: string;
  reducedMotion: boolean;
}) {
  // Big outlined name lettering, straight ahead as you arrive.
  const nameMap = useMemo(
    () =>
      textTexture(site.name.toUpperCase().replace(" ", "\n"), {
        family: fontDisplay,
        size: 150,
        width: 1024,
        height: 512,
        // Coral outline against the blue-washed walls — the one warm note you
        // see first on arriving.
        color: roomAccent.gallery,
        stroke: true,
        strokeWidth: 4,
        wobble: true,
      }),
    [fontDisplay],
  );

  const roleMap = useMemo(
    () =>
      textTexture(`< ${site.role.toLowerCase()} / >`, {
        family: fontBody,
        size: 52,
        width: 1024,
        height: 110,
        color: "#5c5a54",
        wobble: false,
      }),
    [fontBody],
  );

  const hintMap = useMemo(
    () =>
      textTexture("scroll or drag to walk", {
        family: fontBody,
        size: 46,
        width: 512,
        height: 90,
        color: "#8a8880",
        wobble: false,
      }),
    [fontBody],
  );

  const doormat = useMemo(() => new THREE.BoxGeometry(2.2, 0.04, 1.1), []);

  return (
    <>
      <RailCamera
        axis="z"
        min={-LENGTH / 2 + 3.4}
        max={LENGTH / 2 - 4}
        start={LENGTH / 2 - 4}
        bob={!reducedMotion}
      />

      <PlankFloor width={WIDTH} length={LENGTH} />
      <RoomShell width={WIDTH} height={HEIGHT} length={LENGTH} accent={palette.hall} />

      {/* Lights receding down the corridor. */}
      {[16, 8, 0, -8, -16].map((z) => (
        <CeilingLight key={z} position={[0, HEIGHT - 0.09, z]} />
      ))}

      {/* Title wall, on the end you're facing. */}
      <group position={[0, 0, -LENGTH / 2 + 0.06]}>
        <InkPlane
          width={5.4}
          height={2.7}
          map={nameMap}
          transparent
          outline={false}
          color="#ffffff"
          position={[0, 2.85, 0]}
        />
        <InkPlane
          width={4.4}
          height={0.47}
          map={roleMap}
          transparent
          outline={false}
          color="#ffffff"
          position={[0, 1.55, 0]}
        />
      </group>

      {/* Doormat with a walking hint, right where you start. */}
      <group position={[0, 0.02, LENGTH / 2 - 5.6]}>
        <Sketched geometry={doormat} color={roomAccent.about} wobble={1} />
        <InkPlane
          width={1.9}
          height={0.33}
          map={hintMap}
          transparent
          outline={false}
          color="#ffffff"
          position={[0, 0.03, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </group>

      {/* --- Doors. Left wall faces +x, right wall faces -x. --- */}
      <Door
        label={"THE\nGALLERY"}
        fontFamily={fontDisplay}
        hint={`${projects.length} projects, framed`}
        panelColor={roomAccent.gallery}
        onEnter={() => onNavigate("gallery")}
        position={[-WALL, 0, 9]}
        rotation={[0, Math.PI / 2, 0]}
      />

      <Door
        label="ABOUT"
        fontFamily={fontDisplay}
        hint="the road so far"
        panelColor={roomAccent.about}
        onEnter={() => onNavigate("about")}
        position={[WALL, 0, 1.5]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      <Door
        label={"THE\nSTUDIO"}
        fontFamily={fontDisplay}
        hint="tools & what I'm on now"
        panelColor={roomAccent.studio}
        onEnter={() => onNavigate("studio")}
        position={[-WALL, 0, -7.5]}
        rotation={[0, Math.PI / 2, 0]}
      />

      <Door
        label={"THE\nREADING ROOM"}
        fontFamily={fontDisplay}
        hint="paper notes"
        panelColor={roomAccent.reading}
        onEnter={() => onNavigate("reading")}
        position={[WALL, 0, -15]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      {/* Small framed doodles, to break up long blank wall runs. */}
      <WallDoodle position={[WALL - 0.02, 2.5, 14]} rotation={[0, -Math.PI / 2, 0]} seed={3} fontFamily={fontBody} />
      <WallDoodle position={[-WALL + 0.02, 2.4, 2]} rotation={[0, Math.PI / 2, 0]} seed={9} fontFamily={fontBody} />
      <WallDoodle position={[WALL - 0.02, 2.6, -9]} rotation={[0, -Math.PI / 2, 0]} seed={5} fontFamily={fontBody} />

      {/* Contact card resting against the end wall. */}
      <ContactPost fontDisplay={fontDisplay} fontBody={fontBody} onOpen={onContact} />
    </>
  );
}

const DOODLE_COLORS = [
  roomAccent.studio,
  roomAccent.reading,
  roomAccent.about,
  roomAccent.gallery,
  roomAccent.hall,
];

function WallDoodle({
  seed,
  fontFamily,
  ...groupProps
}: { seed: number; fontFamily: string } & Omit<React.ComponentProps<"group">, "children">) {
  const color = DOODLE_COLORS[seed % DOODLE_COLORS.length];
  const map = useMemo(
    () =>
      textTexture(["{ }", "</>", "λ", "∑", "git"][seed % 5], {
        family: fontFamily,
        size: 120,
        width: 256,
        height: 256,
        color,
        wobble: true,
      }),
    [seed, fontFamily, color],
  );
  return (
    <group {...groupProps}>
      <Plate width={0.62} height={0.62} map={map} fontFamily={fontFamily} frameColor={color} />
    </group>
  );
}

/** A signpost by the far wall pointing at the contact card. */
function ContactPost({
  fontDisplay,
  fontBody,
  onOpen,
}: {
  fontDisplay: string;
  fontBody: string;
  onOpen: () => void;
}) {
  const map = useMemo(
    () =>
      textTexture("GET IN\nTOUCH", {
        family: fontDisplay,
        size: 92,
        width: 512,
        height: 320,
        color: palette.ink,
      }),
    [fontDisplay],
  );
  const sub = useMemo(
    () => textTexture("click the card", { family: fontBody, size: 40, width: 512, height: 80, color: "#8a8880" }),
    [fontBody],
  );

  return (
    <group position={[2.1, 0, -19]} rotation={[0, -0.42, 0]}>
      <Plate
        width={1.5}
        height={0.95}
        map={map}
        fontFamily={fontDisplay}
        frameColor={roomAccent.studio}
        onSelect={onOpen}
        position={[0, 1.5, 0]}
      />
      <InkPlane
        width={1.2}
        height={0.19}
        map={sub}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 0.82, 0.03]}
      />
      {/* Easel legs. */}
      <InkLine points={[[-0.5, 0.95, 0], [-0.62, 0, 0.3]]} />
      <InkLine points={[[0.5, 0.95, 0], [0.62, 0, 0.3]]} />
      <InkLine points={[[0, 0.95, 0], [0, 0, -0.36]]} />
      <InkLine points={[[-0.56, 0.48, 0.15], [0.56, 0.48, 0.15]]} opacity={0.6} />
    </group>
  );
}
