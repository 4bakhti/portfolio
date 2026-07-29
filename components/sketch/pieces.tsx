"use client";

/**
 * Reusable props for the sketch world — the set pieces the rooms are built from.
 *
 * Everything is generated from primitives. Where a shape needs many repeated
 * parts (a skyline, a run of floor planks) the parts are merged into a single
 * geometry by hand rather than mounted as separate components, so a busy
 * backdrop still costs one draw call for its fills and one for its lines.
 */

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { INK, InkGeometry, InkLine, InkPlane, Sketched } from "./ink";
import { palette, wash } from "@/lib/sketch/palette";
import { seeded, textTexture, woodTexture } from "@/lib/sketch/textures";

/* ------------------------------------------------------------------ helpers */

type Rect = { x: number; y: number; w: number; h: number };

/** Two triangles per rect, merged into one fill geometry. */
function quadsGeometry(rects: Rect[], z = 0) {
  const positions: number[] = [];
  for (const { x, y, w, h } of rects) {
    const x2 = x + w;
    const y2 = y + h;
    positions.push(x, y, z, x2, y, z, x2, y2, z);
    positions.push(x, y, z, x2, y2, z, x, y2, z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return g;
}

/** Rect outlines merged into one line geometry, with per-segment wobble seeds. */
function rectLinesGeometry(rects: Rect[], z = 0, extra: number[][] = []) {
  const positions: number[] = [];
  const push = (x1: number, y1: number, x2: number, y2: number) =>
    positions.push(x1, y1, z, x2, y2, z);

  for (const { x, y, w, h } of rects) {
    const x2 = x + w;
    const y2 = y + h;
    push(x, y, x2, y);
    push(x2, y, x2, y2);
    push(x2, y2, x, y2);
    push(x, y2, x, y);
  }
  for (const [x1, y1, x2, y2] of extra) push(x1, y1, x2, y2);

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

  const count = g.attributes.position.count;
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i += 2) {
    const s = Math.random() * 100;
    seeds[i] = s;
    seeds[i + 1] = s + 0.37;
  }
  g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  return g;
}

/* -------------------------------------------------------------------- floor */

/**
 * Plank floor. The wood texture supplies the grain; the ink lines running the
 * length of the corridor supply the perspective, which is most of why the
 * corridor reads as depth rather than as a flat grey plane.
 */
export function PlankFloor({
  width = 7,
  length = 44,
  y = 0,
  z = 0,
  color = palette.floor,
}: {
  width?: number;
  length?: number;
  y?: number;
  z?: number;
  color?: string;
}) {
  const geometry = useMemo(() => new THREE.PlaneGeometry(width, length), [width, length]);
  const wood = useMemo(() => {
    const t = woodTexture("floor").clone();
    t.needsUpdate = true;
    t.repeat.set(width / 3, length / 3);
    return t;
  }, [width, length]);

  const seams = useMemo(() => {
    const lines: [number, number, number][][] = [];
    const step = 0.62;
    for (let x = -width / 2; x <= width / 2 + 0.001; x += step) {
      lines.push([
        [x, 0.002, -length / 2],
        [x, 0.002, length / 2],
      ]);
    }
    // Cross joints, staggered so the planks look laid rather than printed.
    const rand = seeded(991);
    for (let zz = -length / 2; zz < length / 2; zz += 2.4) {
      const startIdx = Math.floor(rand() * (width / step));
      const x0 = -width / 2 + startIdx * step;
      lines.push([
        [x0, 0.002, zz],
        [Math.min(x0 + step * (1 + Math.floor(rand() * 3)), width / 2), 0.002, zz],
      ]);
    }
    return lines;
  }, [width, length]);

  return (
    <group position={[0, y, z]}>
      <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]}>
        {/* The texture supplies grain in near-white; the material colour tints
            it, so one generated texture serves every floor tone. */}
        <meshBasicMaterial
          map={wood}
          color={color}
          polygonOffset
          polygonOffsetFactor={2}
          polygonOffsetUnits={2}
        />
      </mesh>
      {seams.map((pts, i) => (
        <InkLine key={i} points={pts} wobble={0.9} opacity={i % 3 === 0 ? 0.85 : 0.45} />
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------- shell */

/** Corridor / room shell: two side walls, a ceiling and an end wall. */
export function RoomShell({
  width = 7,
  height = 4.4,
  length = 44,
  endWall = true,
  /** Accent tint mixed into the side walls, so each room feels its own colour. */
  accent,
}: {
  width?: number;
  height?: number;
  length?: number;
  endWall?: boolean;
  accent?: string;
}) {
  const side = useMemo(() => new THREE.PlaneGeometry(length, height), [length, height]);
  const cap = useMemo(() => new THREE.PlaneGeometry(width, height), [width, height]);
  const ceiling = useMemo(() => new THREE.PlaneGeometry(width, length), [width, length]);

  // Side walls carry the tint; the ceiling stays neutral and lighter so the
  // corner between them reads without needing a shadow.
  const sideColor = accent ? wash(accent, 0.88) : palette.wallSide;

  const surface = (color: string) => (
    <meshBasicMaterial
      color={color}
      side={THREE.DoubleSide}
      polygonOffset
      polygonOffsetFactor={2}
      polygonOffsetUnits={2}
    />
  );

  return (
    <group>
      {/* Left / right */}
      <mesh geometry={side} position={[-width / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        {surface(sideColor)}
      </mesh>
      <mesh geometry={side} position={[width / 2, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {surface(sideColor)}
      </mesh>
      {/* Ceiling */}
      <mesh geometry={ceiling} position={[0, height, 0]} rotation={[Math.PI / 2, 0, 0]}>
        {surface(palette.ceiling)}
      </mesh>
      {endWall && (
        <mesh geometry={cap} position={[0, height / 2, -length / 2]}>
          {surface(palette.wall)}
        </mesh>
      )}

      {/* Where walls meet floor and ceiling — the strongest lines in the room. */}
      <InkLine
        points={[
          [-width / 2, 0.01, -length / 2],
          [-width / 2, 0.01, length / 2],
        ]}
      />
      <InkLine
        points={[
          [width / 2, 0.01, -length / 2],
          [width / 2, 0.01, length / 2],
        ]}
      />
      <InkLine
        points={[
          [-width / 2, height, -length / 2],
          [-width / 2, height, length / 2],
        ]}
        opacity={0.6}
      />
      <InkLine
        points={[
          [width / 2, height, -length / 2],
          [width / 2, height, length / 2],
        ]}
        opacity={0.6}
      />
      {endWall && (
        <>
          <InkLine
            points={[
              [-width / 2, 0.01, -length / 2],
              [width / 2, 0.01, -length / 2],
            ]}
          />
          <InkLine
            points={[
              [-width / 2, height, -length / 2],
              [width / 2, height, -length / 2],
            ]}
            opacity={0.6}
          />
        </>
      )}
    </group>
  );
}

/** Recessed strip light — the video's corridors are lit by these. */
export function CeilingLight({ position }: { position: [number, number, number] }) {
  const geometry = useMemo(() => new THREE.BoxGeometry(1.9, 0.09, 0.42), []);
  return (
    <group position={position}>
      <Sketched geometry={geometry} color={palette.glow} wobble={0.7} />
      {/* Warm spill on the ceiling directly above. */}
      <InkPlane
        width={2.6}
        height={1.1}
        color={palette.glow}
        outline={false}
        opacity={0.55}
        position={[0, 0.07, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </group>
  );
}

/* --------------------------------------------------------------------- sign */

/** Hanging wooden sign — the room labels from the video. */
export function WoodSign({
  label,
  fontFamily,
  width = 1.9,
  height = 0.78,
  ...groupProps
}: {
  label: string;
  fontFamily: string;
  width?: number;
  height?: number;
} & Omit<React.ComponentProps<"group">, "children">) {
  const board = useMemo(() => new THREE.BoxGeometry(width, height, 0.07), [width, height]);
  const wood = useMemo(() => {
    const t = woodTexture("sign").clone();
    t.needsUpdate = true;
    return t;
  }, []);
  const text = useMemo(
    () =>
      textTexture(label, {
        family: fontFamily,
        size: label.includes("\n") ? 82 : 104,
        width: 512,
        height: 210,
        color: "#2a2723",
      }),
    [label, fontFamily],
  );

  return (
    <group {...groupProps}>
      <Sketched geometry={board} map={wood} color={palette.wood} wobble={1} />
      <InkPlane
        width={width * 0.92}
        height={height * 0.86}
        map={text}
        transparent
        outline={false}
        color="#ffffff"
        position={[0, 0, 0.041]}
      />
      {/* Screw heads in the corners. */}
      {[
        [-width / 2 + 0.1, height / 2 - 0.1],
        [width / 2 - 0.1, height / 2 - 0.1],
        [-width / 2 + 0.1, -height / 2 + 0.1],
        [width / 2 - 0.1, -height / 2 + 0.1],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.042]}>
          <circleGeometry args={[0.022, 8]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      ))}
    </group>
  );
}

/** The hand-drawn arrows that point at every door in the video. */
export function GuideArrow({
  flip = false,
  ...groupProps
}: { flip?: boolean } & Omit<React.ComponentProps<"group">, "children">) {
  const s = flip ? -1 : 1;
  return (
    <group {...groupProps}>
      <InkLine
        points={[
          [0, 0, 0],
          [0.28 * s, 0.1, 0],
          [0.58 * s, 0.12, 0],
          [0.82 * s, 0.02, 0],
        ]}
        wobble={1.6}
      />
      <InkLine
        points={[
          [0.82 * s, 0.02, 0],
          [0.62 * s, 0.13, 0],
        ]}
        wobble={1.6}
      />
      <InkLine
        points={[
          [0.82 * s, 0.02, 0],
          [0.64 * s, -0.09, 0],
        ]}
        wobble={1.6}
      />
    </group>
  );
}

/* --------------------------------------------------------------------- door */

/**
 * A door in a wall. Hovering swings it ajar and floods the opening with white —
 * the "next room is brighter than this one" cue the video leans on hard.
 */
export function Door({
  label,
  fontFamily,
  onEnter,
  hint,
  /** The room's accent. Each door is a different colour — it's how you navigate. */
  panelColor = palette.hall,
  ...groupProps
}: {
  label: string;
  fontFamily: string;
  onEnter: () => void;
  hint?: string;
  panelColor?: string;
} & Omit<React.ComponentProps<"group">, "children">) {
  const [hovered, setHovered] = useState(false);
  const panel = useRef<THREE.Group>(null);
  const glow = useRef<THREE.Mesh>(null);

  const W = 1.16;
  const H = 2.42;

  const frameSide = useMemo(() => new THREE.BoxGeometry(0.11, H + 0.16, 0.14), []);
  const frameTop = useMemo(() => new THREE.BoxGeometry(W + 0.33, 0.13, 0.14), []);
  const doorPanel = useMemo(() => new THREE.BoxGeometry(W, H, 0.06), []);

  useFrame((_, delta) => {
    const k = 1 - Math.pow(0.001, delta);
    if (panel.current) {
      const target = hovered ? -Math.PI * 0.42 : 0;
      panel.current.rotation.y += (target - panel.current.rotation.y) * k;
    }
    if (glow.current) {
      const m = glow.current.material as THREE.MeshBasicMaterial;
      const target = hovered ? 1 : 0.05;
      m.opacity += (target - m.opacity) * k;
    }
  });

  return (
    <group {...groupProps}>
      {/* Sign above the frame */}
      <WoodSign
        label={label}
        fontFamily={fontFamily}
        position={[0, H + 0.62, 0.02]}
        width={label.length > 9 ? 1.95 : 1.55}
        height={label.includes("\n") ? 0.92 : 0.72}
      />

      {/* Arrows either side, pointing in */}
      <GuideArrow position={[-1.5, H * 0.55, 0.02]} />
      <GuideArrow position={[1.5, H * 0.55, 0.02]} flip />

      {/* Frame — painted trim, a shade deeper than the door itself. */}
      <Sketched geometry={frameSide} position={[-W / 2 - 0.055, H / 2, 0]} color={palette.trim} />
      <Sketched geometry={frameSide} position={[W / 2 + 0.055, H / 2, 0]} color={palette.trim} />
      <Sketched geometry={frameTop} position={[0, H + 0.075, 0]} color={palette.trim} />

      {/* The bright opening behind the door */}
      <mesh ref={glow} position={[0, H / 2, -0.07]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.05} />
      </mesh>

      {/* Hinged panel */}
      <group ref={panel} position={[-W / 2, 0, 0]}>
        <group position={[W / 2, H / 2, 0]}>
          <Sketched geometry={doorPanel} color={panelColor} />
          {/* Inset panelling, in a lighter wash of the same colour, plus a brass
              handle — the one warm metal note in the scene. */}
          <InkPlane
            width={W * 0.72}
            height={H * 0.36}
            color={wash(panelColor, 0.42)}
            position={[0, H * 0.22, 0.032]}
          />
          <InkPlane
            width={W * 0.72}
            height={H * 0.36}
            color={wash(panelColor, 0.42)}
            position={[0, -H * 0.22, 0.032]}
          />
          <mesh position={[W * 0.36, 0, 0.05]}>
            <circleGeometry args={[0.055, 12]} />
            <meshBasicMaterial color="#c9a227" />
          </mesh>
          <CircleInk radius={0.055} position={[W * 0.36, 0, 0.052]} />
        </group>
      </group>

      {/* Click target: one generous invisible plane, so hover doesn't flicker
          between the frame, the panel and the sign. */}
      <mesh
        position={[0, H / 2 + 0.3, 0.24]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "";
          onEnter();
        }}
      >
        <planeGeometry args={[W + 1.4, H + 1.6]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {hint && hovered && <DoorHint text={hint} fontFamily={fontFamily} position={[0, H * 0.5, 0.3]} />}
    </group>
  );
}

function DoorHint({
  text,
  fontFamily,
  ...groupProps
}: { text: string; fontFamily: string } & Omit<React.ComponentProps<"group">, "children">) {
  const map = useMemo(
    () => textTexture(text, { family: fontFamily, size: 58, width: 512, height: 128, color: "#232323" }),
    [text, fontFamily],
  );
  return (
    <group {...groupProps}>
      <InkPlane width={1.5} height={0.375} map={map} transparent outline={false} color="#ffffff" />
    </group>
  );
}

/* ------------------------------------------------------------------ skyline */

/**
 * The sketched cityscape behind the gallery. Built as one merged fill and one
 * merged outline so a 60-building skyline stays cheap.
 */
export function Skyline({
  width = 90,
  seed = 7,
  z = -26,
  baseY = -1.2,
  scale = 1,
  /** Paler for the far layer: aerial perspective does the depth work here. */
  color = palette.cityNear,
}: {
  width?: number;
  seed?: number;
  z?: number;
  baseY?: number;
  scale?: number;
  color?: string;
}) {
  const { fills, lines } = useMemo(() => {
    const rand = seeded(seed * 7919);
    const rects: Rect[] = [];
    const details: number[][] = [];

    let x = -width / 2;
    while (x < width / 2) {
      const w = (2.2 + rand() * 5) * scale;
      const h = (3 + rand() * 11) * scale;
      rects.push({ x, y: baseY, w, h });

      // Window rows.
      for (let wy = baseY + 1; wy < baseY + h - 0.8; wy += 1.15 * scale) {
        details.push([x + 0.35, wy, x + w - 0.35, wy]);
      }
      // Occasional roof furniture: a mast or a water tank.
      if (rand() > 0.7) {
        const mx = x + w * (0.25 + rand() * 0.5);
        details.push([mx, baseY + h, mx, baseY + h + (0.8 + rand() * 1.6) * scale]);
      }
      x += w + rand() * 1.4 * scale;
    }

    return {
      fills: quadsGeometry(rects, 0),
      lines: rectLinesGeometry(rects, 0.01, details),
    };
  }, [width, seed, baseY, scale]);

  return (
    <MergedSketch
      fills={fills}
      lines={lines}
      position={[0, 0, z]}
      lineOpacity={0.75}
      fillColor={color}
    />
  );
}

/** Renders a pre-merged fill + line pair. */
export function MergedSketch({
  fills,
  lines,
  lineOpacity = 1,
  fillColor = palette.mount,
  wobble = 0.9,
  ...groupProps
}: {
  fills: THREE.BufferGeometry | null;
  lines: THREE.BufferGeometry;
  lineOpacity?: number;
  fillColor?: string;
  wobble?: number;
} & Omit<React.ComponentProps<"group">, "children">) {
  return (
    <group {...groupProps}>
      {fills && (
        <mesh geometry={fills}>
          <meshBasicMaterial
            color={fillColor}
            side={THREE.DoubleSide}
            polygonOffset
            polygonOffsetFactor={2}
            polygonOffsetUnits={2}
          />
        </mesh>
      )}
      <InkGeometry geometry={lines} wobble={wobble} opacity={lineOpacity} />
    </group>
  );
}

/* ------------------------------------------------------------------- clouds */

/** Scalloped outline cloud, drifting slowly. */
export function Cloud({
  scale = 1,
  speed = 0.02,
  ...groupProps
}: { scale?: number; speed?: number } & Omit<React.ComponentProps<"group">, "children">) {
  const ref = useRef<THREE.Group>(null);
  const startX = useRef<number | null>(null);

  const puffs = useMemo(() => {
    const rand = seeded(Math.floor(scale * 1000) + 13);
    return [
      { x: -1.1, y: 0, r: 0.5 + rand() * 0.12 },
      { x: -0.35, y: 0.22, r: 0.66 + rand() * 0.14 },
      { x: 0.45, y: 0.12, r: 0.56 + rand() * 0.12 },
      { x: 1.15, y: -0.04, r: 0.44 + rand() * 0.1 },
    ];
  }, [scale]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    if (startX.current === null) startX.current = ref.current.position.x;
    ref.current.position.x += delta * speed;
    // Wrap around so the sky never empties out.
    if (ref.current.position.x > startX.current + 40) ref.current.position.x = startX.current - 40;
    void state;
  });

  return (
    <group ref={ref} scale={scale} {...groupProps}>
      {puffs.map((p, i) => (
        <group key={i} position={[p.x, p.y, 0]}>
          <mesh>
            <circleGeometry args={[p.r, 24]} />
            <meshBasicMaterial
              color={palette.cloud}
              polygonOffset
              polygonOffsetFactor={2}
              polygonOffsetUnits={2}
            />
          </mesh>
          <CircleInk radius={p.r} />
        </group>
      ))}
      {/* Flat underside joining the puffs. */}
      <InkLine
        points={[
          [-1.1, -puffs[0].r, 0],
          [1.15, -puffs[3].r, 0],
        ]}
        wobble={1.2}
        opacity={0.5}
      />
    </group>
  );
}

/** Inked circle outline, as a fan of short segments so the wobble reads. */
export function CircleInk({
  radius,
  segments = 22,
  opacity = 0.7,
  ...groupProps
}: {
  radius: number;
  segments?: number;
  opacity?: number;
} & Omit<React.ComponentProps<"group">, "children">) {
  const points = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
    }
    return pts;
  }, [radius, segments]);
  return <InkLine points={points} wobble={1} opacity={opacity} {...groupProps} />;
}

/* ------------------------------------------------------------------ railing */

/** Rooftop balustrade from the gallery scene. */
export function Railing({
  width = 40,
  z = -3,
  height = 1.25,
}: {
  width?: number;
  z?: number;
  height?: number;
}) {
  const { fills, lines } = useMemo(() => {
    const rects: Rect[] = [];
    const details: number[][] = [];
    // Balusters.
    for (let x = -width / 2; x <= width / 2; x += 0.62) {
      rects.push({ x, y: 0, w: 0.2, h: height * 0.78 });
    }
    // Cap rail and base.
    rects.push({ x: -width / 2, y: height * 0.78, w: width, h: 0.16 });
    rects.push({ x: -width / 2, y: -0.14, w: width, h: 0.16 });
    details.push([-width / 2, height * 0.86, width / 2, height * 0.86]);
    return { fills: quadsGeometry(rects, 0), lines: rectLinesGeometry(rects, 0.01, details) };
  }, [width, height]);

  return (
    <MergedSketch
      fills={fills}
      lines={lines}
      position={[0, 0, z]}
      lineOpacity={0.8}
      fillColor={palette.paving}
    />
  );
}

/* -------------------------------------------------------------- wall plaque */

/**
 * A framed plate on a wall or wire: mount board, inked frame, and a caption.
 * This is the gallery's project frame and the About room's milestone card.
 */
export function Plate({
  width,
  height,
  map,
  title,
  fontFamily,
  onSelect,
  hoverLift = 0.06,
  /** Frame colour — usually the room's accent, so frames belong to their room. */
  frameColor = palette.frame,
  ...groupProps
}: {
  width: number;
  height: number;
  map?: THREE.Texture | null;
  title?: string;
  fontFamily: string;
  onSelect?: () => void;
  hoverLift?: number;
  frameColor?: string;
} & Omit<React.ComponentProps<"group">, "children">) {
  const [hovered, setHovered] = useState(false);
  const inner = useRef<THREE.Group>(null);

  const frame = useMemo(() => new THREE.BoxGeometry(width + 0.16, height + 0.16, 0.07), [width, height]);
  const caption = useMemo(
    () =>
      title
        ? textTexture(title.toUpperCase(), {
            family: fontFamily,
            size: 54,
            width: 512,
            height: 96,
            color: "#2c2c2c",
            wobble: false,
          })
        : null,
    [title, fontFamily],
  );

  useFrame((_, delta) => {
    if (!inner.current) return;
    const k = 1 - Math.pow(0.002, delta);
    const targetZ = hovered && onSelect ? hoverLift : 0;
    const targetS = hovered && onSelect ? 1.04 : 1;
    inner.current.position.z += (targetZ - inner.current.position.z) * k;
    inner.current.scale.x += (targetS - inner.current.scale.x) * k;
    inner.current.scale.y = inner.current.scale.x;
  });

  return (
    <group {...groupProps}>
      <group ref={inner}>
        <Sketched geometry={frame} color={frameColor} wobble={1} />
        <InkPlane
          width={width}
          height={height}
          map={map ?? null}
          color={palette.mount}
          outline={false}
          position={[0, 0, 0.038]}
        />
        {caption && (
          <InkPlane
            width={width * 0.94}
            height={width * 0.94 * (96 / 512)}
            map={caption}
            transparent
            outline={false}
            color="#ffffff"
            position={[0, -height / 2 - 0.17, 0.02]}
          />
        )}
        {onSelect && (
          <mesh
            position={[0, 0, 0.12]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHovered(false);
              document.body.style.cursor = "";
            }}
            onClick={(e) => {
              e.stopPropagation();
              document.body.style.cursor = "";
              onSelect();
            }}
          >
            <planeGeometry args={[width + 0.3, height + 0.5]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        )}
      </group>
    </group>
  );
}
