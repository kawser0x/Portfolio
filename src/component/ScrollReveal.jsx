"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const targets = [
  ".hero",
  // Keep navigation and action targets stationary during page transitions.
  ".study > :is(h1, h2, p, .flow, .tags)",
  "#projects .section-head > div",
  "#projects .project",
  "#skills > .eyebrow",
  "#skills > :is(h1, h2)",
  "#skills .skills > div",
  "#github .github-heading",
  ".activity-summary dl",
  ".section .calendar-panel",
  ".section .split > *",
  ".section.split > *",
].join(", ");

export default function ScrollReveal({ children }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const main = useRef(null);

  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const navigating = previousPath.current !== pathname;
    previousPath.current = pathname;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = main.current.querySelectorAll(targets);
    const inset = 96;
    function reveal(entries) {
      let step = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const item = entry.target;
        observer.unobserve(item);
        item.style.setProperty("--reveal-delay", Math.min(step++, 4) * 85 + "ms");
        item.dataset.reveal = "visible";
      }
    }
    const observer = new IntersectionObserver(reveal, {
      rootMargin: `0px 0px -${inset}px`,
    });

    function reset() {
      observer.disconnect();
      for (const item of items) {
        delete item.dataset.reveal;
        item.style.removeProperty("--reveal-delay");
      }
    }

    function setup() {
      reset();
      if (motion.matches) return;
      // Keep the first paint immediate, then stagger incoming pages on navigation.
      const upcoming = navigating || pathname === "/contact"
        ? items
        : Array.from(items).filter(
            (item) => item.getBoundingClientRect().top >= window.innerHeight - inset,
          );
      for (const item of upcoming) {
        item.dataset.reveal = "pending";
        observer.observe(item);
      }
    }

    setup();
    motion.addEventListener("change", setup);
    return () => {
      motion.removeEventListener("change", setup);
      reset();
    };
  }, [pathname]);

  return <main id="main" ref={main} tabIndex={-1}>{children}</main>;
}
