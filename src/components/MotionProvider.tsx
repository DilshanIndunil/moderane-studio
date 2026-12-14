"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Exact Framer scroll-trigger engine:
 * - Standard sections: `threshold: 0.2`, `once: true`, `0.9s cubic-bezier(0.22, 1, 0.36, 1)`
 * - Newsletter band (`[data-reveal="newsletter"]`): `threshold: 0.3`, `once: true`, `0.8s cubic-bezier(0.22, 1, 0.36, 1)`
 * - Above-the-fold Hero blocks use deterministic CSS `[data-mount-reveal]` keyframes so
 *   frame-0 paint is guaranteed and never skipped on SSR hydration.
 * - Elements already scrolled ABOVE the viewport (e.g. reload mid-page or anchor hash jump)
 *   reveal safely so nothing above the fold stays hidden.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (!nodes.length) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((el) => {
        el.dataset.revealed = "true";
      });
      return;
    }

    // Only mark elements already scrolled completely ABOVE the current viewport (never premature below-fold!)
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) {
        el.dataset.revealed = "true";
      }
    });

    const ioStandard = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            (entry.isIntersecting && entry.intersectionRatio >= 0.2) ||
            entry.boundingClientRect.bottom < 0
          ) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            ioStandard.unobserve(entry.target);
          }
        });
      },
      { threshold: [0, 0.2, 0.35, 0.5] }
    );

    const ioNewsletter = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            (entry.isIntersecting && entry.intersectionRatio >= 0.3) ||
            entry.boundingClientRect.bottom < 0
          ) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            ioNewsletter.unobserve(entry.target);
          }
        });
      },
      { threshold: [0, 0.3, 0.5] }
    );

    // Wait 2 animation frames so Chrome paints opacity:0 + translateY cleanly before observing
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        nodes.forEach((el) => {
          if (el.dataset.revealed === "true") return;
          if (el.dataset.reveal === "newsletter") {
            ioNewsletter.observe(el);
          } else {
            ioStandard.observe(el);
          }
        });
      });
    });

    // Also observe newly mounted nodes (e.g. clicking "Load More" on /women or /men)
    const mo = new MutationObserver(() => {
      const fresh = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-observed])")
      );
      fresh.forEach((el) => {
        el.dataset.observed = "true";
        if (el.dataset.revealed === "true") return;
        if (el.dataset.reveal === "newsletter") {
          ioNewsletter.observe(el);
        } else {
          ioStandard.observe(el);
        }
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      ioStandard.disconnect();
      ioNewsletter.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return <>{children}</>;
}
