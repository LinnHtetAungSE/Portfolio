"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { navMenus } from "@/config/navMenus.config";

export function NavMenu({ setCloseNavbar, isBurmese = false }: { setCloseNavbar: () => void; isBurmese?: boolean }) {
  const pathname = usePathname();
  const prefix = isBurmese ? "/mm" : "";
  const items = isBurmese
    ? [{ text: "ပင်မစာမျက်နှာ", href: "/" }, { text: "ကိုယ်ရေးအကျဉ်း", href: "/about" }, { text: "ပရောဂျက်များ", href: "/projects" }, { text: "အတွေ့အကြုံ", href: "/experience" }, { text: "ဆက်သွယ်ရန်", href: "/contact" }]
    : navMenus;
  const routePath = isBurmese ? (pathname.slice(3) || "/") : pathname;
  const hasTranslation = ["/", "/about", "/projects", "/experience", "/contact", "/libraries"].includes(routePath) || routePath.startsWith("/projects/");
  const alternatePath = hasTranslation ? (isBurmese ? routePath : `/mm${routePath === "/" ? "" : routePath}`) : (isBurmese ? "/" : "/mm");

  return (
    <ul className="nav-links">
      {items.map((menu) => (
        <li key={menu.href}>
          <Link
            href={isBurmese && menu.href === "/" ? "/mm" : `${prefix}${menu.href}`}
            prefetch={false}
            onClick={setCloseNavbar}
            aria-current={pathname === `${prefix}${menu.href}` || (isBurmese && menu.href === "/" && pathname === "/mm") ? "page" : undefined}
            data-active={pathname === `${prefix}${menu.href}` || pathname.startsWith(`${prefix}${menu.href}/`) ? true : undefined}
          >
            {menu.text}
          </Link>
        </li>
      ))}
      <li><Link className="language-switch" href={alternatePath} hrefLang={isBurmese ? "en" : "my"} aria-label={isBurmese ? "Switch language to English" : "မြန်မာဘာသာသို့ ပြောင်းရန်"} onClick={setCloseNavbar}><Languages size={16} aria-hidden="true" /><span>{isBurmese ? "English" : "မြန်မာဘာသာ"}</span></Link></li>
    </ul>
  );
}
