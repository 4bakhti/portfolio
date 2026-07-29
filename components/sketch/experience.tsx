"use client";

/**
 * The sketch experience shell.
 *
 * Owns everything that is *not* WebGL: the room state, the loading screen, the
 * HUD, the reading placards, and the fallbacks. The scene itself is imported
 * client-only, so a visitor whose browser or GPU can't run it still gets a page
 * that works.
 */

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";

import "./sketch.css";
import { SketchLoader } from "./loader";
import {
  ContactPlacard,
  MilestonePlacard,
  ProjectPlacard,
  ThoughtPlacard,
} from "./panels";
import { ROOM_CONTROLS, ROOM_LABELS, type RoomId } from "./state";
import { journey, projects, site, thoughts } from "@/lib/data";
import { handBody, handDisplay } from "@/lib/sketch/fonts";
import { roomAccent } from "@/lib/sketch/palette";

/**
 * `ssr: false` requires this to be reached from a Client Component — the docs
 * are explicit that it errors inside a Server Component. That's the main reason
 * this shell exists rather than importing the scene from the page directly.
 */
const Scene = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => null,
});

type Selection =
  | { kind: "project"; index: number }
  | { kind: "milestone"; index: number }
  | { kind: "thought"; index: number }
  | { kind: "contact" }
  | null;

/* ------------------------------------------------- browser capability reads */

/*
 * Both of these read state that lives in the browser, not in React. They use
 * useSyncExternalStore rather than an effect-plus-setState so there is no
 * intermediate render where the answer is wrong, and no hydration mismatch:
 * the server snapshot is the "don't know yet" value, and React swaps in the real
 * one as soon as it can read the client.
 */

/** Probed once and memoised — WebGL support can't change mid-session. */
let webglSupport: boolean | null = null;

function probeWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement("canvas");
    webglSupport = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

const neverChanges = () => () => {};

function useWebglSupported(): boolean | null {
  return useSyncExternalStore(
    neverChanges,
    probeWebGL,
    () => null, // Server render: unknown, so commit to neither path yet.
  );
}

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => false,
  );
}

export function SketchExperience() {
  const [room, setRoom] = useState<RoomId>("hall");
  const [selection, setSelection] = useState<Selection>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [fading, setFading] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  // If there's no WebGL context there is no point downloading the scene chunk to
  // find out — the fallback renders instead.
  const supported = useWebglSupported();
  const reducedMotion = useReducedMotion();

  /* ------------------------------------------------------------- loading */

  useEffect(() => {
    if (supported === false) return;

    let cancelled = false;
    let settled = false;

    // Real milestones rather than a timer: fonts, then the scene chunk, then a
    // couple of frames to let the first render's textures land.
    const run = async () => {
      setProgress(8);

      try {
        await document.fonts.ready;
      } catch {
        /* Font loading API is optional; the fallback stack still renders. */
      }
      if (cancelled) return;
      setProgress(34);

      await import("./scene");
      if (cancelled) return;
      setProgress(72);

      // Two rAFs: the first lets React commit the Canvas, the second lets the
      // browser paint it. Raced against a timer because a backgrounded tab
      // never fires rAF at all — without the race, opening the site in a
      // background tab would sit on the loading screen indefinitely.
      await Promise.race([
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
        new Promise<void>((resolve) => setTimeout(resolve, 600)),
      ]);
      if (cancelled) return;
      setProgress(96);

      await new Promise((resolve) => setTimeout(resolve, 260));
      if (cancelled) return;
      setProgress(100);
      settled = true;
      setReady(true);
    };

    run();

    // Never leave someone stuck behind the loader if a step hangs.
    const bail = setTimeout(() => {
      if (!settled && !cancelled) {
        setProgress(100);
        setReady(true);
      }
    }, 9000);

    return () => {
      cancelled = true;
      clearTimeout(bail);
    };
  }, [supported]);

  /* ---------------------------------------------------------- navigation */

  const navigate = useCallback(
    (next: RoomId) => {
      if (next === room) return;
      // Cut to white, swap the room, then come back — the video does the same,
      // and it hides the cost of building the next room's textures.
      setFading(true);
      window.setTimeout(() => {
        setRoom(next);
        setSelection(null);
        window.setTimeout(() => setFading(false), 90);
      }, 260);
    },
    [room],
  );

  // Escape backs out of a placard, then out of a room.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selection) return; // The placard handles its own Escape.
      if (room !== "hall") navigate("hall");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [room, selection, navigate, helpOpen]);

  const fonts = useMemo(
    () => ({
      display: handDisplay.style.fontFamily,
      body: handBody.style.fontFamily,
    }),
    [],
  );

  /* ----------------------------------------------------------- fallbacks */

  if (supported === false) {
    return <NoWebGL />;
  }

  return (
    <div
      className="sketch-root"
      // Drives every accent in the HUD and placards off the room you're in, so
      // the interface is the same colour as the door you walked through.
      style={{ "--accent": roomAccent[room] } as React.CSSProperties}
    >
      {supported && (
        <div className="sketch-stage" aria-hidden={!ready}>
          <Scene
            room={room}
            onNavigate={navigate}
            onContact={() => setSelection({ kind: "contact" })}
            onSelectProject={(index) => setSelection({ kind: "project", index })}
            onSelectMilestone={(index) => setSelection({ kind: "milestone", index })}
            onSelectThought={(index) => setSelection({ kind: "thought", index })}
            fontDisplay={fonts.display}
            fontBody={fonts.body}
            reducedMotion={reducedMotion}
          />
        </div>
      )}

      {/* Paper grain over the whole stage, so canvas and HUD share one surface. */}
      <div className="sketch-grain" aria-hidden="true" />
      <div className="sketch-vignette" aria-hidden="true" />
      <div className="sketch-flash" data-active={fading ? "true" : "false"} aria-hidden="true" />

      {ready && (
        <Hud
          room={room}
          onNavigate={navigate}
          onContact={() => setSelection({ kind: "contact" })}
          helpOpen={helpOpen}
          onToggleHelp={() => setHelpOpen((v) => !v)}
        />
      )}

      <SketchLoader progress={progress} done={ready} />

      {selection?.kind === "project" && (
        <ProjectPlacard project={projects[selection.index]} onClose={() => setSelection(null)} />
      )}
      {selection?.kind === "milestone" && (
        <MilestonePlacard milestone={journey[selection.index]} onClose={() => setSelection(null)} />
      )}
      {selection?.kind === "thought" && (
        <ThoughtPlacard thought={thoughts[selection.index]} onClose={() => setSelection(null)} />
      )}
      {selection?.kind === "contact" && <ContactPlacard onClose={() => setSelection(null)} />}

      {/* The whole portfolio, in plain HTML, for search engines and for anyone
          who can't or doesn't want to walk around a 3D room. */}
      <noscript>
        <NoWebGL />
      </noscript>
    </div>
  );
}

/* ---------------------------------------------------------------------- HUD */

function Hud({
  room,
  onNavigate,
  onContact,
  helpOpen,
  onToggleHelp,
}: {
  room: RoomId;
  onNavigate: (room: RoomId) => void;
  onContact: () => void;
  helpOpen: boolean;
  onToggleHelp: () => void;
}) {
  const rooms: RoomId[] = ["hall", "gallery", "about", "studio", "reading"];

  return (
    <div className="sketch-hud">
      <div className="sketch-hud__top">
        {room !== "hall" ? (
          <button className="sketch-tab" onClick={() => onNavigate("hall")}>
            ← Back to the hall
          </button>
        ) : (
          <span className="sketch-hud__brand">{site.name}</span>
        )}

        <div className="sketch-hud__right">
          <button className="sketch-tab" onClick={onContact}>
            Get in touch
          </button>
          <a className="sketch-tab" href="/classic">
            Skip the walk
          </a>
          <button
            className="sketch-tab sketch-tab--icon"
            onClick={onToggleHelp}
            aria-expanded={helpOpen}
            aria-label="How to move around"
          >
            ?
          </button>
        </div>
      </div>

      <div className="sketch-hud__bottom">
        <nav className="sketch-rooms" aria-label="Rooms">
          {rooms.map((id) => (
            <button
              key={id}
              className="sketch-room-link"
              data-room={id}
              data-current={id === room ? "true" : "false"}
              onClick={() => onNavigate(id)}
              aria-current={id === room ? "page" : undefined}
            >
              {ROOM_LABELS[id]}
            </button>
          ))}
        </nav>
        <p className="sketch-hint">{ROOM_CONTROLS[room]}</p>
      </div>

      {helpOpen && (
        <div className="sketch-help" role="note">
          <h2>Moving around</h2>
          <dl>
            <dt>Walk / pan</dt>
            <dd>Scroll, drag, or W / S (arrow keys work too)</dd>
            <dt>Look</dt>
            <dd>Move the pointer — the view follows it</dd>
            <dt>Enter a room</dt>
            <dd>Click a door</dd>
            <dt>Inspect something</dt>
            <dd>Click a frame, card or note</dd>
            <dt>Back out</dt>
            <dd>Escape, or the button up top</dd>
          </dl>
          <p>
            Prefer to just read? <a href="/classic">The plain version is here.</a>
          </p>
          <button className="sketch-btn" onClick={onToggleHelp}>
            Got it
          </button>
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- fallback */

function NoWebGL() {
  return (
    <div className="sketch-nowebgl">
      <h1>{site.name}</h1>
      <p>
        This version of the portfolio is a hand-drawn 3D walkthrough, and it needs WebGL — which
        your browser has turned off or can&apos;t run.
      </p>
      <p>
        <a className="sketch-btn sketch-btn--primary" href="/classic">
          Open the standard portfolio
        </a>
      </p>
      <p className="sketch-nowebgl__meta">
        {site.role} · {site.location} · <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </div>
  );
}
