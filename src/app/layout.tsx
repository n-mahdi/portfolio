import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site, activeSocials } from "@/data/site";

const title = `${site.name} | ${site.headline}`;
const description =
  "Final-year Computer Engineering student majoring in Advanced Next Generation Communications. Former Product Management intern at YTL Communications. State-level dodgeball player and photographer.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "Nur Al Mahdi", "Portfolio", "Business Analyst", "Product Engineer",
    "Computer Engineering", "Quantum Computing", "YTL Communications", "Malaysia",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: `${site.name} Portfolio`,
    type: "website",
    locale: "en_MY",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} - ${site.headline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.headline,
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}/og-image.jpg`,
  knowsAbout: ["Communications engineering", "Quantum computing", "Product engineering", "Business analysis"],
  alumniOf: "Computer Engineering",
  address: { "@type": "PostalAddress", addressLocality: "Kuala Lumpur", addressCountry: "MY" },
  sameAs: activeSocials().map((s) => s.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700;800&family=Permanent+Marker&family=Instrument+Serif&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
