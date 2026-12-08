"use client";

import { LazyMotion } from "motion/react";
import type { ReactNode } from "react";

const loadFeatures = () =>
  import("motion/react").then(({ domMax }) => domMax);

export default function MotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>;
}
