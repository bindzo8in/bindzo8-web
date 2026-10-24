"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type DV360PageMotionProps = {
  children: ReactNode;
};

export default function DV360PageMotion({
  children,
}: DV360PageMotionProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const page = pageRef.current;
      if (!page) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = page.querySelectorAll<HTMLElement>(
          "[data-hero-item]",
        );
        const heroVisual = page.querySelector<HTMLElement>(
          "[data-hero-visual]",
        );

        const heroTimeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        heroTimeline.fromTo(
          heroItems,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
          },
        );

        if (heroVisual) {
          heroTimeline.fromTo(
            heroVisual,
            { opacity: 0, y: 28, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
            },
            "-=0.45",
          );
        }

        page
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((element) => {
            gsap.fromTo(
              element,
              { opacity: 0, y: 22 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          });

        page
          .querySelectorAll<HTMLElement>("[data-reveal-group]")
          .forEach((group) => {
            const items = Array.from(group.children).filter(
              (item): item is HTMLElement => item instanceof HTMLElement,
            );

            if (!items.length) return;

            gsap.fromTo(
              items,
              { opacity: 0, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                stagger: 0.07,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: group,
                  start: "top 84%",
                  once: true,
                },
              },
            );
          });
      });

      return () => media.revert();
    },
    { scope: pageRef },
  );

  return <div ref={pageRef}>{children}</div>;
}
