import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { LEGAL_NAME, SITE_URL, SUPPORTING, publicContactEmail } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Icepath builds websites from $1,500, local visibility for $349 a month, and website care for $149 a month for service businesses in the United States.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Icepath | Websites and local visibility",
    template: "%s | Icepath",
  },
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Icepath",
    description: SUPPORTING,
    url: SITE_URL,
    siteName: "Icepath",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Icepath",
    description: SUPPORTING,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const email = publicContactEmail();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Icepath",
    legalName: LEGAL_NAME,
    url: SITE_URL,
    description: DESCRIPTION,
    areaServed: { "@type": "Country", name: "United States" },
    ...(email ? { email } : {}),
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <JsonLd data={organization} />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
