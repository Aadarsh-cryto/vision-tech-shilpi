"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealOnViewProps = Readonly<{
  children: ReactNode;
  className?: string;
  selector: string;
}>;

export function RevealOnView({ children, className = "", selector }: RevealOnViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = root.querySelectorAll<HTMLElement>(selector);
    if (!("IntersectionObserver" in window)) return;

    root.classList.add("reveal-on-view-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        target.classList.add("is-revealed");
        observer.unobserve(target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [selector]);

  return <div className={`reveal-on-view-root ${className}`.trim()} ref={rootRef}>{children}</div>;
}
