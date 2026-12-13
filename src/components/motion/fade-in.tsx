"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

type FadeInProps = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Vertical offset in px before the element settles. */
  y?: number;
};

/** Fades and lifts content in once it scrolls into view. Static when reduced motion is on. */
export function FadeIn({ delay = 0, y = 16, children, ...props }: FadeInProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, ease, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
