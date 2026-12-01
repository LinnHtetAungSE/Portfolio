"use client";

import { useState, type ReactNode } from "react";
import type { ProjectCategory } from "@/type";

const filters = ["All", "ERP", "Case Studies"] as const;
type Filter = typeof filters[number];

export function ProjectFilters({ items }: { items: { slug: string; categories: ProjectCategory[]; card: ReactNode }[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const count = items.filter(({ categories }) => filter === "All" || categories.includes(filter)).length;

  return (
    <>
      <div className="project-filter-bar">
        <div className="segmented-control" role="group" aria-label="Filter projects">
          {filters.map((label) => (
            <button type="button" key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>{label}</button>
          ))}
        </div>
        <p className="meta" role="status">{count} {count === 1 ? "project" : "projects"}</p>
      </div>
      <ul className="project-grid">
        {items.map(({ slug, categories, card }) => (
          <li key={slug} hidden={filter !== "All" && !categories.includes(filter)}>{card}</li>
        ))}
      </ul>
    </>
  );
}
