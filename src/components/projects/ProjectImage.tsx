import Image from "next/image";
import { Parallax } from "@/components/common/Parallax";
import type { FeaturedProject } from "@/type";

const gridSizes = "(max-width: 540px) calc(100vw - 54px), (max-width: 767px) calc(50vw - 45px), (max-width: 950px) calc(50vw - 61px), (max-width: 1244px) calc(33.33vw - 53px), 362px";
const detailSizes = "(max-width: 767px) calc(100vw - 34px), (max-width: 1244px) calc(68vw - 57px), 793px";

export function ProjectImage({ project, detail = false, aboveFold = detail }: {
  project: FeaturedProject;
  detail?: boolean;
  aboveFold?: boolean;
}) {
  return (
    <div className="project-media">
      <Parallax className="project-image-layer" distance={10}>
        <Image
          src={project.imgUrl}
          alt={project.imageAlt}
          fill
          sizes={detail ? detailSizes : gridSizes}
          loading={aboveFold ? "eager" : "lazy"}
          fetchPriority={aboveFold ? "high" : undefined}
        />
      </Parallax>
    </div>
  );
}
