"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ServicePageMotion({
  children,
}: {
  children: ReactNode;
}) {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const page = pageRef.current;
      if (!page) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = page.querySelectorAll<HTMLElement>("[data-hero-item]");
        const heroVisual = page.querySelector<HTMLElement>(
          "[data-hero-visual]",
        );

        gsap.fromTo(
          heroItems,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
          },
        );

        if (heroVisual) {
          gsap.fromTo(
            heroVisual,
            { opacity: 0, y: 24, scale: 0.985 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: 0.1,
              ease: "power3.out",
            },
          );
        }

        page
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((element) => {
            gsap.fromTo(
              element,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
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
              { opacity: 0, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.06,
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
