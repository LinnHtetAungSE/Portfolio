import { pageMetadata } from "@/config/site.config";
import { LibraryHubSection } from "@/components/projects/LibraryHubSection";

export const metadata = pageMetadata("/libraries", "Open-Source JavaScript Cache Libraries", "Explore Lin Htet Aung’s Cache Brain modules for JavaScript, React, Vue, and cache debugging.");

export default function Page() {
  return (
    <main id="main-content" className="page-shell">
      <LibraryHubSection />
    </main>
  );
}
