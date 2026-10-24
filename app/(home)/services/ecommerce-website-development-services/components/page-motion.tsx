"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type EcommercePageMotionProps = {
  children: ReactNode;
};

export default function EcommercePageMotion({
  children,
}: EcommercePageMotionProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const page = pageRef.current;
      if (!page) return;

      const heroCopy = page.querySelectorAll<HTMLElement>("[data-hero-copy]");
      const heroVisual = page.querySelector<HTMLElement>("[data-hero-visual]");

      if (heroCopy.length > 0) {
        gsap.fromTo(
          heroCopy,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
          },
        );
      }

      if (heroVisual) {
        gsap.fromTo(
          heroVisual,
          { opacity: 0, y: 34, rotate: 1.5 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.9,
            delay: 0.12,
            ease: "power3.out",
          },
        );
      }

      const revealItems =
        page.querySelectorAll<HTMLElement>("[data-reveal]");

      revealItems.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    },
    { scope: pageRef },
  );

  return <div ref={pageRef}>{children}</div>;
}
