"use client";

import { motion, useAnimate, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, className, delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={scope}
      className={className}
      viewport={{ once: true, amount: 0.16 }}
      onViewportEnter={() => {
        if (!reducedMotion && scope.current) {
          void animate(scope.current, { opacity: [0.58, 1], y: [14, 0] }, { duration: 0.42, delay, ease: "easeOut" });
        }
      }}
    >
      {children}
    </motion.div>
  );
}
