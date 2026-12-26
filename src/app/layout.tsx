import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Tan Media | Websites, AI Automation and Digital Systems", template: "%s | Tan Media" },
  description: "Tan Media builds websites, AI automation and connected business systems that help businesses operate better, attract customers and grow.",
  openGraph: { siteName: "Tan Media", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/mark.svg" },
};
export const viewport: Viewport = { themeColor: "#1954D1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
