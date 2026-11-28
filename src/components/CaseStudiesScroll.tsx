"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudiesScroll({ studies }: { studies: readonly CaseStudy[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const distanceRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const progressFill = progressRef.current;
    if (!section || !sticky || !viewport || !track || !progressFill) return;
    if (!("ResizeObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
    let frame = 0;

    const setProgress = (value: number) => {
      const progress = Math.max(0, Math.min(1, value));
      progressFill.style.transform = `scaleX(${progress})`;
      progressFill.parentElement?.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };

    const updateScrollProgress = () => {
      frame = 0;
      if (!section.classList.contains("is-scroll-driven")) return;
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const stickyTop = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      const scrollRange = Math.max(1, section.offsetHeight - sticky.offsetHeight);
      const progress = (window.scrollY - (sectionTop - stickyTop)) / scrollRange;
      track.style.transform = `translate3d(${-distanceRef.current * Math.max(0, Math.min(1, progress))}px, 0, 0)`;
      setProgress(progress);
    };

    const scheduleScrollUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScrollProgress);
    };

    const updateTouchProgress = () => {
      const scrollRange = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      setProgress(viewport.scrollLeft / scrollRange);
    };

    const refreshLayout = () => {
      if (reducedMotion.matches || !finePointer.matches) {
        section.classList.remove("is-scroll-driven");
        section.style.height = "";
        track.style.transform = "";
        distanceRef.current = 0;
        updateTouchProgress();
        return;
      }

      section.classList.add("is-scroll-driven");
      viewport.scrollLeft = 0;
      distanceRef.current = Math.max(0, track.scrollWidth - viewport.clientWidth);
      section.style.height = `${sticky.offsetHeight + distanceRef.current}px`;
      updateScrollProgress();
    };

    const resizeObserver = new ResizeObserver(refreshLayout);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);
    resizeObserver.observe(sticky);
    window.addEventListener("resize", refreshLayout);
    window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
    viewport.addEventListener("scroll", updateTouchProgress, { passive: true });
    reducedMotion.addEventListener("change", refreshLayout);
    finePointer.addEventListener("change", refreshLayout);
    refreshLayout();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", refreshLayout);
      window.removeEventListener("scroll", scheduleScrollUpdate);
      viewport.removeEventListener("scroll", updateTouchProgress);
      reducedMotion.removeEventListener("change", refreshLayout);
      finePointer.removeEventListener("change", refreshLayout);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section aria-label="Case study cards" className="case-study-scroll-section" ref={sectionRef}>
      <div className="case-study-scroll-sticky" ref={stickyRef}>
        <div className="case-study-scroll-meta">
          <span className="case-study-scroll-hint-desktop">Scroll to explore <span aria-hidden="true">↘</span></span><span className="case-study-scroll-hint-touch">Swipe to explore <span aria-hidden="true">→</span></span>
          <div aria-label="Case study progress" aria-valuemax={100} aria-valuemin={0} aria-valuenow={0} className="case-study-progress" role="progressbar"><span ref={progressRef} /></div>
        </div>
        <div aria-label="Case studies" className="case-study-scroll-viewport" ref={viewportRef}>
          <div className="case-study-scroll-track" ref={trackRef}>
            {studies.map((study, index) => (
              <Link className="case-study-card" href={`/case-studies/${study.slug}`} key={study.slug}>
                <div className="case-study-image"><Image src={study.image} alt={study.imageAlt} fill priority={index < 2} sizes="(max-width: 900px) 86vw, (max-width: 1280px) 46vw, 500px" /><span className="case-study-image-label">CONCEPTUAL EXAMPLE / 0{index + 1}</span></div>
                <div className="case-study-copy"><span className="case-study-category">{study.category}</span><h3>{study.title}</h3><p>{study.summary}</p><span className="case-study-link">View Case Study <span aria-hidden="true">→</span></span></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
