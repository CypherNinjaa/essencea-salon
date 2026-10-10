import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { JsonLd } from "@/components/JsonLd";
import { DeveloperConsoleCredit } from "@/components/DeveloperConsoleCredit";
import { defaultSeo, getLocalBusinessSchema, getWebsiteSchema, SITE_URL } from "@/data/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#0f231c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultSeo.defaultTitle,
    template: defaultSeo.titleTemplate,
  },
  description: defaultSeo.defaultDescription,
  keywords: defaultSeo.keywords,
  authors: [{ name: "Essencea Unisex Salon", url: SITE_URL }],
  creator: "Essencea Unisex Salon",
  publisher: "Essencea Unisex Salon",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: defaultSeo.siteName,
    title: defaultSeo.defaultTitle,
    description: defaultSeo.defaultDescription,
    images: [
      {
        url: "/services/bridal-airbrush-1.jpg",
        width: 1200,
        height: 630,
        alt: "Essencea Unisex Salon Patna - Bridal Makeup & Hair Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultSeo.defaultTitle,
    description: defaultSeo.defaultDescription,
    images: ["/services/bridal-airbrush-1.jpg"],
  },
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
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const localBusinessSchema = getLocalBusinessSchema();
  const websiteSchema = getWebsiteSchema();

  return (
    <html lang="en-IN" className={inter.variable}>
      <head>
        {/* Preconnect for external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://maps.google.com" />
        
        {/* Structured Data JSON-LD Schemas */}
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />

        {/* Marks the document as JS-capable before first paint. globals.css
            scopes every reveal's opacity:0 to `html.js`, so if this never runs
            (JS off, script blocked) the content renders visible rather than
            being stranded invisible. Must stay inline and synchronous. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFab />
        <DeveloperConsoleCredit />
      </body>
    </html>
  );
}
