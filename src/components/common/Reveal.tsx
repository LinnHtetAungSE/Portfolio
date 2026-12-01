"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className, delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        animation = element.animate(
          [{ opacity: 0.58, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 420, delay: delay * 1000, easing: "ease-out" },
        );
      }
    }, { threshold: 0.16 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
}
