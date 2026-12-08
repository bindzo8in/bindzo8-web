"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
  type RefObject,
} from "react";

type Animation = "clients" | "partners" | "team" | "testimonials";

type DesktopAnimationProps = {
  animation: Animation;
  animationVersion?: number;
  sectionRef: RefObject<HTMLElement | null>;
};

export default function AnimatedHomeSection({
  animation,
  animationVersion,
  id,
  className,
  children,
}: {
  animation: Animation;
  animationVersion?: number;
  id: string;
  className: string;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [DesktopAnimations, setDesktopAnimations] =
    useState<ComponentType<DesktopAnimationProps> | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    let cancelled = false;
    let loading = false;
    let observer: IntersectionObserver | undefined;

    const loadAnimations = async () => {
      if (!desktop.matches || loading) return;
      loading = true;

      try {
        const animationModule = await import(
          "./animated-home-section-desktop"
        );
        if (!cancelled && desktop.matches) {
          setDesktopAnimations(() => animationModule.default);
        }
      } catch (error) {
        console.error("Failed to load desktop section animations.", error);
      } finally {
        loading = false;
      }
    };

    const observeSection = () => {
      if (!desktop.matches) return;

      const section = sectionRef.current;
      if (!section || !("IntersectionObserver" in window)) {
        void loadAnimations();
        return;
      }

      observer?.disconnect();
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          observer = undefined;
          void loadAnimations();
        },
        { rootMargin: "400px 0px" },
      );
      observer.observe(section);
    };

    const handleBreakpointChange = () => {
      if (desktop.matches) {
        observeSection();
      } else {
        observer?.disconnect();
        observer = undefined;
        setDesktopAnimations(null);
      }
    };

    desktop.addEventListener("change", handleBreakpointChange);
    observeSection();

    return () => {
      cancelled = true;
      observer?.disconnect();
      desktop.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  return (
    <section ref={sectionRef} id={id} className={className}>
      {children}
      {DesktopAnimations && (
        <DesktopAnimations
          animation={animation}
          animationVersion={animationVersion}
          sectionRef={sectionRef}
        />
      )}
    </section>
  );
}
