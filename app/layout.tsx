import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AAA Events",
  description: "Trance nights in London and at ADE, from the team behind AAA Artists.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
