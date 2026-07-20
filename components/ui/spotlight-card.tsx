"use client";

import React, { useEffect, useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Adapted from 21st.dev "spotlight-card".
 * Changes from the original:
 * - spotlight positioned with element-local coords (--lx/--ly) instead of
 *   background-attachment: fixed, which forced full-page repaints on scroll
 * - one shared, rAF-batched pointermove listener for all glow elements
 * - internal CSS vars renamed to --glow-* so they don't shadow the theme's
 *   --border/--radius tokens
 * - static [data-glow] CSS lives in globals.css instead of a per-card <style>
 * - hue spreads tightened so each color stays in its own family
 *   (the stock blue base 220 + spread 200 drifted into pink)
 * - added: yellow color, `dim` variant (softer glow), and GlowRing — a
 *   layout-neutral wrapper that puts the glow border around buttons/links
 * - no touch-action:none (it blocked scrolling on mobile)
 */

export type GlowColor = "blue" | "purple" | "green" | "red" | "orange" | "yellow";

const glowColorMap: Record<GlowColor, { base: number; spread: number }> = {
  blue: { base: 210, spread: 50 },
  purple: { base: 280, spread: 50 },
  green: { base: 150, spread: 40 },
  red: { base: 0, spread: 30 },
  orange: { base: 30, spread: 30 },
  yellow: { base: 48, spread: 22 },
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

// Shared pointer tracking: one document listener, one rAF per frame.
// All rects are read first, then all styles written, to avoid layout thrash.
const glowRegistry = new Set<HTMLElement>();
let rafId = 0;
let pointerX = -9999;
let pointerY = -9999;

function flush() {
  rafId = 0;
  const updates: Array<[HTMLElement, number, number]> = [];
  for (const el of glowRegistry) {
    const rect = el.getBoundingClientRect();
    updates.push([el, pointerX - rect.left, pointerY - rect.top]);
  }
  for (const [el, lx, ly] of updates) {
    el.style.setProperty("--lx", lx.toFixed(1));
    el.style.setProperty("--ly", ly.toFixed(1));
  }
}

function onPointerMove(e: PointerEvent) {
  pointerX = e.clientX;
  pointerY = e.clientY;
  // Window-relative x drives the hue drift, shared by all glow elements
  document.documentElement.style.setProperty(
    "--xp",
    (pointerX / window.innerWidth).toFixed(3)
  );
  if (!rafId) rafId = requestAnimationFrame(flush);
}

function useGlowTracking(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (glowRegistry.size === 0) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    glowRegistry.add(el);
    return () => {
      glowRegistry.delete(el);
      if (glowRegistry.size === 0) {
        document.removeEventListener("pointermove", onPointerMove);
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };
  }, [ref]);
}

/** Color + intensity vars shared by GlowCard and GlowRing. */
function glowVars(glowColor: GlowColor, dim: boolean): React.CSSProperties {
  const { base, spread } = glowColorMap[glowColor];
  return {
    "--glow-base": base,
    "--glow-spread": spread,
    "--glow-saturation": dim ? "65" : "75",
    "--glow-lightness": dim ? "55" : "60",
    "--glow-brightness": dim ? "1.15" : "1.6",
    "--glow-bg-spot-opacity": dim ? "0.05" : "0.08",
    "--glow-border-spot-opacity": dim ? "0.45" : "0.75",
    "--glow-border-light-opacity": dim ? "0.2" : "0.45",
    "--glow-hue": "calc(var(--glow-base) + (var(--xp, 0) * var(--glow-spread, 0)))",
  } as React.CSSProperties;
}

const spotlightGradient = `radial-gradient(
  var(--glow-spotlight-size) var(--glow-spotlight-size) at
  calc(var(--lx, -9999) * 1px)
  calc(var(--ly, -9999) * 1px),
  hsl(var(--glow-hue, 150) calc(var(--glow-saturation, 100) * 1%) calc(var(--glow-lightness, 70) * 1%) / var(--glow-bg-spot-opacity, 0.1)), transparent
)`;

interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: GlowColor;
  /** softer, less bright glow */
  dim?: boolean;
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
}

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "green",
  dim = false,
  size = "md",
  width,
  height,
  customSize = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  useGlowTracking(cardRef);

  const styles: React.CSSProperties = {
    ...glowVars(glowColor, dim),
    ...({
      // matches rounded-xl at --radius: 1rem (1.4rem ≈ 22px)
      "--glow-radius": "22",
      "--glow-border": "2",
      // liquid glass: translucent white surface over the blurred backdrop
      "--glow-backdrop": "oklch(1 0 0 / 6%)",
      "--glow-backup-border": "oklch(1 0 0 / 14%)",
      "--glow-size": "220",
      "--glow-outer": "1",
      "--glow-border-size": "calc(var(--glow-border, 2) * 1px)",
      "--glow-spotlight-size": "calc(var(--glow-size, 150) * 1px)",
    } as React.CSSProperties),
    backgroundImage: spotlightGradient,
    backgroundColor: "var(--glow-backdrop, transparent)",
    backgroundRepeat: "no-repeat",
    backdropFilter: "blur(20px) saturate(150%)",
    WebkitBackdropFilter: "blur(20px) saturate(150%)",
    boxShadow: "inset 0 1px 0 oklch(1 0 0 / 15%), 0 12px 32px oklch(0 0 0 / 25%)",
    border: "var(--glow-border-size) solid var(--glow-backup-border)",
    position: "relative",
    ...(width !== undefined && { width: typeof width === "number" ? `${width}px` : width }),
    ...(height !== undefined && { height: typeof height === "number" ? `${height}px` : height }),
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={styles}
      className={cn(
        !customSize && sizeMap[size],
        !customSize && "aspect-[3/4]",
        "rounded-xl relative",
        className
      )}
    >
      <div data-glow data-glow-halo></div>
      {children}
    </div>
  );
};

interface GlowRingProps {
  children: ReactNode;
  className?: string;
  glowColor?: GlowColor;
  dim?: boolean;
  /** border radius of the ring in px — match the wrapped element (9999 for pills) */
  radius?: number;
}

/**
 * Layout-neutral glow for buttons and links: wraps its child in an
 * inline-flex span and draws the spotlight ring around it. The child keeps
 * its own background, border and focus styles.
 */
const GlowRing: React.FC<GlowRingProps> = ({
  children,
  className = "",
  glowColor = "green",
  dim = false,
  radius = 16,
}) => {
  const ringRef = useRef<HTMLSpanElement>(null);
  useGlowTracking(ringRef);

  const styles: React.CSSProperties = {
    ...glowVars(glowColor, dim),
    ...({
      "--glow-radius": String(radius),
      "--glow-border": "1.5",
      "--glow-size": "140",
      "--glow-outer": "0.5",
      "--glow-border-size": "calc(var(--glow-border, 2) * 1px)",
      "--glow-spotlight-size": "calc(var(--glow-size, 150) * 1px)",
    } as React.CSSProperties),
    backgroundImage: spotlightGradient,
    backgroundRepeat: "no-repeat",
    borderRadius: `${radius}px`,
    position: "relative",
  };

  return (
    <span ref={ringRef} data-glow style={styles} className={cn("inline-flex", className)}>
      <span data-glow data-glow-halo></span>
      {children}
    </span>
  );
};

export { GlowCard, GlowRing };
