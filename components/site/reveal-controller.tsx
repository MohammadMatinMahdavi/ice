"use client";

import { useEffect } from "react";

const REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * One lightweight observer powers every scroll reveal and pointer-lit card.
 * Reveal animations run through the Web Animations API and only mark the DOM
 * once they finish, so streamed/hydrated markup is never touched mid-hydration.
 */
export function RevealController() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Reduced motion: CSS keeps every [data-reveal] element visible, nothing to do.
    if (reduced) return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const observed = new WeakSet<Element>();
    const finished = new WeakSet<Element>();

    const reveal = (element: Element) => {
      if (finished.has(element)) return;
      finished.add(element);
      const el = element as HTMLElement;

      if (typeof el.animate !== "function") {
        el.classList.add("is-revealed");
        return;
      }

      const delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
      const animation = el.animate(
        [
          { opacity: 0, transform: "translate3d(0, 28px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ],
        { duration: 850, delay, easing: REVEAL_EASE, fill: "both" },
      );
      const settle = () => {
        // By the time the animation ends the page has long hydrated; switching
        // to the CSS class afterwards cannot cause a hydration mismatch.
        el.classList.add("is-revealed");
        animation.cancel();
      };
      animation.onfinish = settle;
      animation.oncancel = () => {
        if (!finished.has(el)) return;
        el.classList.add("is-revealed");
      };
    };

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer?.unobserve(entry.target);
            reveal(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
    }

    const register = (scope: ParentNode) => {
      scope.querySelectorAll("[data-reveal]").forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        if (observer) observer.observe(element);
        else reveal(element);
      });
    };

    register(document);

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          const element = node as Element;
          if (element.matches("[data-reveal]") && !observed.has(element)) {
            observed.add(element);
            if (observer) observer.observe(element);
            else reveal(element);
          }
          register(element);
        });
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Pointer spotlight for `.spotlight` surfaces (desktop / fine pointers only).
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    let activeElement: HTMLElement | null = null;

    const paintSpotlight = () => {
      frame = 0;
      if (!lastEvent) return;
      const target = lastEvent.target instanceof Element ? lastEvent.target.closest<HTMLElement>(".spotlight") : null;
      if (activeElement && activeElement !== target) {
        activeElement.style.removeProperty("--mx");
        activeElement.style.removeProperty("--my");
        activeElement.classList.remove("is-lit");
      }
      if (target) {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
        target.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
        target.classList.add("is-lit");
      }
      activeElement = target;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(paintSpotlight);
    };

    if (finePointer) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      root.classList.remove("reveal-ready");
      observer?.disconnect();
      mutationObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
      if (finePointer) document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return null;
}
