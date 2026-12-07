"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { ProjectMedia } from "@/components/project-media";
import type { Project } from "@/lib/projects";

const easeTime = 188;
const travelTime = 1050;

function wrap(index: number, count: number) {
  return ((index % count) + count) % count;
}

function cardPose(index: number, position: number, count: number) {
  const offset = wrap(index - position + count / 2, count) - count / 2;
  const distance = Math.abs(offset);
  const angle = offset * Math.PI / 3.2;
  const opacity = distance <= 1 ? 1 - 0.26 * distance : Math.max(0, 0.74 * (1.4 - distance) / 0.4);
  return {
    "--slide-x": Math.sin(angle),
    "--slide-y": 1 - Math.cos(angle),
    "--slide-angle": -offset,
    "--slide-distance": distance,
    opacity,
    zIndex: Math.round(100 - distance * 30),
  };
}

export function ProjectGallery({ projects }: { projects: readonly Project[] }) {
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const position = useRef(0);
  const destination = useRef(0);
  const frame = useRef<number | null>(null);
  const transferFocus = useRef(false);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const suppressClickUntil = useRef(0);
  const count = projects.length;

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  useEffect(() => {
    if (transferFocus.current) links.current[active]?.focus({ preventScroll: true });
    transferFocus.current = false;
  }, [active]);

  function paint(next: number) {
    position.current = next;
    cards.current.forEach((card, index) => {
      if (!card) return;
      const pose = cardPose(index, next, count);
      for (const [property, value] of Object.entries(pose)) {
        card.style.setProperty(property === "zIndex" ? "z-index" : property, String(value));
      }
    });
  }

  function rotate(step: number) {
    if (!step) return;
    destination.current += step;
    const target = destination.current;
    setActive(wrap(target, count));
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) {
      paint(target);
      return;
    }

    const origin = position.current;
    const start = performance.now();
    function tick(now: number) {
      const elapsed = now - start;
      if (reduceMotion.matches || elapsed >= travelTime) {
        paint(target);
        frame.current = null;
        return;
      }
      paint(target + (origin - target) * Math.exp(-elapsed / easeTime));
      frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }

  function select(index: number, focus = false) {
    const steps = wrap(index - destination.current, count);
    if (!steps) return;
    transferFocus.current = focus;
    rotate(steps > count / 2 ? steps - count : steps);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    transferFocus.current = event.target instanceof Element &&
      !!event.target.closest(".gallery-project-link, .gallery-select");
    rotate(direction);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.pointerType === "mouse") return;
    suppressClickUntil.current = 0;
    gesture.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) < 42 || Math.abs(x) < Math.abs(y) * 1.25) return;
    suppressClickUntil.current = performance.now() + 400;
    rotate(x < 0 ? 1 : -1);
  }

  return (
    <div className="project-gallery" role="region" aria-roledescription="carousel" aria-labelledby="work-title" onKeyDown={onKeyDown}>
      <div className="gallery-sidebar" data-reveal>
        <h2 className="section-title" id="work-title">Selected Work</h2>
        <ul className="gallery-index" aria-label="Choose a project">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <button
                type="button"
                aria-label={`Show ${project.title}`}
                aria-current={active === index ? "true" : undefined}
                aria-controls="project-slides"
                onClick={() => select(index)}
              >
                <span className="gallery-index-title">{project.title}</span>
                <span className="gallery-index-discipline">{project.discipline}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="gallery-content" data-reveal="delayed">
        <div
          className="gallery-stage"
          id="project-slides"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { gesture.current = null; }}
          onClickCapture={(event) => {
            if (performance.now() >= suppressClickUntil.current) return;
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          {projects.map((project, index) => {
            const current = active === index;
            return (
              <article
                className="gallery-slide"
                key={project.slug}
                ref={(node) => { cards.current[index] = node; }}
                style={cardPose(index, 0, count) as CSSProperties}
                data-active={current}
                aria-label={project.title}
              >
                <div className={project.image ? "gallery-card-inner" : "gallery-card-inner gallery-card-text"} aria-hidden={!current}>
                  {project.image && <ProjectMedia image={project.image} />}
                  <div className="gallery-card-copy">
                    <p className="eyebrow">{project.discipline}</p>
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    {project.mediaNote && <p className="gallery-media-note">{project.mediaNote}</p>}
                    <Link
                      className="gallery-project-link project-link"
                      href={`/projects/${project.slug}/`}
                      aria-label={`View project: ${project.title}`}
                      tabIndex={current ? 0 : -1}
                      ref={(node) => { links.current[index] = node; }}
                    >
                      View project
                    </Link>
                  </div>
                </div>
                {!current && (
                  <button
                    type="button"
                    className="gallery-select"
                    aria-label={`Bring ${project.title} to front`}
                    onClick={(event) => select(index, event.detail === 0)}
                  />
                )}
              </article>
            );
          })}
        </div>
        <div className="gallery-controls">
          <button type="button" className="gallery-arrow" aria-label="Previous project" onClick={() => rotate(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" className="gallery-arrow" aria-label="Next project" onClick={() => rotate(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {projects[active].title}, project {active + 1} of {count}
      </p>
    </div>
  );
}
