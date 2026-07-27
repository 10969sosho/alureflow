import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alureflow.com"),
  title: {
    default: "ALURE FLOW — Custom ERP for Distribution Companies",
    template: "%s | ALURE FLOW",
  },
  description:
    "We build intelligent business software tailored to your operational workflows—helping distributors simplify processes, improve visibility, and accelerate growth.",
  keywords: [
    "ERP development",
    "custom ERP",
    "distribution software",
    "warehouse management",
    "inventory management",
    "Surabaya software company",
    "business software Indonesia",
  ],
  openGraph: {
    title: "ALURE FLOW — Custom ERP for Distribution Companies",
    description:
      "Simplifying Complex Distribution Operations Through Intelligent Software.",
    type: "website",
    locale: "en_US",
    siteName: "ALURE FLOW",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ALURE FLOW",
  description:
    "Custom Business Software & ERP Development Company for distribution companies.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surabaya",
    addressCountry: "ID",
  },
  knowsAbout: ["ERP", "Custom Software", "Distribution", "Warehouse Management"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
