"use client"

import type React from "react"
import {
  useState,
  useEffect,
  useCallback,
  useRef,
  useSyncExternalStore,
} from "react"
import { cn } from "@/lib/utils"

/**
 * Adapted from 21st.dev "modern-animated-hero-section".
 * Restyled for this portfolio: no green Matrix aesthetic — characters drift
 * in soft gray with a blue accent, density is configurable, and both effects
 * respect prefers-reduced-motion.
 */

interface Character {
  char: string
  x: number
  y: number
  speed: number
}

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

function subscribeToReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    // No preference known during SSR; assume motion is fine.
    () => false
  )
}

class TextScramble {
  el: HTMLElement
  chars: string
  queue: Array<{
    from: string
    to: string
    start: number
    end: number
    char?: string
  }>
  frame: number
  frameRequest: number
  resolve: (value: void | PromiseLike<void>) => void

  constructor(el: HTMLElement) {
    this.el = el
    this.chars = "!<>-_\\/[]{}—=+*^?#"
    this.queue = []
    this.frame = 0
    this.frameRequest = 0
    this.resolve = () => {}
    this.update = this.update.bind(this)
  }

  setText(newText: string) {
    const oldText = this.el.innerText
    const length = Math.max(oldText.length, newText.length)
    const promise = new Promise<void>((resolve) => (this.resolve = resolve))
    this.queue = []

    for (let i = 0; i < length; i++) {
      const from = oldText[i] || ""
      const to = newText[i] || ""
      const start = Math.floor(Math.random() * 40)
      const end = start + Math.floor(Math.random() * 40)
      this.queue.push({ from, to, start, end })
    }

    cancelAnimationFrame(this.frameRequest)
    this.frame = 0
    this.update()
    return promise
  }

  stop() {
    cancelAnimationFrame(this.frameRequest)
  }

  update() {
    let output = ""
    let complete = 0

    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { char } = this.queue[i]
      const { from, to, start, end } = this.queue[i]
      if (this.frame >= end) {
        complete++
        output += to
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)]
          this.queue[i].char = char
        }
        output += `<span class="dud">${char}</span>`
      } else {
        output += from
      }
    }

    this.el.innerHTML = output
    if (complete === this.queue.length) {
      this.resolve()
    } else {
      this.frameRequest = requestAnimationFrame(this.update)
      this.frame++
    }
  }
}

interface ScrambledTextProps {
  phrases: string[]
  className?: string
  /** ms each phrase stays on screen before scrambling to the next */
  hold?: number
}

/** Cycles through phrases with a character-scramble transition. */
export const ScrambledText: React.FC<ScrambledTextProps> = ({
  phrases,
  className,
  hold = 2600,
}) => {
  const elementRef = useRef<HTMLSpanElement>(null)
  const scramblerRef = useRef<TextScramble | null>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!elementRef.current || phrases.length === 0) return
    if (reduced) {
      elementRef.current.textContent = phrases[0]
      return
    }

    const scrambler = new TextScramble(elementRef.current)
    scramblerRef.current = scrambler
    let counter = 0
    let timeout: ReturnType<typeof setTimeout>
    let cancelled = false

    const next = () => {
      if (cancelled) return
      scrambler.setText(phrases[counter]).then(() => {
        timeout = setTimeout(next, hold)
      })
      counter = (counter + 1) % phrases.length
    }

    next()
    return () => {
      cancelled = true
      clearTimeout(timeout)
      scrambler.stop()
      scramblerRef.current = null
    }
  }, [phrases, hold, reduced])

  return (
    <span
      ref={elementRef}
      className={cn("font-mono", className)}
      aria-live="off"
    >
      {phrases[0]}
    </span>
  )
}

interface RainingLettersProps {
  /** number of drifting characters (keep low — this is a backdrop) */
  density?: number
  className?: string
  children?: React.ReactNode
}

/**
 * Subtle drifting-characters backdrop. Decorative only: hidden from
 * assistive tech and static when reduced motion is requested.
 */
const RainingLetters: React.FC<RainingLettersProps> = ({
  density = 90,
  className,
  children,
}) => {
  const [characters, setCharacters] = useState<Character[]>([])
  const [activeIndices, setActiveIndices] = useState<Set<number>>(new Set())
  const reduced = usePrefersReducedMotion()

  const createCharacters = useCallback(() => {
    const newCharacters: Character[] = []
    for (let i = 0; i < density; i++) {
      newCharacters.push({
        char: CHARSET[Math.floor(Math.random() * CHARSET.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: 0.03 + Math.random() * 0.08,
      })
    }
    return newCharacters
  }, [density])

  useEffect(() => {
    // Seed in a timeout: characters are random, so they can only be created
    // client-side, and deferring the setState keeps the render cascade off
    // the mount commit.
    const id = setTimeout(() => setCharacters(createCharacters()))
    return () => clearTimeout(id)
  }, [createCharacters])

  useEffect(() => {
    if (reduced) return
    const updateActiveIndices = () => {
      const newActiveIndices = new Set<number>()
      const numActive = Math.floor(Math.random() * 3) + 2
      for (let i = 0; i < numActive; i++) {
        newActiveIndices.add(Math.floor(Math.random() * density))
      }
      setActiveIndices(newActiveIndices)
    }
    const flickerInterval = setInterval(updateActiveIndices, 400)
    return () => clearInterval(flickerInterval)
  }, [density, reduced])

  useEffect(() => {
    if (reduced) return
    let animationFrameId: number

    const updatePositions = () => {
      setCharacters((prevChars) =>
        prevChars.map((char) => ({
          ...char,
          y: char.y + char.speed,
          ...(char.y >= 100 && {
            y: -5,
            x: Math.random() * 100,
            char: CHARSET[Math.floor(Math.random() * CHARSET.length)],
          }),
        }))
      )
      animationFrameId = requestAnimationFrame(updatePositions)
    }

    animationFrameId = requestAnimationFrame(updatePositions)
    return () => cancelAnimationFrame(animationFrameId)
  }, [reduced])

  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)}>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {characters.map((char, index) => (
          <span
            key={index}
            className={cn(
              "absolute font-mono text-sm select-none",
              activeIndices.has(index) ? "text-primary/70" : "text-muted-foreground/20"
            )}
            style={{
              left: `${char.x}%`,
              top: `${char.y}%`,
              transform: "translate(-50%, -50%)",
              transition: "color 0.4s",
              willChange: reduced ? undefined : "top",
            }}
          >
            {char.char}
          </span>
        ))}
      </div>
      {children ? <div className="relative z-10 h-full">{children}</div> : null}
    </div>
  )
}

export default RainingLetters
