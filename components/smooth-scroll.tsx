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

    // Tell ScrollTrigger to use Lenis for scroll position so pinned
    // sections are driven by Lenis's virtualscroll, not native scroll.
    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    // Keep ScrollTrigger in sync with every Lenis scroll tick.
    lenis.on("scroll", ScrollTrigger.update);

    // When ScrollTrigger refreshes (e.g. after a pin spacer is added),
    // tell Lenis to recalculate scrollable distance.
    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Initial refresh so pin spacers are accounted for on mount.
    ScrollTrigger.refresh();

    // Create a ResizeObserver to refresh ScrollTrigger and Lenis when the body size changes (e.g., when images load).
    // This fixes the issue where the page gets stuck and cannot be scrolled to the bottom.
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
      lenis.resize();
    });
    
    resizeObserver.observe(document.body);

    return () => {
      resizeObserver.disconnect();
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      
      // Delay ScrollTrigger refresh to allow Next.js route components to finish mounting
      const timeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);

      return () => clearTimeout(timeout);
    }
  }, [pathname]);

  return <>{children}</>;
}