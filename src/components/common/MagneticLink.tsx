"use client";

import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import Link from "next/link";
import type { ReactNode } from "react";

export function MagneticLink({ href, children }: { href: string; children: ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 23 });
  const springY = useSpring(y, { stiffness: 320, damping: 23 });
  const reducedMotion = useReducedMotion();

  return (
    <m.span
      className="magnetic-target"
      onPointerMove={(event) => {
        if (reducedMotion || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.14);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.2);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      <m.span style={{ x: springX, y: springY }}>
        <Link className="action action-primary" href={href}>{children}</Link>
      </m.span>
    </m.span>
  );
}
