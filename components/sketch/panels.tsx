"use client";

/**
 * Detail panels — the paper placards that open when you click something.
 *
 * These are DOM, not in-scene geometry. Long-form copy inside a WebGL canvas
 * can't be selected, searched, translated or read by a screen reader, and this
 * is where all the actual substance of the portfolio lives. So the world is 3D
 * and the reading is HTML.
 */

import { useEffect, useRef } from "react";

import type { JourneyMilestone, Project, Thought } from "@/lib/data";
import { site } from "@/lib/data";

/* ------------------------------------------------------------------- shared */

function Placard({
  title,
  eyebrow,
  onClose,
  children,
  footer,
}: {
  title: string;
  eyebrow?: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<Element | null>(null);

  useEffect(() => {
    previouslyFocused.current = document.activeElement;
    ref.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      // Trap focus inside the placard while it's open.
      if (e.key === "Tab" && ref.current) {
        const focusables = ref.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      (previouslyFocused.current as HTMLElement | null)?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="sketch-scrim" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={ref}
        className="sketch-placard"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
      >
        <button className="sketch-placard__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <header className="sketch-placard__head">
          {eyebrow && <p className="sketch-placard__eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </header>

        <div className="sketch-placard__body">{children}</div>

        {footer && <footer className="sketch-placard__foot">{footer}</footer>}
      </div>
    </div>
  );
}

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="sketch-section">
      <h3>{heading}</h3>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ project */

export function ProjectPlacard({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Placard
      title={project.title}
      eyebrow="Project details"
      onClose={onClose}
      footer={
        <>
          <a className="sketch-btn sketch-btn--primary" href={project.github} target="_blank" rel="noreferrer">
            Open project ↗
          </a>
          {project.demo && (
            <a className="sketch-btn" href={project.demo} target="_blank" rel="noreferrer">
              Live demo ↗
            </a>
          )}
        </>
      }
    >
      <p className="sketch-lead">{project.tagline}</p>

      <Section heading="Tech stack">
        <ul className="sketch-chips">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </Section>

      <Section heading="The problem">
        <p>{project.problem}</p>
      </Section>

      <Section heading="What I built">
        <p>{project.solution}</p>
      </Section>

      <Section heading="Architecture">
        <ul className="sketch-list">
          {project.architecture.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section heading="What went wrong">
        <ul className="sketch-list">
          {project.challenges.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section heading="What I took from it">
        <ul className="sketch-list">
          {project.lessons.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </Section>
    </Placard>
  );
}

/* ---------------------------------------------------------------- milestone */

export function MilestonePlacard({
  milestone,
  onClose,
}: {
  milestone: JourneyMilestone;
  onClose: () => void;
}) {
  return (
    <Placard title={milestone.title} eyebrow={milestone.year} onClose={onClose}>
      <p className="sketch-lead">{milestone.summary}</p>
      <p>{milestone.details}</p>

      {milestone.highlights && milestone.highlights.length > 0 && (
        <Section heading="Highlights">
          <ul className="sketch-list">
            {milestone.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Section>
      )}

      {milestone.tech.length > 0 && (
        <Section heading="Along the way">
          <ul className="sketch-chips">
            {milestone.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </Section>
      )}
    </Placard>
  );
}

/* ------------------------------------------------------------------ thought */

export function ThoughtPlacard({ thought, onClose }: { thought: Thought; onClose: () => void }) {
  return (
    <Placard
      title={thought.title}
      eyebrow={thought.meta}
      onClose={onClose}
      footer={
        <>
          {thought.highlightsPdf && (
            <a className="sketch-btn sketch-btn--primary" href={thought.highlightsPdf} target="_blank" rel="noreferrer">
              My annotated PDF ↗
            </a>
          )}
          {thought.links?.map((link) => (
            <a key={link.url} className="sketch-btn" href={link.url} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          ))}
        </>
      }
    >
      <p className="sketch-lead">{thought.excerpt}</p>

      {thought.sections.map((section, i) => (
        <Section key={i} heading={section.heading}>
          {section.body && <p>{section.body}</p>}
          {section.bullets && (
            <ul className="sketch-list">
              {section.bullets.map((bullet, j) => (
                <li key={j}>{bullet}</li>
              ))}
            </ul>
          )}
        </Section>
      ))}
    </Placard>
  );
}

/* ------------------------------------------------------------------ contact */

export function ContactPlacard({ onClose }: { onClose: () => void }) {
  return (
    <Placard
      title="Get in touch"
      eyebrow={site.location}
      onClose={onClose}
      footer={
        <>
          <a className="sketch-btn sketch-btn--primary" href={`mailto:${site.email}`}>
            Email me ↗
          </a>
          <a className="sketch-btn" href={site.resume} target="_blank" rel="noreferrer">
            Résumé ↗
          </a>
        </>
      }
    >
      <p className="sketch-lead">
        I&apos;m looking for a team where I can take on hard engineering problems and ship work that
        matters. If that sounds like yours, I&apos;d like to hear from you.
      </p>

      <Section heading="Where to find me">
        <ul className="sketch-list">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub — {site.github.replace("https://github.com/", "@")}
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </Section>

      <Section heading="Currently interested in">
        <ul className="sketch-chips">
          {site.focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </Placard>
  );
}
