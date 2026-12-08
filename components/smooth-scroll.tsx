"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    __bindzoLenis?: Lenis;
  }
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    window.history.scrollRestoration = "manual";
    let cancelled = false;
    let loading = false;
    let dispose = () => {};

    const initialize = async () => {
      if (!desktop.matches || loading || lenisRef.current) return;
      loading = true;

      try {
        const [lenisModule, gsapModule, scrollTriggerModule] =
          await Promise.all([
            import("lenis"),
            import("gsap"),
            import("gsap/ScrollTrigger"),
          ]);
        loading = false;

        if (cancelled || !desktop.matches) return;

        const Lenis = lenisModule.default;
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;

        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });
        ScrollTrigger.defaults({
          fastScrollEnd: true,
          preventOverlaps: true,
        });

        const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
        lenisRef.current = lenis;
        window.__bindzoLenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);

        const onRefresh = () => lenis.resize();
        ScrollTrigger.addEventListener("refresh", onRefresh);

        const update = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);
        ScrollTrigger.refresh();

        let resizeTimer: ReturnType<typeof setTimeout> | null = null;
        const resizeObserver = new ResizeObserver(() => {
          if (resizeTimer) clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            ScrollTrigger.refresh();
            lenis.resize();
          }, 150);
        });
        resizeObserver.observe(document.body);

        dispose = () => {
          if (resizeTimer) clearTimeout(resizeTimer);
          resizeObserver.disconnect();
          ScrollTrigger.removeEventListener("refresh", onRefresh);
          gsap.ticker.remove(update);
          lenis.destroy();
          lenisRef.current = null;
          delete window.__bindzoLenis;
          dispose = () => {};
        };
      } catch (error) {
        loading = false;
        console.error("Failed to load desktop smooth scrolling.", error);
      }
    };

    const handleMediaChange = () => {
      if (desktop.matches) {
        void initialize();
      } else {
        dispose();
      }
    };

    desktop.addEventListener("change", handleMediaChange);
    void initialize();

    return () => {
      cancelled = true;
      desktop.removeEventListener("change", handleMediaChange);
      dispose();
    };
  }, []);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const desktop = window.matchMedia("(min-width: 768px)");

    if (!desktop.matches) {
      window.scrollTo(0, 0);
      return;
    }

    let cancelled = false;
    let hashTimer: ReturnType<typeof setTimeout> | undefined;
    let firstRefresh: ReturnType<typeof setTimeout> | undefined;
    let secondRefresh: ReturnType<typeof setTimeout> | undefined;

    void import("gsap/ScrollTrigger")
      .then(({ ScrollTrigger }) => {
        if (cancelled) return;

        ScrollTrigger.clearScrollMemory();
        window.scrollTo(0, 0);

        const hash = window.location.hash;
        if (hash) {
          hashTimer = setTimeout(() => {
            const target = document.querySelector(hash);
            if (target && lenisRef.current) {
              lenisRef.current.scrollTo(target as HTMLElement, {
                offset: -80,
                duration: 1.2,
              });
            }
          }, 350);
        }

        firstRefresh = setTimeout(() => ScrollTrigger.refresh(), 150);
        secondRefresh = setTimeout(() => {
          ScrollTrigger.refresh();
          lenisRef.current?.resize();
        }, 500);
      })
      .catch((error: unknown) => {
        console.error("Failed to restore desktop scroll state.", error);
      });

    return () => {
      cancelled = true;
      if (firstRefresh) clearTimeout(firstRefresh);
      if (secondRefresh) clearTimeout(secondRefresh);
      if (hashTimer) clearTimeout(hashTimer);
    };
  }, [pathname]);

  return <>{children}</>;
}