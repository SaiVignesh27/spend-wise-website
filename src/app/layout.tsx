import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { site, absoluteUrl } from "@/lib/site";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline} Personal expense tracker and budget app`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "expense tracker",
    "budget app",
    "personal finance India",
    "track expenses in rupees",
    "UPI expense tracker",
    "monthly budget planner",
    "SpendWise",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B7A5E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#F6F8FA] text-[#101828]">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: site.name,
            description: site.description,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Android, Web",
            offers: { "@type": "Offer", price: "0", priceCurrency: site.currency },
            url: absoluteUrl("/"),
            image: absoluteUrl("/logo.png"),
          }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
