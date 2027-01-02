import type { Metadata } from "next";
import "./free.css";

export const metadata: Metadata = {
  description: "Get your free 8-week muscle-building program, built for you by EGOHLIFT COACHING.",
  metadataBase: new URL("https://egohlift.com"),
  openGraph: {
    type: "website",
    siteName: "EGOHLIFT COACHING",
    title: "EGOHLIFT COACHING",
    description: "Get your free 8-week muscle-building program, built for you by EGOHLIFT COACHING.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "EGOHLIFT COACHING" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EGOHLIFT COACHING",
    description: "Get your free 8-week muscle-building program, built for you by EGOHLIFT COACHING.",
    images: ["/og.jpg"],
  },
};

export default function FreeLayout({ children }: { children: React.ReactNode }) {
  return <div className="fp">{children}</div>;
}
