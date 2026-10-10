"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
ScrollTrigger.defaults({
  fastScrollEnd: true,
  preventOverlaps: true
});

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    if (typeof window !== "undefined") {
      (window as any).lenis = lenis;
    }

    // Keep ScrollTrigger in sync with every Lenis scroll tick.
    lenis.on("scroll", ScrollTrigger.update);

    // Tell Lenis to recalculate scrollable distance when ScrollTrigger refreshes (e.g. pin spacer added)
    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Initial refresh so pin spacers are accounted for on mount.
    ScrollTrigger.refresh();

    // Debounced ResizeObserver to refresh ScrollTrigger and Lenis when content height updates (e.g. images load).
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const resizeObserver = new ResizeObserver(() => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        lenis.resize();
      }, 150);
    });
    
    resizeObserver.observe(document.body);

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeObserver.disconnect();
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(update);
      lenis.destroy();
      if (typeof window !== "undefined") {
        delete (window as any).lenis;
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Clear ScrollTrigger's scroll memory so it doesn't try to restore stale scroll offsets
    ScrollTrigger.clearScrollMemory();

    // Reset window and lenis scroll position on route change
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }

    // If there is a hash in the URL (e.g. #services), scroll to it smoothly after route components mount
    const hash = window.location.hash;
    let hashTimer: ReturnType<typeof setTimeout> | null = null;
    if (hash) {
      hashTimer = setTimeout(() => {
        const target = document.querySelector(hash);
        if (target && lenisRef.current) {
          lenisRef.current.scrollTo(target as HTMLElement, { offset: -80, duration: 1.2 });
        }
      }, 350);
    }

    // Staged refreshes to ensure all Next.js async route components, layouts and fonts are rendered
    const t1 = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const t2 = setTimeout(() => {
      ScrollTrigger.refresh();
      if (lenisRef.current) lenisRef.current.resize();
    }, 500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      if (hashTimer) clearTimeout(hashTimer);
    };
  }, [pathname]);

  return <>{children}</>;
}