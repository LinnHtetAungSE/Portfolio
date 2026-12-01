import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="page-heading">
      <Reveal>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </Reveal>
    </header>
  );
}
