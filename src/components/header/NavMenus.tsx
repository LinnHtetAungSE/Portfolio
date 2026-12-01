"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navMenus } from "@/config/navMenus.config";

export function NavMenu({ setCloseNavbar }: { setCloseNavbar: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="nav-links">
      {navMenus.map((menu) => (
        <li key={menu.href}>
          <Link
            href={menu.href}
            prefetch={false}
            onClick={setCloseNavbar}
            aria-current={pathname === menu.href ? "page" : undefined}
            data-active={pathname === menu.href || pathname.startsWith(`${menu.href}/`) ? true : undefined}
          >
            {menu.text}
          </Link>
        </li>
      ))}
    </ul>
  );
}
