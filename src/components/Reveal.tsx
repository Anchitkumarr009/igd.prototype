"use client";

import { motion } from "framer-motion";

/**
 * Entrance animation used by the sections below the hero. Timings are copied from the original's
 * Framer Motion props (opacity 0 -> 1 with a y offset, 0.8-1.2s).
 * `inView` = animate when scrolled into view once (original `whileInView`); otherwise animate on mount.
 */
export function Reveal({
  children,
  className,
  y = 30,
  duration = 0.8,
  delay = 0,
  inView = false,
  hoverY,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  delay?: number;
  inView?: boolean;
  hoverY?: number;
}) {
  const target = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(inView ? { whileInView: target, viewport: { once: true } } : { animate: target })}
      {...(hoverY !== undefined ? { whileHover: { y: hoverY } } : {})}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
}
