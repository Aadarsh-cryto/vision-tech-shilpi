import { db } from "@/lib/db";
import { cache } from "react";

export type NavigationLink = { label: string; href: string };

export const defaultNavigation: NavigationLink[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products#solutions" },
  { label: "Case studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const getNavigation = cache(async (): Promise<NavigationLink[]> => {
  try {
    const row = await db.siteSetting.findUnique({ where: { key: "navigation" }, select: { value: true } });
    if (!row || !Array.isArray(row.value)) return defaultNavigation;
    const links = row.value.flatMap((item) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return [];
      const { label, href } = item as Record<string, unknown>;
      if (typeof label !== "string" || typeof href !== "string") return [];
      if (label.length > 40 || !href.startsWith("/") || href.startsWith("//")) return [];
      return [{ label, href }];
    });
    const normalized = links.filter((link) => {
      const path = link.href.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
      const label = link.label.trim().toLowerCase();
      return label !== "solutions" && label !== "projects" && path !== "/solutions" && !path.startsWith("/solutions/") && path !== "/projects" && !path.startsWith("/projects/");
    });
    const productIndex = normalized.findIndex((link) => link.label.trim().toLowerCase() === "products" || link.href.split(/[?#]/, 1)[0].replace(/\/$/, "") === "/products");
    const productLink = { label: "Products", href: "/products#solutions" };
    if (productIndex >= 0) {
      normalized.splice(productIndex, 1, productLink);
      for (let index = normalized.length - 1; index > productIndex; index -= 1) {
        if (normalized[index].label.trim().toLowerCase() === "products" || normalized[index].href.split(/[?#]/, 1)[0].replace(/\/$/, "") === "/products") normalized.splice(index, 1);
      }
    } else {
      const homeIndex = normalized.findIndex((link) => link.href.split(/[?#]/, 1)[0] === "/");
      normalized.splice(homeIndex >= 0 ? homeIndex + 1 : 0, 0, productLink);
    }
    return normalized.slice(0, 12);
  } catch {
    console.warn("Navigation database content was temporarily unavailable; using default navigation.");
    return defaultNavigation;
  }
});
