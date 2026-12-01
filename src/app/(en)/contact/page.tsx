import { ContactSection } from "@/components/contact/ContactSection";
import { pageMetadata } from "@/config/site.config";

export const metadata = pageMetadata("/contact", "Contact a Full-Stack Developer in Chiang Mai", "Contact Lin Htet Aung about full-stack web development, ERP projects, software engineering roles, and collaborations.");

export default function ContactPage() {
  return <main id="main-content" className="page-shell"><ContactSection /></main>;
}
