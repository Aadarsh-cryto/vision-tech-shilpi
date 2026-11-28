"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { NavigationLink } from "@/lib/site-navigation";

export function SiteNavigation({ links }: { links: NavigationLink[] }) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className={`site-nav${open ? " is-open" : ""}`} id="primary-site-nav" aria-label="Main navigation">
        {links.map((link) => {
          const hrefPath = link.href.split(/[?#]/, 1)[0];
          const active = hrefPath === "/" ? pathname === "/" : pathname === hrefPath || pathname.startsWith(`${hrefPath}/`);
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className="site-nav-link"
              href={link.href}
              key={`${link.href}-${link.label}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <button
        aria-controls="primary-site-nav"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="site-nav-toggle"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <span className="site-nav-toggle-label">{open ? "Close" : "Menu"}</span>
        <span className="site-nav-toggle-icon" aria-hidden="true"><i /><i /><i /></span>
      </button>
    </>
  );
}
