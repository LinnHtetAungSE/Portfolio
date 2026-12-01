"use client";

import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import type { ReactNode } from "react";

export function ProjectTilt({ children }: { children: ReactNode }) {
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 240, damping: 24 });
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="tilt-target"
      onPointerMove={(event) => {
        if (reducedMotion || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        tiltX.set((0.5 - (event.clientY - rect.top) / rect.height) * 5);
        tiltY.set(((event.clientX - rect.left) / rect.width - 0.5) * 5);
      }}
      onPointerLeave={() => { tiltX.set(0); tiltY.set(0); }}
    >
      <m.div className="tilt-content" style={{ rotateX, rotateY }}>{children}</m.div>
    </div>
  );
}
