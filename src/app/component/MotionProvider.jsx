"use client";
import { MotionConfig } from "motion/react";

// Respects the visitor's "reduce motion" OS setting for every animation on the site.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
