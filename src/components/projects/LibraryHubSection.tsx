import Image from "next/image";
import { BookOpen, Package } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { libraries } from "@/config/library.config";

export function LibraryHubSection() {
  return (
    <section>
      <SectionHeading title="Libraries">
        Cache Brain packages for caching, state synchronization, and debugging across JavaScript frameworks.
      </SectionHeading>

      <div className="library-grid">
        {libraries.map((library) => (
          <article key={library.name} className="library-card">
            {library.imgUrl && (
              <div className="library-media">
                <Image src={library.imgUrl} alt={`${library.name} package artwork`} fill sizes="(max-width: 767px) 92vw, 380px" />
              </div>
            )}
            <div className="library-content">
              <p className="meta">{library.version} <span>·</span> {library.status}</p>
              <h2>{library.name}</h2>
              <p>{library.description}</p>
              <ul className="tags" aria-label="Topics">
                {library.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="project-actions">
                {library.npmLink && (
                  <a className="action action-secondary" href={library.npmLink} target="_blank" rel="noopener noreferrer">
                    <Package size={16} aria-hidden="true" /> npm
                  </a>
                )}
                {library.websiteLink && (
                  <a className="action action-secondary" href={library.websiteLink} target="_blank" rel="noopener noreferrer">
                    <BookOpen size={16} aria-hidden="true" /> Docs
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
