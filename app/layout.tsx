import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_URL, SUPPORTING_COPY } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Icepath | BUILD WHAT'S NEXT.",
    template: "%s | Icepath",
  },
  description: SUPPORTING_COPY,
  openGraph: {
    title: "Icepath | BUILD WHAT'S NEXT.",
    description: SUPPORTING_COPY,
    url: SITE_URL,
    siteName: "Icepath",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Icepath | BUILD WHAT'S NEXT.",
    description: SUPPORTING_COPY,
  },
};

export const viewport: Viewport = {
  themeColor: "#102b49",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
