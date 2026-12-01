import { Info, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { socials } from "@/config/socialLinks.config";
import { site } from "@/config/site.config";
import { CopyEmail } from "./CopyEmail";

export function ContactSection() {
  return (
    <section>
      <SectionHeading title="Get in touch">
        Have a product to build or a workflow to simplify? Tell me a little about it.
      </SectionHeading>
      <div className="contact-grid">
        <section className="surface contact-notice" aria-labelledby="contact-notice-title">
          <Info size={24} aria-hidden="true" />
          <h2 id="contact-notice-title">Message form unavailable</h2>
          <p>Please use the contact details on this page to reach me by email, phone, or social media.</p>
          <a className="action action-primary" href={`mailto:${site.email}`}>
            <Mail size={17} aria-hidden="true" /> Email me
          </a>
        </section>
        <section className="surface contact-details" aria-labelledby="contact-details-title">
          <p className="availability"><span aria-hidden="true" /> Open to project inquiries</p>
          <h2 id="contact-details-title">Contact details</h2>
          <div className="direct-email">
            <a href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" /> {site.email}</a>
            <CopyEmail email={site.email} />
          </div>
          <a href="tel:0985212787"><Phone size={18} aria-hidden="true" /> 098-521-2787</a>
          <p><MapPin size={18} aria-hidden="true" /> Chiang Mai, Thailand</p>
          <ul className="social-links">
            {socials.map(({ name, url, icon: Icon }) => (
              <li key={name}><a className="text-link" href={url} target="_blank" rel="noopener noreferrer"><Icon size={17} aria-hidden="true" /> {name}</a></li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
