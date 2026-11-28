import { db } from "@/lib/db";
import { cache } from "react";

export const defaultHomeContent = {
  heroEyebrow: "THE FUTURE OF PROPERTY IS HERE",
  heroTitle: "Transforming Real Estate Through",
  heroAccent: "Technology",
  heroDescription: "Smart PropTech solutions for a smarter tomorrow—from 2D maps to 3D experiences and beyond.",
  primaryCtaLabel: "Explore products",
  primaryCtaHref: "/products#solutions",
  secondaryCtaLabel: "Discover our work",
  secondaryCtaHref: "/case-studies",
  solutionsEyebrow: "BUILT AROUND YOUR VISION",
  solutionsTitle: "A smarter way to",
  solutionsAccent: "shape what’s next.",
  solutionsDescription: "From the first plot plan to the final walkthrough, we bring property and possibility together with technology that feels effortless.",
  statementTitle: "We make complex spaces",
  statementAccent: "feel simple.",
  contactEyebrow: "HAVE A PLACE IN MIND?",
  contactTitle: "Let’s make room",
  contactAccent: "for what’s possible.",
  footerTagline: "Spaces with more possibility.",
  whyEyebrow: "WHY WORK WITH US",
  whyTitle: "Designed around real property journeys.",
  whyDescription: "We connect clear property information with digital tools that help teams and customers move forward.",
  whyPointOne: "Experience-first design",
  whyPointTwo: "Connected customer tools",
  whyPointThree: "Practical technology",
  innovationEyebrow: "TECHNOLOGY & INNOVATION",
  innovationTitle: "Digital experiences that bring real estate to life.",
  innovationDescription: "From interactive plot layouts and immersive 3D visualizations to modern property websites, we turn complex property information into clear, engaging digital experiences. Help buyers explore properties with greater confidence, understand project layouts more easily, and connect with the right information before they visit.",
  securityEyebrow: "SECURITY & RELIABILITY",
  securityTitle: "Built on trust. Designed for reliability. Ready for real-world demands.",
  securityDescription: "Real estate technology should do more than look impressive—it should work reliably behind the scenes. We focus on protected administration, validated inputs, server-side authorization, and responsible data handling to support secure and dependable digital experiences. Every detail matters when managing property information, customer enquiries, and business workflows.",
};

export type HomeContent = typeof defaultHomeContent;

export const getHomeContent = cache(async (): Promise<HomeContent> => {
  const saved = await db.siteSetting.findUnique({ where: { key: "homepage" }, select: { value: true } }).catch((error: unknown) => {
    console.warn("Homepage settings database content was temporarily unavailable; using defaults.", error);
    return null;
  });
  if (!saved || !saved.value || typeof saved.value !== "object" || Array.isArray(saved.value)) return defaultHomeContent;
  const data = saved.value as Record<string, unknown>;
  const result = { ...defaultHomeContent };
  for (const key of Object.keys(result) as Array<keyof HomeContent>) {
    const value = data[key];
    if (typeof value === "string" && value.length <= 600) result[key] = value;
  }
  const legacyDefaultCopy: Partial<Record<keyof HomeContent, string>> = {
    innovationTitle: "Digital experiences that make space easier to see.",
    innovationDescription: "Interactive maps and immersive visualization help people understand a place before they arrive.",
    securityTitle: "Built with care for the details that matter.",
    securityDescription: "Protected administration, careful data handling, and server-side content controls are part of the foundation.",
  };
  for (const key of Object.keys(legacyDefaultCopy) as Array<keyof HomeContent>) {
    if (result[key] === legacyDefaultCopy[key]) result[key] = defaultHomeContent[key];
  }
  for (const key of ["primaryCtaHref", "secondaryCtaHref"] as const) {
    if (!result[key].startsWith("/") || result[key].startsWith("//")) result[key] = defaultHomeContent[key];
  }
  if (/^\/solutions(?:#.*)?$/.test(result.primaryCtaHref)) result.primaryCtaHref = "/products#solutions";
  if (/^\/projects(?:#.*)?$/.test(result.secondaryCtaHref)) result.secondaryCtaHref = "/case-studies";
  return result;
});
