import type { Metadata } from "next";
import "./globals.css";
import "./hero-art.css";
import "./extra.css";
import "./site-refresh.css";
import "./admin.css";
import "./sections.css";
import "./footer.css";

export const metadata: Metadata = {
  title: "Vision Tech Shilpi | Real Estate, Reimagined",
  description:
    "Smart PropTech solutions for a smarter tomorrow, from interactive plot maps to immersive 3D experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
