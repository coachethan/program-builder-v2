import type { Metadata } from "next";

// Keeps the draft out of Google until you are ready. Delete this file when you go live.
export const metadata: Metadata = {
  title: "EGOHLIFT COACHING",
  metadataBase: new URL("https://egohlift.com"),
  openGraph: {
    type: "website",
    url: "https://egohlift.com",
    siteName: "EGOHLIFT COACHING",
    title: "EGOHLIFT COACHING",
    description: "Build and live the best version of you.\n1:1 fitness coaching to achieve your goals.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "EGOHLIFT COACHING" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EGOHLIFT COACHING",
    description: "Build and live the best version of you.\n1:1 fitness coaching to achieve your goals.",
    images: ["/og.jpg"],
  },
  robots: { index: false, follow: false },
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
