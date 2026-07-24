import type { Metadata } from "next";
import { Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ParallaxBlob } from "@/components/motion";
import { brand } from "@/lib/data";
import { siteUrl } from "@/lib/utils";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "sumeXsa | AI Marketing Expert in Kathmandu",
    template: "%s | sumeXsa"
  },
  description: "sumeXsa helps businesses grow faster with AI-powered SEO, Meta Ads, automation, funnels, and marketing consulting by Suman KC.",
  keywords: ["AI marketing expert Nepal", "SEO consultant Kathmandu", "Meta Ads consultant", "sumeXsa", "Suman KC"],
  authors: [{ name: brand.owner }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "sumeXsa | AI Marketing Expert & Marketing Consultant",
    description: "Premium AI marketing consulting for SEO, Meta Ads, automation, and growth strategy.",
    url: siteUrl,
    siteName: "sumeXsa",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "sumeXsa | AI Marketing Expert",
    description: "Grow faster with AI-powered marketing strategies by Suman KC."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    founder: brand.owner,
    email: brand.email,
    telephone: brand.phone,
    address: brand.location,
    url: siteUrl,
    areaServed: ["Nepal", "Global"],
    serviceType: ["AI Marketing", "SEO Optimization", "Meta Ads", "Marketing Consultation"]
  };

  return (
    <html lang="en" className={`${poppins.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Navbar />
        <ParallaxBlob />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
