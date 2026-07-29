/**
 * Procedurally generated canvas textures for the sketch world.
 *
 * Everything here is drawn at runtime on a 2D canvas — the whole experience
 * ships without a single image or 3D asset. Textures are cached by key because
 * rooms mount and unmount as you walk between them.
 */

import * as THREE from "three";

import { wash as tint } from "./palette";

const cache = new Map<string, THREE.CanvasTexture>();

function cached(key: string, build: () => HTMLCanvasElement): THREE.CanvasTexture {
  const hit = cache.get(key);
  if (hit) return hit;
  const texture = new THREE.CanvasTexture(build());
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  cache.set(key, texture);
  return texture;
}

function canvas(width: number, height: number) {
  const el = document.createElement("canvas");
  el.width = width;
  el.height = height;
  return { el, ctx: el.getContext("2d")! };
}

/** Deterministic pseudo-random so the world looks identical across reloads. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/*
 * Note: the paper grain itself is not generated here. It needs to sit over the
 * HUD as well as the canvas, so it lives in sketch.css as an SVG turbulence
 * filter in multiply — one overlay covering both layers, and no texture upload.
 */

type TextOptions = {
  /** CSS font family — pass a next/font `style.fontFamily` string. */
  family: string;
  /** Rendered glyph height in px, relative to a 512-wide canvas. */
  size?: number;
  color?: string;
  /** Canvas aspect. Wider values give more horizontal room per line. */
  width?: number;
  height?: number;
  align?: "center" | "left";
  /** Slight per-line rotation, for hand-lettered wobble. */
  wobble?: boolean;
  lineHeight?: number;
  /** Draw glyphs as outlines only — the video's "coloring book" title lettering. */
  stroke?: boolean;
  strokeWidth?: number;
};

/**
 * Text baked onto a transparent canvas so it can sit on a sign, a frame, or a
 * plaque in 3D. Rendering type this way (rather than with an SDF text library)
 * keeps the hand-drawn font consistent between the DOM and the scene, and adds
 * no runtime font fetch inside the canvas.
 */
export function textTexture(text: string, opts: TextOptions): THREE.CanvasTexture {
  const {
    family,
    size = 90,
    color = "#232323",
    width = 512,
    height = 256,
    align = "center",
    wobble = true,
    lineHeight = 1.12,
    stroke = false,
    strokeWidth = 2,
  } = opts;

  const key = `text-${text}-${family}-${size}-${color}-${width}-${height}-${align}-${wobble}-${stroke}`;

  const texture = cached(key, () => {
    const { el, ctx } = canvas(width, height);
    const lines = text.split("\n");
    const rand = seeded(text.length * 7919 + (text.charCodeAt(0) || 1));

    ctx.font = `${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = "round";
    ctx.textAlign = align === "center" ? "center" : "left";
    ctx.textBaseline = "middle";

    const step = size * lineHeight;
    const startY = height / 2 - ((lines.length - 1) * step) / 2;

    lines.forEach((line, i) => {
      const x = align === "center" ? width / 2 : size * 0.25;
      const y = startY + i * step;
      ctx.save();
      if (wobble) {
        // Rotate about the line's own centre so long labels don't drift.
        ctx.translate(x, y);
        ctx.rotate((rand() - 0.5) * 0.035);
        ctx.translate(-x, -y);
      }
      if (stroke) ctx.strokeText(line, x, y);
      else ctx.fillText(line, x, y);
      ctx.restore();
    });

    return el;
  });

  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * A framed sketch standing in for a project thumbnail: horizon, a few blocky
 * shapes, and ruled "caption" lines. Deliberately abstract — it reads as a
 * pencil study of the real thing rather than a fake screenshot.
 */
export function sketchPlateTexture(
  seed: number,
  label: string,
  family: string,
  /** Wash colour for the sky and the buildings — one hue per project. */
  accent = "#8fb8d8",
): THREE.CanvasTexture {
  return cached(`plate-${seed}-${label}-${accent}`, () => {
    const w = 420;
    const h = 560;
    const { el, ctx } = canvas(w, h);
    const rand = seeded(seed * 104729 + 17);

    ctx.fillStyle = "#fdfcf8";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#2b2b2b";
    ctx.lineJoin = "round";

    // Hand-drawn line: a straight run broken into jittered segments.
    const scratch = (x1: number, y1: number, x2: number, y2: number, wobbleAmt = 1.6) => {
      const steps = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 22));
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = x1 + (x2 - x1) * t + (rand() - 0.5) * wobbleAmt;
        const y = y1 + (y2 - y1) * t + (rand() - 0.5) * wobbleAmt;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const pad = 30;
    const panelH = h * 0.44;
    const horizon = pad + panelH * 0.72;

    // Sky wash behind the study, laid down before any ink so the crayon fill
    // sits *under* the lines the way it would on paper.
    const sky = ctx.createLinearGradient(0, pad, 0, horizon);
    sky.addColorStop(0, tint(accent, 0.3));
    sky.addColorStop(1, tint(accent, 0.82));
    ctx.fillStyle = sky;
    ctx.fillRect(pad, pad, w - pad * 2, horizon - pad);

    // Ground.
    ctx.fillStyle = tint(accent, 0.88);
    ctx.fillRect(pad, horizon, w - pad * 2, pad + panelH - horizon);

    // Upper panel border.
    ctx.strokeStyle = "#2b2b2b";
    ctx.lineWidth = 1.7;
    scratch(pad, pad, w - pad, pad);
    scratch(w - pad, pad, w - pad, pad + panelH);
    scratch(w - pad, pad + panelH, pad, pad + panelH);
    scratch(pad, pad + panelH, pad, pad);

    ctx.lineWidth = 1.3;
    scratch(pad + 8, horizon, w - pad - 8, horizon);

    // Blocks sitting on the horizon — different silhouette per project. Each is
    // filled first, then outlined.
    let x = pad + 18;
    while (x < w - pad - 40) {
      const bw = 22 + rand() * 46;
      const bh = 26 + rand() * (panelH * 0.5);

      ctx.fillStyle = tint(accent, 0.42 + rand() * 0.3);
      ctx.fillRect(x, horizon - bh, bw, bh);

      ctx.strokeStyle = "#2b2b2b";
      scratch(x, horizon, x, horizon - bh);
      scratch(x, horizon - bh, x + bw, horizon - bh);
      scratch(x + bw, horizon - bh, x + bw, horizon);

      // Lit windows.
      if (rand() > 0.45) {
        ctx.lineWidth = 0.8;
        for (let wy = horizon - bh + 10; wy < horizon - 8; wy += 14) {
          if (rand() > 0.55) {
            ctx.fillStyle = "#ffe9a8";
            ctx.fillRect(x + 5, wy - 4, bw - 10, 6);
          }
          scratch(x + 5, wy, x + bw - 5, wy, 0.9);
        }
        ctx.lineWidth = 1.3;
      }
      x += bw + 8 + rand() * 16;
    }

    // Caption block: the label, then ruled lines standing in for body copy.
    ctx.fillStyle = "#232323";
    ctx.font = `34px ${family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label.slice(0, 22), w / 2, pad + panelH + 44);

    ctx.lineWidth = 1.1;
    ctx.strokeStyle = "#8d8a80";
    let y = pad + panelH + 84;
    while (y < h - pad - 10) {
      const inset = pad + 12 + rand() * 10;
      const end = w - pad - 12 - rand() * 70;
      scratch(inset, y, end, y, 1.1);
      y += 20;
    }

    return el;
  });
}

/**
 * A card of hand-written text: an optional eyebrow (a year, a category), a
 * heading, and word-wrapped body copy on ruled lines. Used for the timeline
 * plates and the studio pinboard.
 */
export function cardTexture(opts: {
  eyebrow?: string;
  heading: string;
  body?: string;
  bullets?: string[];
  displayFamily: string;
  bodyFamily: string;
  width?: number;
  height?: number;
  accent?: string;
}): THREE.CanvasTexture {
  const {
    eyebrow,
    heading,
    body,
    bullets,
    displayFamily,
    bodyFamily,
    width = 512,
    height = 640,
    accent = "#7ba7d1",
  } = opts;

  const key = `card-${eyebrow}-${heading}-${body?.slice(0, 40)}-${bullets?.join("|").slice(0, 60)}-${width}-${height}-${accent}`;

  return cached(key, () => {
    const { el, ctx } = canvas(width, height);
    const rand = seeded(heading.length * 6151 + 29);

    ctx.fillStyle = "#fdfcf8";
    ctx.fillRect(0, 0, width, height);

    const pad = 34;

    // A tinted band behind the heading, so a wall of cards has colour at a
    // distance where the type itself is far too small to read.
    const bandH = eyebrow ? 152 : 116;
    ctx.fillStyle = tint(accent, 0.72);
    ctx.fillRect(0, 0, width, bandH);

    let y = pad + 18;

    // Eyebrow.
    if (eyebrow) {
      ctx.font = `30px ${bodyFamily}`;
      ctx.fillStyle = "#6b6357";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(eyebrow.toUpperCase(), pad, y);
      y += 40;
    }

    // Heading, wrapped.
    ctx.font = `52px ${displayFamily}`;
    ctx.fillStyle = "#2b2620";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const headingLines = wrap(ctx, heading, width - pad * 2);
    for (const line of headingLines) {
      ctx.fillText(line, pad, y);
      y += 50;
    }

    // Underline, hand-drawn, in the accent itself.
    y += 8;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let x = pad; x <= width - pad; x += 20) {
      const yy = y + (rand() - 0.5) * 2.4;
      if (x === pad) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
    y += 26;

    // Body.
    ctx.font = `30px ${bodyFamily}`;
    ctx.fillStyle = "#3c3a35";
    if (body) {
      for (const line of wrap(ctx, body, width - pad * 2)) {
        if (y > height - pad - 20) break;
        ctx.fillText(line, pad, y);
        y += 36;
      }
      y += 10;
    }

    // Bullets, each with a hand-drawn dash.
    if (bullets) {
      for (const bullet of bullets) {
        if (y > height - pad - 40) break;
        // Accent-coloured dash instead of a grey bullet.
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(pad + 2, y + 16);
        ctx.lineTo(pad + 16, y + 15 + (rand() - 0.5) * 2);
        ctx.stroke();

        const lines = wrap(ctx, bullet, width - pad * 2 - 26);
        for (const line of lines) {
          if (y > height - pad - 20) break;
          ctx.fillStyle = "#3c3a35";
          ctx.fillText(line, pad + 26, y);
          y += 34;
        }
        y += 8;
      }
    }

    return el;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Sky for the rooftop: blue at altitude fading to near-white at the horizon,
 * with a few pencil bird ticks. Vertical gradient only, so it is 4px wide and
 * stretched — there is nothing horizontal in it to resolve.
 */
export function skyTexture(): THREE.CanvasTexture {
  return cached("sky", () => {
    const w = 8;
    const h = 512;
    const { el, ctx } = canvas(w, h);

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#a9d4ee");
    grad.addColorStop(0.45, "#cbe6f6");
    grad.addColorStop(0.82, "#eaf4fa");
    grad.addColorStop(1, "#fdfbf4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    return el;
  });
}

/** Wood plank fill for signs and the corridor floor. */
export function woodTexture(tone: "sign" | "floor" = "sign"): THREE.CanvasTexture {
  const texture = cached(`wood-${tone}`, () => {
    const w = 512;
    const h = tone === "sign" ? 256 : 512;
    const { el, ctx } = canvas(w, h);
    const rand = seeded(tone === "sign" ? 4242 : 8484);

    ctx.fillStyle = tone === "sign" ? "#e8dcc2" : "#fbf9f4";
    ctx.fillRect(0, 0, w, h);

    // Plank seams plus grain lines running along them.
    const planks = tone === "sign" ? 4 : 8;
    const plankH = h / planks;
    ctx.lineCap = "round";

    for (let p = 0; p <= planks; p++) {
      const y = p * plankH;
      ctx.strokeStyle = "rgba(60,56,48,0.5)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const yy = y + (rand() - 0.5) * 1.8;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();

      for (let g = 0; g < 5; g++) {
        const gy = y + plankH * (0.15 + rand() * 0.7);
        ctx.strokeStyle = `rgba(90,84,72,${0.1 + rand() * 0.16})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const x0 = rand() * w * 0.5;
        const x1 = x0 + w * (0.3 + rand() * 0.5);
        for (let x = x0; x <= x1; x += 18) {
          const yy = gy + Math.sin((x / w) * Math.PI * 4 + g) * 1.4;
          if (x === x0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }
    }

    return el;
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/*
 * The cache is intentionally never cleared. Rooms mount and unmount constantly
 * as you walk between them, and these textures are shared across rooms — the
 * whole point of caching is that returning to the hall does not redraw every
 * sign. It lives as long as the page does.
 */
