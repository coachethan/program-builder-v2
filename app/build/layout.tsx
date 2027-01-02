import type { Metadata } from "next";

const D = "DIY Program Builder\n30sec to design your very own program + tracker.";

export const metadata: Metadata = {
  title: "EGOHLIFT COACHING",
  description: D,
  openGraph: { type: "website", siteName: "EGOHLIFT COACHING", title: "EGOHLIFT COACHING", description: D },
  twitter: { card: "summary", title: "EGOHLIFT COACHING", description: D },
};

export default function BuildLayout({ children }: { children: React.ReactNode }) {
  return children;
}
