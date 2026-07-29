"use client";

/**
 * First-person camera on a rail.
 *
 * Free-flight would let visitors get lost inside a portfolio, and full
 * pointer-lock is hostile on a phone. So movement is constrained to one axis per
 * room — forward/back down a corridor, or left/right along the gallery wire —
 * while the head is free to look around within a limited cone. That keeps the
 * "I am walking through this place" feeling of the video without any way to end
 * up stuck facing a blank wall.
 */

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type RailConfig = {
  axis: "x" | "z";
  min: number;
  max: number;
  start: number;
  /** Eye height. */
  height?: number;
  /** Max look deflection in radians: [yaw, pitch]. */
  look?: [number, number];
  /** Units travelled per wheel notch / per second of held key. */
  speed?: number;
  /** Disable head bob for reduced-motion visitors. */
  bob?: boolean;
};

export function RailCamera({
  axis,
  min,
  max,
  start,
  height = 1.62,
  look = [0.34, 0.16],
  speed = 4.2,
  bob = true,
}: RailConfig) {
  const { camera, gl } = useThree();

  // Target values are written by input handlers; the frame loop eases toward
  // them, which is what stops wheel events from feeling steppy.
  const target = useRef(start);
  const current = useRef(start);
  const pointer = useRef({ x: 0, y: 0 });
  const keys = useRef<Record<string, boolean>>({});
  const drag = useRef({ active: false, lastX: 0, lastY: 0, moved: 0 });
  const bobPhase = useRef(0);

  useEffect(() => {
    target.current = start;
    current.current = start;
  }, [start]);

  useEffect(() => {
    const el = gl.domElement;
    const clamp = (v: number) => Math.min(max, Math.max(min, v));

    // "Advancing" means walking away from the camera's back. The camera faces
    // -z, so on a z-rail advancing *decreases* the coordinate, while on an x-rail
    // advancing (panning right) increases it. Every input below is expressed as
    // an advance amount and multiplied by this, which is what keeps left/right
    // and forward/back consistent between rooms.
    const advance = axis === "z" ? -1 : 1;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Honour horizontal trackpad swipes on a horizontal rail.
      const raw = axis === "x" && Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      target.current = clamp(target.current + advance * Math.sign(raw) * 0.9);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (drag.current.active) {
        const dx = e.clientX - drag.current.lastX;
        const dy = e.clientY - drag.current.lastY;
        drag.current.lastX = e.clientX;
        drag.current.lastY = e.clientY;
        drag.current.moved += Math.abs(dx) + Math.abs(dy);

        // Drag along the axis the room actually runs in: dragging vertically to
        // pan a horizontal wall of frames never feels right.
        //
        // Both cases happen to reduce to the same expression. Dragging is "grab
        // the world and pull it", so dragging left (dx < 0) moves you right
        // (+x), and dragging down (dy > 0) walks you forward (-z).
        const push = axis === "x" ? dx : dy;
        target.current = clamp(target.current - push * 0.016);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      // Only claim drags from touch/primary button, and never from the HUD.
      if (e.button !== 0) return;
      drag.current = { active: true, lastX: e.clientX, lastY: e.clientY, moved: 0 };
    };
    const onPointerUp = () => {
      drag.current.active = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [gl, min, max, axis]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // Held keys nudge the target continuously. `drive` is +1 to advance and -1
    // to retreat; the axis sign is applied afterwards, so a room never ends up
    // with left and right swapped.
    const k = keys.current;
    let drive = 0;
    if (axis === "z") {
      if (k["w"] || k["arrowup"]) drive += 1;
      if (k["s"] || k["arrowdown"]) drive -= 1;
    } else {
      if (k["d"] || k["arrowright"]) drive += 1;
      if (k["a"] || k["arrowleft"]) drive -= 1;
    }
    if (drive !== 0) {
      const advance = axis === "z" ? -1 : 1;
      target.current = Math.min(
        max,
        Math.max(min, target.current + advance * drive * speed * dt),
      );
    }

    // Ease position; remember the speed for head bob.
    const prev = current.current;
    current.current += (target.current - current.current) * (1 - Math.pow(0.0015, dt));
    const travel = Math.abs(current.current - prev);

    if (axis === "z") {
      camera.position.set(0, height, current.current);
    } else {
      camera.position.set(current.current, height, 0);
    }

    // Head bob, scaled by how fast we're actually moving.
    if (bob) {
      bobPhase.current += travel * 3.4;
      camera.position.y += Math.sin(bobPhase.current) * 0.014;
      camera.position.x += Math.cos(bobPhase.current * 0.5) * 0.006;
    }

    // Look: ease toward the pointer's deflection, clamped to the cone.
    const yaw = -pointer.current.x * look[0];
    const pitch = -pointer.current.y * look[1];
    camera.rotation.order = "YXZ";
    camera.rotation.y += (yaw - camera.rotation.y) * (1 - Math.pow(0.004, dt));
    camera.rotation.x += (pitch - camera.rotation.x) * (1 - Math.pow(0.004, dt));
    camera.rotation.z = 0;
  });

  return null;
}

/**
 * Progress along the rail, 0..1 — the HUD uses it to draw a "you are here"
 * marker down the corridor.
 */
export function useRailProgress(min: number, max: number) {
  const { camera } = useThree();
  const ref = useRef(0);
  useFrame(() => {
    const v = camera.position.z;
    ref.current = THREE.MathUtils.clamp((v - min) / (max - min), 0, 1);
  });
  return ref;
}
