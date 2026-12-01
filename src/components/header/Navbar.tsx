"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavBrand } from "./NavBrand";
import { NavMenu } from "./NavMenus";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Main navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }
    }}>
      <NavBrand />
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="main-menu"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <div id="main-menu" className={isOpen ? "nav-menu nav-menu-open" : "nav-menu"}>
        <NavMenu setCloseNavbar={() => setIsOpen(false)} />
      </div>
    </nav>
  );
}
