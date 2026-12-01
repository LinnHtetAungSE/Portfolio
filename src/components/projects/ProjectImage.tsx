import Image from "next/image";
import { Parallax } from "@/components/common/Parallax";
import type { FeaturedProject } from "@/type";

export function ProjectImage({ project }: { project: FeaturedProject }) {
  return (
    <div className="project-media">
      <Parallax className="project-image-layer" distance={10}>
        <Image
          src={project.imgUrl}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 767px) 92vw, (max-width: 1200px) 55vw, 720px"
        />
      </Parallax>
    </div>
  );
}
