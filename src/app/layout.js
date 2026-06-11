import { Exo_2, Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FaviconHeadScript from "@/components/seo/FaviconHeadScript";
import {
  getBrandMetadataFields,
  getSiteIcons,
} from "@/lib/seo/brand-metadata";
import { siteConfig } from "@/lib/seo/site";
import { getCdnOrigin } from "@/lib/assets";
import { SPLINE_ASSETS_ORIGIN, SPLINE_ORIGIN } from "@/lib/spline";

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#1B1B1B" },
  ],
};

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  ...getBrandMetadataFields(),
  icons: getSiteIcons(),
  title: {
    default: "NeuBodhi | Artificial Intelligence & Robotics",
    template: "%s | NeuBodhi",
  },
  description: siteConfig.defaultDescription,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: "NeuBodhi | Artificial Intelligence & Robotics",
    description: siteConfig.defaultDescription,
    url: siteConfig.url,
    emails: [siteConfig.contactEmail],
    countryName: siteConfig.address.country,
    images: [
      {
        url: siteConfig.defaultOgImage,
        alt: "NeuBodhi — Artificial Intelligence & Robotics",
        type: "image/svg+xml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuBodhi | Artificial Intelligence & Robotics",
    description: siteConfig.defaultDescription,
    images: [siteConfig.defaultOgImage],
  },
};

export default function RootLayout({ children }) {
  const cdnOrigin = getCdnOrigin();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${exo2.variable} ${orbitron.variable}`}
    >
      <head>
        <FaviconHeadScript />
        <link rel="dns-prefetch" href={SPLINE_ORIGIN} />
        <link rel="preconnect" href={SPLINE_ORIGIN} crossOrigin="anonymous" />
        <link rel="dns-prefetch" href={SPLINE_ASSETS_ORIGIN} />
        <link rel="preconnect" href={SPLINE_ASSETS_ORIGIN} crossOrigin="anonymous" />
        {cdnOrigin ? (
          <>
            <link rel="dns-prefetch" href={cdnOrigin} />
            <link rel="preconnect" href={cdnOrigin} crossOrigin="anonymous" />
          </>
        ) : null}
      </head>
      <body
        suppressHydrationWarning
        className="font-body antialiased bg-surface overflow-x-hidden"
      >
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
