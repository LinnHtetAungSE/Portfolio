"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function Parallax({
  children,
  distance,
  className,
  hero = false,
}: {
  children: ReactNode;
  distance: number;
  className?: string;
  hero?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: hero ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [hero ? 0 : -distance, distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div className="parallax-layer" style={{ y: reducedMotion ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}
