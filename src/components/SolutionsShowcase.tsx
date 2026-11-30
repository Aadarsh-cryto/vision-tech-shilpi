"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import type { SolutionCard } from "@/lib/solutions";
import { RevealOnView } from "@/components/RevealOnView";

export function SolutionsShowcase({ solutions, compact = false }: { solutions: SolutionCard[]; compact?: boolean }) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionCard | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedSolution) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      if (!dialog.open) dialog.showModal();
      closeButtonRef.current?.focus();

      return () => {
        document.body.style.overflow = previousOverflow;
        if (dialog.open) dialog.close();
      };
    }

    if (dialog.open) dialog.close();
    const frame = window.requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [selectedSolution]);

  const openSolution = (solution: SolutionCard, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelectedSolution(solution);
  };

  const closeSolution = () => setSelectedSolution(null);

  const handleCardKeyDown = (event: KeyboardEvent<HTMLElement>, solution: SolutionCard) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openSolution(solution, event.currentTarget);
  };

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeSolution();
  };

  return (
    <>
      <RevealOnView className="solution-reveal-root" selector=".solution-card">
      <div className="solution-grid">
        {solutions.map((solution, index) => (
          <article
            aria-controls="solution-detail-dialog"
            aria-haspopup="dialog"
            aria-label={`View details for ${solution.title}`}
            aria-roledescription="solution card"
            className={`solution-card card-${index + 1}${compact ? " compact" : ""}`}
            key={solution.slug}
            onClick={(event) => openSolution(solution, event.currentTarget)}
            onKeyDown={(event) => handleCardKeyDown(event, solution)}
            role="button"
            tabIndex={0}
          >
            <div className="card-art">
              <Image
                alt={solution.imageAlt}
                className="solution-card-image"
                fill
                sizes="(max-width: 640px) calc(100vw - 38px), (max-width: 900px) 45vw, 33vw"
                src={solution.image}
              />
              <span className="card-index">0{index + 1}</span>
            </div>
            <div className="card-copy">
              <h3>{solution.title}</h3>
              {!compact && (
                <>
                  <p>{solution.summary}</p>
                  <span className="solution-card-action">
                    Explore solution <span aria-hidden="true">↗</span>
                  </span>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
      </RevealOnView>

      <dialog
        aria-labelledby="solution-detail-title"
        aria-modal="true"
        className="solution-dialog"
        id="solution-detail-dialog"
        onCancel={(event) => {
          event.preventDefault();
          closeSolution();
        }}
        onClick={handleDialogClick}
        ref={dialogRef}
        role="dialog"
      >
        {selectedSolution && (
          <div className="solution-dialog-layout">
            <button
              aria-label="Close solution details"
              className="solution-dialog-close"
              onClick={closeSolution}
              ref={closeButtonRef}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
            <div className="solution-dialog-image">
              <Image
                alt={selectedSolution.imageAlt}
                fill
                priority
                sizes="(max-width: 700px) calc(100vw - 24px), 44vw"
                src={selectedSolution.image}
              />
            </div>
            <div className="solution-dialog-copy">
              <p className="eyebrow">VISION TECH SHILPI / SOLUTIONS</p>
              <h2 id="solution-detail-title">{selectedSolution.title}</h2>
              <p className="solution-dialog-description">{selectedSolution.description}</p>
              <h3>Key features</h3>
              <ul className="solution-feature-list">
                {selectedSolution.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div className="solution-benefit">
                <b>What this makes easier</b>
                <p>{selectedSolution.benefit}</p>
              </div>
              <Link className="button solution-dialog-cta" href="/contact" onClick={closeSolution}>
                {selectedSolution.ctaLabel} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
