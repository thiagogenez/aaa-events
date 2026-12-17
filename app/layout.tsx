import type { Metadata } from "next";
import { CROWD_PHOTO } from "@/lib/events";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const description = "Trance nights in London and at ADE, from the team behind AAA Artists.";

// Defaults every page inherits: titles end in "· AAA Events", links resolve against the real
// domain, and a shared link shows a large crowd photo until a page names its own image.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "AAA Events", template: "%s · AAA Events" },
  description,
  alternates: { canonical: "./" },
  openGraph: { siteName: "AAA Events", locale: "en_GB", type: "website", description, images: [CROWD_PHOTO] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
