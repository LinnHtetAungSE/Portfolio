"use client";

import { ChevronUp, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavBrand } from "@/components/header/NavBrand";
import { navMenus } from "@/config/navMenus.config";
import { site } from "@/config/site.config";
import { socials } from "@/config/socialLinks.config";

const footerPages = [
  ...navMenus.filter(({ href }) => href !== "/"),
  { href: "/libraries", text: "Libraries" },
];

export function Footer() {
  const pathname = usePathname();
  const isBurmese = pathname === "/mm" || pathname.startsWith("/mm/");
  const prefix = isBurmese ? "/mm" : "";
  const pages = isBurmese
    ? [{ href: "/about", text: "ကိုယ်ရေးအကျဉ်း" }, { href: "/projects", text: "ပရောဂျက်များ" }, { href: "/experience", text: "အတွေ့အကြုံ" }, { href: "/contact", text: "ဆက်သွယ်ရန်" }, { href: "/libraries", text: "Libraries" }]
    : footerPages;
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <NavBrand href={isBurmese ? "/mm" : "/"} />
            <p>{isBurmese ? "Full-stack Software engineer" : site.role}</p>
          </div>

          <nav aria-labelledby="footer-pages-title">
            <h2 id="footer-pages-title" className="footer-heading">{isBurmese ? "လေ့လာရန်" : "Explore"}</h2>
            <ul className="footer-pages">
              {pages.map(({ href, text }) => (
                <li key={href}><Link href={`${prefix}${href}`} prefetch={false}>{text}</Link></li>
              ))}
            </ul>
          </nav>

          <section className="footer-contact" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className="footer-heading">{isBurmese ? "ဆက်သွယ်ရန်" : "Connect"}</h2>
            <a className="footer-email" href={`mailto:${site.email}`}>
              <Mail size={17} aria-hidden="true" />
              <span>{site.email}</span>
            </a>
            <ul className="footer-socials" aria-label={isBurmese ? "လူမှုကွန်ရက်များ" : "Social profiles"}>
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
          <p><MapPin size={15} aria-hidden="true" /> {isBurmese ? "ချင်းမိုင်၊ ထိုင်းနိုင်ငံ" : "Chiang Mai, Thailand"}</p>
          <a href="#page-top">{isBurmese ? "အပေါ်သို့" : "Back to top"} <ChevronUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
