"use client";

import { useEffect, useRef, type DependencyList, type RefObject } from "react";

type Gsap = typeof import("gsap").default;
type ScrollTriggerPlugin = typeof import("gsap/ScrollTrigger").ScrollTrigger;

export function useDesktopGsap(
  setup: (
    gsap: Gsap,
    ScrollTrigger: ScrollTriggerPlugin,
  ) => void | (() => void),
  scopeRef: RefObject<HTMLElement | null>,
  dependencies: DependencyList = [],
) {
  const setupRef = useRef(setup);

  useEffect(() => {
    setupRef.current = setup;
  }, [setup]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    let cancelled = false;
    let loading = false;
    let context: ReturnType<Gsap["context"]> | undefined;
    let cleanup: (() => void) | undefined;

    const revert = () => {
      context?.revert();
      context = undefined;
      cleanup?.();
      cleanup = undefined;
    };

    const start = async () => {
      if (!desktop.matches || loading || context) return;
      loading = true;

      try {
        const [gsapModule, scrollTriggerModule] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        loading = false;

        const scope = scopeRef.current;
        if (cancelled || !desktop.matches || !scope) return;

        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        context = gsap.context(() => {
          const dispose = setupRef.current(gsap, ScrollTrigger);
          cleanup = typeof dispose === "function" ? dispose : undefined;
        }, scope);
      } catch (error) {
        loading = false;
        console.error("Failed to load desktop animations.", error);
      }
    };

    const handleMediaChange = () => {
      if (desktop.matches) {
        void start();
      } else {
        revert();
      }
    };

    desktop.addEventListener("change", handleMediaChange);
    void start();

    return () => {
      cancelled = true;
      desktop.removeEventListener("change", handleMediaChange);
      revert();
    };
    // The calling component owns the dependency list for animation re-setup.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
