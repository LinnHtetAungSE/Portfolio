import { ChevronUp, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { NavBrand } from "@/components/header/NavBrand";
import { navMenus } from "@/config/navMenus.config";
import { site } from "@/config/site.config";
import { socials } from "@/config/socialLinks.config";

const footerPages = [
  ...navMenus.filter(({ href }) => href !== "/"),
  { href: "/libraries", text: "Libraries" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <NavBrand />
            <p>{site.role}</p>
          </div>

          <nav aria-labelledby="footer-pages-title">
            <h2 id="footer-pages-title" className="footer-heading">Explore</h2>
            <ul className="footer-pages">
              {footerPages.map(({ href, text }) => (
                <li key={href}><Link href={href} prefetch={false}>{text}</Link></li>
              ))}
            </ul>
          </nav>

          <section className="footer-contact" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className="footer-heading">Connect</h2>
            <a className="footer-email" href={`mailto:${site.email}`}>
              <Mail size={17} aria-hidden="true" />
              <span>{site.email}</span>
            </a>
            <ul className="footer-socials" aria-label="Social profiles">
              {socials.map(({ name, url, icon: Icon }) => (
                <li key={name}>
                  <a href={url} aria-label={name}>
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="footer-bottom">
          <p><MapPin size={15} aria-hidden="true" /> Chiang Mai, Thailand</p>
          <a href="#page-top">Back to top <ChevronUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
