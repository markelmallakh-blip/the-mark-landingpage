"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Global safety net: with `reducedMotion="user"`, Framer skips transform-based
 * animations for anyone who has asked for less movement and keeps opacity, so
 * content still appears. Scroll-linked values aren't animations, so those are
 * clamped individually where they're defined.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
