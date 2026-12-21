import * as React from "react";
import { useLocation } from "react-router-dom";

/**
 * Subtle section/card reveal on scroll. Tags eligible elements inside
 * <main> (never the sticky story stage) and fades them up once.
 * Content is only hidden after JS tags it, and a fallback timer reveals
 * everything if IntersectionObserver is unavailable or never fires.
 */
export function ScrollReveal() {
  const location = useLocation();

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | null = null;
    let fallback = 0;
    const raf = requestAnimationFrame(() => {
      const main = document.getElementById("main-content");
      if (!main) return;

      const candidates = Array.from(
        main.querySelectorAll<HTMLElement>(
          "section:not(#story), article, [data-reveal-card]",
        ),
      ).filter((el) => !el.closest("#story"));

      if (!candidates.length) return;

      candidates.forEach((el, i) => {
        if (!el.hasAttribute("data-reveal")) {
          el.setAttribute("data-reveal", "");
          el.style.setProperty("--reveal-delay", `${(i % 3) * 70}ms`);
        }
      });

      const reveal = (el: Element) => el.classList.add("is-visible");

      if (typeof IntersectionObserver === "undefined") {
        candidates.forEach(reveal);
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target);
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );
      candidates.forEach((el) => observer?.observe(el));

      // Never leave content hidden: anything still unrevealed after 4s
      // (e.g. observer quirks with smooth-scroll) is shown anyway.
      fallback = window.setTimeout(() => candidates.forEach(reveal), 4000);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      observer?.disconnect();
    };
  }, [location.pathname]);

  return null;
}
