"use client";

import type { RefObject } from "react";
import { useDesktopGsap } from "@/components/use-desktop-gsap";

type Animation = "clients" | "partners" | "team" | "testimonials";

const teamSlots = [
  {
    className: "left-[5%] top-[10%] w-[220px] lg:w-[300px] xl:w-[340px]",
    rotate: -5,
    dir: { x: -180, y: -120 },
    float: { x: -45, y: -35, rotate: -8 },
  },
  {
    className: "right-[6%] top-[9%] w-[220px] lg:w-[300px] xl:w-[340px]",
    rotate: 5,
    dir: { x: 180, y: -120 },
    float: { x: 55, y: -20, rotate: 8 },
  },
  {
    className: "bottom-[7%] right-[24%] w-[230px] lg:w-[310px] xl:w-[350px]",
    rotate: -3,
    dir: { x: -180, y: 140 },
    float: { x: -30, y: 35, rotate: 6 },
  },
  {
    className: "bottom-[7%] left-[27%] w-[230px] lg:w-[310px] xl:w-[350px]",
    rotate: 3,
    dir: { x: 180, y: 140 },
    float: { x: 35, y: 45, rotate: -6 },
  },
];

export default function DesktopHomeSectionAnimations({
  animation,
  animationVersion = 0,
  sectionRef,
}: {
  animation: Animation;
  animationVersion?: number;
  sectionRef: RefObject<HTMLElement | null>;
}) {
  useDesktopGsap(
    (gsap, ScrollTrigger) => {
      const section = sectionRef.current;
      if (!section) return;

      if (animation === "clients") {
        const label = section.querySelector(".clients-label");
        const heading = section.querySelector(".clients-heading");
        const paragraph = section.querySelector(".clients-paragraph");
        const marquee = section.querySelector(".clients-marquee");

        if (heading) {
          const words = heading.textContent?.trim().split(" ") ?? [];
          heading.innerHTML = words
            .map((word, index) => {
              const gradient =
                index === words.length - 1
                  ? " bg-gradient-to-r from-[#E7325C] to-[#EF8030] bg-clip-text text-transparent"
                  : "";
              return `<span class="clients-word-mask inline-block overflow-hidden align-top pb-[0.15em] -mb-[0.15em]"><span class="clients-word inline-block${gradient}">${word}</span></span>`;
            })
            .join(" ");
        }

        const media = gsap.matchMedia();
        media.add("(min-width: 768px)", () => {
          if (!label || !heading || !paragraph || !marquee) return;
          const words = heading.querySelectorAll(".clients-word");
          gsap.set(label, { y: 30, opacity: 0 });
          gsap.set(words, { yPercent: 110, opacity: 0 });
          gsap.set(paragraph, { y: 40, opacity: 0 });
          gsap.set(marquee, { y: 60, opacity: 0 });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "top 25%",
              scrub: 1,
            },
          });
          timeline.to(label, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 0);
          timeline.to(words, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power4.out" }, 0.1);
          timeline.to(paragraph, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.55);
          timeline.to(marquee, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.7);
        });

        return () => media.revert();
      }

      if (animation === "partners") {
        const label = section.querySelector(".partners-label");
        const heading = section.querySelector(".partners-heading");
        const description = section.querySelector(".partners-description");
        const items = section.querySelectorAll(".partner-item");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        if (label) {
          timeline.fromTo(label, { y: 20, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          });
        }
        if (heading) {
          timeline.fromTo(heading, { y: 100, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }, {
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power4.out",
          }, "-=0.3");
        }
        if (description) {
          timeline.fromTo(description, { y: 30, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
          }, "-=0.5");
        }
        if (items.length) {
          timeline.fromTo(items, { y: 45, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          }, "-=0.25");
        }
        return;
      }

      if (animation === "team") {
        const media = gsap.matchMedia();
        media.add("(min-width: 768px)", () => {
          const eyebrow = section.querySelector<HTMLElement>(".team-eyebrow");
          const heading = section.querySelector<HTMLElement>(".team-heading");
          if (!eyebrow || !heading) return;

          const cards = Array.from(
            section.querySelectorAll<HTMLElement>(".team-card"),
          );
          const batchIndices = [
            ...new Set(cards.map((card) => Number(card.dataset.batch))),
          ];
          const scrollPerBatch = 2200;
          const introScroll = 1300;
          const totalScroll = introScroll + batchIndices.length * scrollPerBatch;
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: `+=${totalScroll}`,
              pin: true,
              scrub: 1.2,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          gsap.set(eyebrow, { opacity: 0, y: 20 });
          gsap.set(heading, { opacity: 1, scale: 0.92 });
          timeline.to(eyebrow, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
          timeline.to(heading, { opacity: 1, scale: 1, duration: 1, ease: "power4.out" }, "-=0.4");
          gsap.set(cards, { opacity: 0, scale: 0.8, filter: "blur(12px)" });

          batchIndices.forEach((batchIndex) => {
            const batchCards = teamSlots.map((_, slotIndex) =>
              section.querySelector<HTMLElement>(
                `.team-card[data-batch="${batchIndex}"][data-slot="${slotIndex}"]`,
              ),
            );

            batchCards.forEach((card, index) => {
              if (!card) return;
              const slot = teamSlots[index];
              const image = card.querySelector<HTMLElement>(".team-image");
              const info = card.querySelector<HTMLElement>(".team-info");
              gsap.set(card, {
                x: slot.dir.x,
                y: slot.dir.y,
                rotate: slot.rotate,
              });
              gsap.set(image, { scale: 1.15 });
              gsap.set(info, { opacity: 0, y: 15 });
              timeline.to(card, {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                rotate: slot.rotate,
                duration: 1.1,
                ease: "power4.out",
              }, index === 0 ? "+=0.1" : "-=0.45");
              timeline.to(image, { scale: 1, duration: 1.2, ease: "power3.out" }, "<");
              timeline.to(info, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.5");
            });

            batchCards.forEach((card, index) => {
              if (!card) return;
              const float = teamSlots[index].float;
              timeline.to(card, {
                x: float.x,
                y: float.y,
                rotate: float.rotate,
                duration: 1.4,
                ease: "sine.inOut",
              }, index === 0 ? "+=0.2" : "<");
            });

            if (batchIndex < batchIndices.length - 1) {
              batchCards.forEach((card, index) => {
                if (!card) return;
                timeline.to(card, {
                  opacity: 0,
                  scale: 0.8,
                  filter: "blur(12px)",
                  duration: 0.8,
                  ease: "power2.in",
                }, index === 0 ? "+=0.3" : "<");
              });
            } else {
              timeline.to({}, { duration: 1 });
            }
          });

          window.setTimeout(() => ScrollTrigger.refresh(), 100);
        });
        return () => media.revert();
      }

      if (animation === "testimonials") {
        const headingWords = section.querySelectorAll<HTMLElement>(
          ".testimonial-heading-word",
        );
        const headingLabel = section.querySelector<HTMLElement>(
          ".testimonial-heading-label",
        );

        if (headingWords.length) {
          gsap.set(headingWords, { yPercent: 115, opacity: 0 });
          if (headingLabel) gsap.set(headingLabel, { y: 20, opacity: 0 });

          const headingTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          });
          if (headingLabel) {
            headingTimeline.to(headingLabel, {
              y: 0,
              opacity: 1,
              duration: 0.5,
              ease: "power3.out",
            });
          }
          headingTimeline.to(headingWords, {
            yPercent: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.08,
            ease: "power4.out",
          }, headingLabel ? "-=0.2" : 0);
        }

        gsap.utils.toArray<HTMLElement>(".testimonial-card").forEach((card) => {
          const words = card.querySelectorAll<HTMLElement>(".testimonial-word");
          const person = card.querySelector<HTMLElement>(".testimonial-person");
          const meta = card.querySelector<HTMLElement>(".testimonial-meta");
          const number = card.querySelector<HTMLElement>(".testimonial-number");
          const line = card.querySelector<HTMLElement>(".testimonial-line");
          gsap.set(words, { y: 28, opacity: 0, filter: "blur(5px)" });
          if (person) gsap.set(person, { y: 20, opacity: 0 });
          if (meta) gsap.set(meta, { opacity: 0 });
          if (number) gsap.set(number, { y: 16, opacity: 0 });
          if (line) gsap.set(line, { scaleX: 0, opacity: 0, transformOrigin: "left" });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });
          if (line) {
            timeline.to(line, { scaleX: 1, opacity: 1, duration: 0.8, ease: "power3.out" });
          }
          if (number) {
            timeline.to(number, {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
            }, line ? "-=0.5" : 0);
          }
          timeline.to(words, {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.55,
            stagger: 0.022,
            ease: "power4.out",
          }, "-=0.25");
          if (person) {
            timeline.to(person, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }, "-=0.3");
          }
          if (meta) {
            timeline.to(meta, { opacity: 1, duration: 0.3, ease: "power3.out" }, "-=0.25");
          }
        });
      }
    },
    sectionRef,
    [animation, animationVersion],
  );

  return null;
}
