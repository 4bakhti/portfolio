"use client";

/**
 * The loading screen: a zig-zag line drawing itself down the page with a
 * percentage riding along it, straight from the video.
 *
 * It reports *real* progress. The scene chunk is large and the first frame does
 * a lot of canvas-texture work, so a fake timer would either finish early and
 * stall on a white screen, or lag behind a scene that was already ready.
 */

import { useEffect, useMemo, useRef, useState } from "react";

const SEGMENTS = 9;

export function SketchLoader({ progress, done }: { progress: number; done: boolean }) {
  const [visible, setVisible] = useState(true);
  const shown = Math.round(Math.min(100, Math.max(0, progress)));

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setVisible(false), 620);
    return () => clearTimeout(t);
  }, [done]);

  // A zig-zag down the middle of the viewport.
  const path = useMemo(() => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      pts.push([50 + (i % 2 === 0 ? -1 : 1) * 13, 6 + t * 88]);
    }
    return pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  }, []);

  const pathRef = useRef<SVGPathElement>(null);
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) setLength(pathRef.current.getTotalLength());
  }, []);

  // Position of the marker dot along the zig-zag.
  const marker = useMemo(() => {
    if (!pathRef.current || !length) return null;
    const p = pathRef.current.getPointAtLength((shown / 100) * length);
    return { x: p.x, y: p.y };
  }, [shown, length]);

  if (!visible) return null;

  return (
    <div
      className="sketch-loader"
      data-done={done ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-label={`Loading the drawing, ${shown} percent`}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {/* Faint full path, then the drawn portion on top. */}
        <path d={path} className="sketch-loader__ghost" />
        <path
          ref={pathRef}
          d={path}
          className="sketch-loader__ink"
          style={
            length
              ? {
                  strokeDasharray: length,
                  strokeDashoffset: length - (shown / 100) * length,
                }
              : undefined
          }
        />
        {marker && <circle cx={marker.x} cy={marker.y} r="2.6" className="sketch-loader__dot" />}
      </svg>

      <div className="sketch-loader__readout" style={marker ? { top: `${marker.y}%` } : undefined}>
        <span>{shown}%</span>
      </div>

      <p className="sketch-loader__caption">sharpening pencils…</p>
    </div>
  );
}
