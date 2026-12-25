import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://fuzaildev.web.id";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eeede8" },
    { media: "(prefers-color-scheme: dark)", color: "#151517" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Fuzail Fazle Rabbi — Software Engineer",
    template: "%s | Fuzail Fazle Rabbi",
  },
  description:
    "Portfolio Fuzail Fazle Rabbi, Software Engineer & Informatics Engineering Student dengan fokus pada Backend Systems dan Artificial Intelligence.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    title: "Fuzail Fazle Rabbi — Software Engineer",
    description:
      "Software Engineer dengan fokus pada Backend Systems dan Artificial Intelligence. Berbasis di Bekasi, Indonesia.",
    siteName: "Fuzail Fazle Rabbi",
    images: [
      {
        url: "/og-image.png?v=4",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Fuzail Fazle Rabbi — Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fuzail Fazle Rabbi — Software Engineer",
    description:
      "Software Engineer dengan fokus pada Backend Systems dan Artificial Intelligence.",
    images: ["/og-image.png?v=4"],
  },
  authors: [{ name: "Fuzail Fazle Rabbi", url: "https://github.com/FuzailFr" }],
  creator: "Fuzail Fazle Rabbi",
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Fuzail Fazle Rabbi",
  alternateName: "FuzailFr",
  url: "https://fuzaildev.web.id/",
  sameAs: ["https://github.com/FuzailFr"],
  jobTitle: "Software Engineer & Informatics Engineering Student",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Esa Unggul",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bekasi",
    addressCountry: "ID",
  },
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var map = { dark: "carbon", light: "concrete", carbon: "carbon", slate: "slate", concrete: "concrete", sage: "sage" };
    var theme = (stored && map[stored]) || "carbon";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "carbon");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="carbon" className={`${bricolage.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <noscript>
          <style>{`.scroll-reveal,.lang-bar-fill{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:border focus:border-(--border) focus:bg-(--surface) focus:px-4 focus:py-2 focus:text-xs focus:font-mono focus:text-(--text-primary) focus:shadow-lg"
        >
          Langsung ke konten utama
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
