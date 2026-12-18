import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nur Al Mahdi - Portfolio | Intern / Business Analyst / Product Engineer / Athlete",
  description: "Final year Computer Engineering student passionate about quantum computing. Currently interning at YTL Communications Digital Product Team. State-level dodgeball athlete and ex-national badminton player.",
  keywords: ["Nur Al Mahdi", "Portfolio", "Business Analyst", "Product Engineer", "Computer Engineering", "Quantum Computing", "Malaysia"],
  authors: [{ name: "Nur Al Mahdi" }],
  openGraph: {
    title: "Nur Al Mahdi - Portfolio",
    description: "Intern / Business Analyst / Product Engineer / Athlete",
    type: "website",
  },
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700;800&family=Permanent+Marker&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
