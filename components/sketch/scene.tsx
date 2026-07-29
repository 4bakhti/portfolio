"use client";

/**
 * The WebGL scene. Loaded client-only — it touches `window` and ships a large
 * bundle, neither of which belongs in the server render.
 *
 * Kept deliberately thin: one Canvas, fog tuned per room, and a switch over the
 * room graph. All the drawing lives in ./pieces and ./rooms.
 */

import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { InkClock, PAPER, setInkFog } from "./ink";
import { About } from "./rooms/about";
import { Gallery } from "./rooms/gallery";
import { Hall } from "./rooms/hall";
import { Reading } from "./rooms/reading";
import { Studio } from "./rooms/studio";
import type { RoomId } from "./state";
import { palette } from "@/lib/sketch/palette";

/**
 * Fog range and colour per room. Corridors blow out sooner than open rooms, and
 * the rooftop hazes to sky blue rather than paper cream — fogging an outdoor
 * scene toward the indoor colour is what makes a skyline look pasted on.
 */
const FOG: Record<RoomId, { near: number; far: number; color: string }> = {
  hall: { near: 14, far: 44, color: PAPER },
  gallery: { near: 24, far: 68, color: palette.sky },
  about: { near: 14, far: 46, color: PAPER },
  studio: { near: 18, far: 48, color: palette.wall },
  reading: { near: 18, far: 48, color: palette.wall },
};

function Fog({ room }: { room: RoomId }) {
  const { scene, gl } = useThree();
  const { near, far, color } = FOG[room];

  useEffect(() => {
    scene.fog = new THREE.Fog(color, near, far);
    setInkFog(near, far);
    // Ink lines fade to transparent with distance, so whatever is behind them has
    // to be the fog colour or the far end of a room shows a hard seam.
    gl.setClearColor(color);
    return () => {
      scene.fog = null;
    };
  }, [scene, gl, near, far, color]);

  return null;
}

export type SceneProps = {
  room: RoomId;
  onNavigate: (room: RoomId) => void;
  onContact: () => void;
  onSelectProject: (index: number) => void;
  onSelectMilestone: (index: number) => void;
  onSelectThought: (index: number) => void;
  fontDisplay: string;
  fontBody: string;
  reducedMotion: boolean;
};

export default function Scene({
  room,
  onNavigate,
  onContact,
  onSelectProject,
  onSelectMilestone,
  onSelectThought,
  fontDisplay,
  fontBody,
  reducedMotion,
}: SceneProps) {
  return (
    <Canvas
      // Cap the pixel ratio: the look is flat fills and 1px lines, so there is
      // nothing to gain above ~1.75x and plenty of fill rate to lose.
      dpr={[1, 1.75]}
      camera={{ fov: 64, near: 0.1, far: 120, position: [0, 1.62, 18] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(PAPER)}
      style={{ touchAction: "none" }}
    >
      <Fog room={room} />
      <InkClock />

      {/* `key` forces a clean remount per room, so each room's camera rail
          starts from its own entry point instead of inheriting the last one. */}
      {room === "hall" && (
        <Hall
          key="hall"
          onNavigate={onNavigate}
          onContact={onContact}
          fontDisplay={fontDisplay}
          fontBody={fontBody}
          reducedMotion={reducedMotion}
        />
      )}
      {room === "gallery" && (
        <Gallery
          key="gallery"
          onSelect={onSelectProject}
          fontDisplay={fontDisplay}
          fontBody={fontBody}
          reducedMotion={reducedMotion}
        />
      )}
      {room === "about" && (
        <About
          key="about"
          onSelect={onSelectMilestone}
          fontDisplay={fontDisplay}
          fontBody={fontBody}
          reducedMotion={reducedMotion}
        />
      )}
      {room === "studio" && (
        <Studio key="studio" fontDisplay={fontDisplay} fontBody={fontBody} reducedMotion={reducedMotion} />
      )}
      {room === "reading" && (
        <Reading
          key="reading"
          onSelect={onSelectThought}
          fontDisplay={fontDisplay}
          fontBody={fontBody}
          reducedMotion={reducedMotion}
        />
      )}
    </Canvas>
  );
}
