import type { Metadata } from "next";

// Keeps the draft out of Google until you are ready. Delete this file when you go live.
export const metadata: Metadata = {
  title: "EGOHLIFT COACHING | Online Personal Coaching",
  metadataBase: new URL("https://egohlift.com"),
  openGraph: {
    type: "website",
    url: "https://egohlift.com",
    siteName: "EGOHLIFT COACHING",
    title: "EGOHLIFT COACHING | Online Personal Coaching",
    description: "Build and live the best version of you. Personal online coaching with a 60-day money-back guarantee.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "EGOHLIFT COACHING" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EGOHLIFT COACHING | Online Personal Coaching",
    description: "Build and live the best version of you. Personal online coaching with a 60-day money-back guarantee.",
    images: ["/og.jpg"],
  },
  robots: { index: false, follow: false },
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
