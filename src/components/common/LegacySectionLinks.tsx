"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const sectionRoutes: Record<string, string> = {
  "#projects": "/projects",
  "#tech-stack": "/about#stack",
  "#experience": "/experience",
  "#libraries": "/libraries",
  "#contact": "/contact",
};

export function LegacySectionLinks() {
  const router = useRouter();

  useEffect(() => {
    const route = sectionRoutes[window.location.hash];
    if (route) router.replace(route);
  }, [router]);

  return null;
}
