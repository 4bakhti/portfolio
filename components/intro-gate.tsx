"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import RainingLetters from "@/components/ui/modern-animated-hero-section";
import { terminalLines } from "@/lib/data";

const SEEN_KEY = "intro-seen";

const emptySubscribe = () => () => {};

/* Read once per page load: the exit transition must reflect whether the
   intro was already seen when the page mounted, not flip to instant after
   dismiss() writes the key. */
let seenAtLoad: boolean | null = null;
function readSeenAtLoad() {
  if (seenAtLoad === null) {
    seenAtLoad = Boolean(sessionStorage.getItem(SEEN_KEY));
  }
  return seenAtLoad;
}

/**
 * Fullscreen terminal shown on first visit per session. The page content is
 * always rendered underneath (SSR-friendly); this overlay types a short boot
 * sequence, then dissolves into the homepage.
 */
export function IntroGate() {
  const [dismissed, setDismissed] = useState(false);
  // False during SSR so the overlay is part of the server HTML.
  const seen = useSyncExternalStore(emptySubscribe, readSeenAtLoad, () => false);
  const reduced = useReducedMotion();
  const show = !dismissed && !seen;
  const instant = seen;

  const dismiss = useCallback(() => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setDismissed(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") dismiss();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [show, dismiss]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-50 bg-background"
          exit={
            instant || reduced
              ? { opacity: 0, transition: { duration: 0 } }
              : { opacity: 0, scale: 1.04, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
          }
          aria-label="Loading introduction — press Escape to skip"
        >
          <RainingLetters density={70} className="h-full">
            <div className="flex h-full items-center justify-center px-4">
              <Terminal onDone={dismiss} reduced={!!reduced} />
            </div>
          </RainingLetters>
          <button
            onClick={dismiss}
            className="absolute bottom-6 right-6 min-h-11 px-4 font-mono text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer rounded-md"
          >
            skip ↵
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const command = terminalLines[0].text;
const outputs = terminalLines.slice(1);

function Terminal({ onDone, reduced }: { onDone: () => void; reduced: boolean }) {
  const [typed, setTyped] = useState("");
  const [lineCount, setLineCount] = useState(0);
  const doneRef = useRef(false);
  // With reduced motion everything shows at once (no typing animation).
  const shownTyped = reduced ? command : typed;
  const shownLineCount = reduced ? outputs.length : lineCount;

  useEffect(() => {
    if (reduced) {
      // Everything is already shown; pause briefly, then dismiss.
      const t = setTimeout(onDone, 1200);
      return () => clearTimeout(t);
    }

    const timeouts: ReturnType<typeof setTimeout>[] = [];
    let delay = 500;

    // Type the command character by character
    for (let i = 1; i <= command.length; i++) {
      timeouts.push(setTimeout(() => setTyped(command.slice(0, i)), delay));
      delay += 45;
    }
    delay += 350;

    // Reveal output lines one by one
    outputs.forEach((_, i) => {
      timeouts.push(setTimeout(() => setLineCount(i + 1), delay));
      delay += i === outputs.length - 1 ? 500 : 420;
    });

    // Hold on "Ready." then transition to the page
    timeouts.push(
      setTimeout(() => {
        if (!doneRef.current) {
          doneRef.current = true;
          onDone();
        }
      }, delay + 700)
    );

    return () => timeouts.forEach(clearTimeout);
  }, [onDone, reduced]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="w-full max-w-xl rounded-xl border border-border bg-card/80 backdrop-blur-sm shadow-2xl shadow-black/50 overflow-hidden"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-3 rounded-full bg-muted-foreground/30" />
        <span className="size-3 rounded-full bg-muted-foreground/30" />
        <span className="size-3 rounded-full bg-muted-foreground/30" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">
          bakhtier@portfolio
        </span>
      </div>
      <div className="p-5 font-mono text-sm leading-7 min-h-[176px]">
        <p>
          <span className="text-primary">$</span>{" "}
          <span className="text-foreground">{shownTyped}</span>
          {shownTyped.length < command.length && (
            <span className="inline-block w-2 h-4 bg-primary/80 align-middle animate-pulse" />
          )}
        </p>
        {outputs.slice(0, shownLineCount).map((line, i) => (
          <motion.p
            key={line.text}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className={
              i === outputs.length - 1
                ? "text-primary font-semibold"
                : "text-muted-foreground"
            }
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
}
