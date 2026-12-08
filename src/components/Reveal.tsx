"use client";

import { useEffect } from "react";

// Sections marked .reveal ease in the first time they scroll into view.
// Content is visible by default: the hidden starting state only applies once
// this script has run (the "js-reveal" class), so anything that doesn't run
// it (link previews, crawlers, a failed script) sees the whole page.
export function Reveal() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    // Anything already on screen shows at once, without a fade.
    const height = window.innerHeight;
    for (const section of sections) if (section.getBoundingClientRect().top < height) section.classList.add("is-in");
    root.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const section of sections) if (!section.classList.contains("is-in")) observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return null;
}
