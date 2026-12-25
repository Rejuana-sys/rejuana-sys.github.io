"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

const headingSelector =
  "h1, h2, h3, h4, h5, h6, [role='heading'], .font-heading.font-strong";
const revealAttribute = "data-heading-reveal";

/**
 * Reveal page and project titles as they first enter the viewport.
 * No wrapper or layout changes; server-rendered content stays readable without JS.
 */
export function HeadingReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const main = document.querySelector("main");
    if (
      !main ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const tracked = new Set<HTMLElement>();

    const reveal = (heading: HTMLElement) => {
      if (heading.getAttribute(revealAttribute) !== "pending") return;
      heading.setAttribute(revealAttribute, "visible");
      observer.unobserve(heading);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -18px 0px" },
    );

    const register = (heading: HTMLElement) => {
      if (
        tracked.has(heading) ||
        heading.closest("[data-heading-reveal-native]") ||
        heading.parentElement?.closest(headingSelector)
      ) {
        return;
      }
      tracked.add(heading);
      heading.setAttribute(revealAttribute, "pending");
      observer.observe(heading);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches(headingSelector)) {
        register(root);
      }
      root.querySelectorAll<HTMLElement>(headingSelector).forEach(register);
    };

    scan(main);

    // App Router can insert new headings after the initial client render.
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) scan(node);
        });
      }
    });
    mutationObserver.observe(main, { childList: true, subtree: true });

    // A keyboard user must never focus a still-transparent project title.
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const heading = event.target.closest<HTMLElement>(headingSelector);
      if (heading && tracked.has(heading)) reveal(heading);
    };
    main.addEventListener("focusin", onFocus);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      main.removeEventListener("focusin", onFocus);
      for (const heading of tracked) heading.removeAttribute(revealAttribute);
    };
  }, [pathname]);

  return null;
}
