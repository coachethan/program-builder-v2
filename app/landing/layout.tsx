import type { Metadata } from "next";

// Keeps the draft out of Google until you are ready. Delete this file when you go live.
export const metadata: Metadata = {
  title: "EGOHLIFT COACHING",
  robots: { index: false, follow: false },
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
