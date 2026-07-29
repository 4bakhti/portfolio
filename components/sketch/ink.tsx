"use client";

/**
 * The ink layer — what makes procedurally generated geometry read as a pencil
 * drawing rather than as untextured 3D.
 *
 * Two things do the work:
 *   1. Near-white flat fills, so surfaces carry almost no shading.
 *   2. Black outlines on every hard edge, displaced in *screen space* by a
 *      stepped-time noise so the lines wobble ~10 times a second. That stutter
 *      is what hand-inked animation looks like; without it the same scene reads
 *      as clean CAD.
 */

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { palette } from "@/lib/sketch/palette";

export const INK = palette.ink;
export const PAPER = palette.paper;

/**
 * Screen-space vertex wobble. Offsetting in clip space (rather than object
 * space) keeps the line weight and the shake constant regardless of how far the
 * geometry is from the camera — a distant door jitters as much as a near one,
 * exactly like ink on a flat page.
 */
const inkVertex = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform vec2  uRes;
  attribute float aSeed;
  varying float vDepth;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;

    vec4 clip = projectionMatrix * mv;

    // Quantised time: the wobble snaps between poses instead of sliding.
    float t = floor(uTime * 10.0);
    float nx = sin(aSeed * 91.73 + t * 13.31);
    float ny = sin(aSeed * 57.11 + t * 7.77);

    // uAmp is in pixels; convert to clip units for this vertex's depth.
    clip.xy += vec2(nx, ny) * uAmp * 2.0 / uRes * clip.w;
    gl_Position = clip;
  }
`;

/**
 * Lines fade out with distance to match the scene fog. Without this the fills
 * wash to white down a long corridor while the outlines stay dead black, which
 * looks like a rendering bug rather than depth.
 */
const inkFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFogNear;
  uniform float uFogFar;
  varying float vDepth;

  void main() {
    float fog = smoothstep(uFogNear, uFogFar, vDepth);
    float alpha = uOpacity * (1.0 - fog);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

/** Every ink material shares one clock, updated once per frame. */
const inkMaterials = new Set<THREE.ShaderMaterial>();

/** Fog range for the ink layer, kept in step with the scene fog per room. */
const inkFog = { near: 16, far: 46 };

export function setInkFog(near: number, far: number) {
  inkFog.near = near;
  inkFog.far = far;
}

export function InkClock() {
  const { size, viewport } = useThree();
  useFrame(({ clock }) => {
    const w = size.width * viewport.dpr;
    const h = size.height * viewport.dpr;
    inkMaterials.forEach((m) => {
      m.uniforms.uTime.value = clock.elapsedTime;
      m.uniforms.uRes.value.set(w, h);
      m.uniforms.uFogNear.value = inkFog.near;
      m.uniforms.uFogFar.value = inkFog.far;
    });
  });
  return null;
}

function useInkMaterial(amp: number, color: string, opacity: number) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uAmp: { value: amp },
          uRes: { value: new THREE.Vector2(1, 1) },
          uColor: { value: new THREE.Color(color) },
          uOpacity: { value: opacity },
          uFogNear: { value: inkFog.near },
          uFogFar: { value: inkFog.far },
        },
        vertexShader: inkVertex,
        fragmentShader: inkFragment,
        // Always transparent — the fog fade needs alpha even at full opacity.
        transparent: true,
      }),
    [amp, color, opacity],
  );

  // Registration is a side effect, so it belongs in an effect rather than in the
  // useMemo that builds the material: rooms mount and unmount as you walk
  // between them, and a material left in the shared set would keep being ticked
  // by InkClock forever and never release its GPU program.
  useEffect(() => {
    inkMaterials.add(material);
    return () => {
      inkMaterials.delete(material);
      material.dispose();
    };
  }, [material]);

  return material;
}

/** Attach a per-vertex random seed so each line corner wobbles independently. */
export function withSeeds(geometry: THREE.BufferGeometry) {
  const count = geometry.attributes.position.count;
  const seeds = new Float32Array(count);
  // Seed per *segment* (pairs of vertices) so both ends of a straight run move
  // together — otherwise long edges shear apart into zigzags.
  for (let i = 0; i < count; i += 2) {
    const s = Math.random() * 100;
    seeds[i] = s;
    seeds[i + 1] = s + 0.37;
  }
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  return geometry;
}

type SketchedProps = {
  geometry: THREE.BufferGeometry;
  /** Fill colour. Keep these near-white; the drawing comes from the edges. */
  color?: string;
  /** Outline wobble in pixels. 0 disables the shake but keeps the outline. */
  wobble?: number;
  /** Threshold angle for which edges get inked. Lower = more lines. */
  edgeAngle?: number;
  /** Skip the fill entirely — wireframe-only objects like the city skyline. */
  outlineOnly?: boolean;
  map?: THREE.Texture | null;
  opacity?: number;
  inkOpacity?: number;
  side?: THREE.Side;
  children?: React.ReactNode;
} & Omit<React.ComponentProps<"group">, "children">;

/**
 * A drawn object: flat fill + inked edges, sharing one geometry.
 *
 * The fill is pushed back with a polygon offset so the outline always wins the
 * depth test at the silhouette — without it the lines stipple in and out as the
 * camera moves.
 */
export function Sketched({
  geometry,
  color = PAPER,
  wobble = 1.1,
  edgeAngle = 18,
  outlineOnly = false,
  map = null,
  opacity = 1,
  inkOpacity = 1,
  side = THREE.FrontSide,
  children,
  ...groupProps
}: SketchedProps) {
  const edges = useMemo(
    () => withSeeds(new THREE.EdgesGeometry(geometry, edgeAngle)),
    [geometry, edgeAngle],
  );
  const inkMaterial = useInkMaterial(wobble, INK, inkOpacity);

  return (
    <group {...groupProps}>
      {!outlineOnly && (
        <mesh geometry={geometry} renderOrder={0}>
          <meshBasicMaterial
            color={color}
            map={map ?? undefined}
            transparent={opacity < 1}
            opacity={opacity}
            side={side}
            polygonOffset
            polygonOffsetFactor={1}
            polygonOffsetUnits={1}
          />
        </mesh>
      )}
      <lineSegments geometry={edges} material={inkMaterial} renderOrder={1} />
      {children}
    </group>
  );
}

/**
 * A flat picture: an image/texture plane with an inked border. Used for the
 * framed plates on the gallery wire and the plaques inside rooms.
 */
export function InkPlane({
  width,
  height,
  map,
  color = PAPER,
  wobble = 1.1,
  transparent = false,
  outline = true,
  opacity = 1,
  ...groupProps
}: {
  width: number;
  height: number;
  map?: THREE.Texture | null;
  color?: string;
  wobble?: number;
  transparent?: boolean;
  outline?: boolean;
  opacity?: number;
} & Omit<React.ComponentProps<"group">, "children">) {
  const geometry = useMemo(() => new THREE.PlaneGeometry(width, height), [width, height]);
  const border = useMemo(() => {
    const w = width / 2;
    const h = height / 2;
    const pts = [
      [-w, -h],
      [w, -h],
      [w, h],
      [-w, h],
    ];
    const positions: number[] = [];
    for (let i = 0; i < 4; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % 4];
      positions.push(a[0], a[1], 0, b[0], b[1], 0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return withSeeds(g);
  }, [width, height]);

  const inkMaterial = useInkMaterial(wobble, INK, 1);

  return (
    <group {...groupProps}>
      <mesh geometry={geometry}>
        <meshBasicMaterial
          color={color}
          map={map ?? undefined}
          transparent={transparent || opacity < 1}
          opacity={opacity}
          side={THREE.DoubleSide}
          polygonOffset
          polygonOffsetFactor={1}
          polygonOffsetUnits={1}
        />
      </mesh>
      {outline && <lineSegments geometry={border} material={inkMaterial} renderOrder={1} />}
    </group>
  );
}

/** A free-standing inked polyline — horizon lines, wires, guide arrows. */
export function InkLine({
  points,
  wobble = 1.4,
  opacity = 1,
  ...groupProps
}: {
  points: [number, number, number][];
  wobble?: number;
  opacity?: number;
} & Omit<React.ComponentProps<"group">, "children">) {
  const geometry = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < points.length - 1; i++) {
      positions.push(...points[i], ...points[i + 1]);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return withSeeds(g);
  }, [points]);

  const material = useInkMaterial(wobble, INK, opacity);
  return (
    <group {...groupProps}>
      <lineSegments geometry={geometry} material={material} />
    </group>
  );
}

/**
 * Inked lines from a geometry that was built ahead of time — used by set pieces
 * that merge hundreds of segments (skylines, railings) into one buffer.
 */
export function InkGeometry({
  geometry,
  wobble = 1,
  opacity = 1,
}: {
  geometry: THREE.BufferGeometry;
  wobble?: number;
  opacity?: number;
}) {
  const material = useInkMaterial(wobble, INK, opacity);
  return <lineSegments geometry={geometry} material={material} renderOrder={1} />;
}
