import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Denim Night 2026 | Unique Insurance Ltd",
  description: "Celebrating success in one night. Be you and own the night.",
  themeColor: "#0f4f26",
  openGraph: {
    title: "Denim Night 2026",
    description: "Unique Insurance Ltd End-of-Year Celebration · 18 December 2026",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
