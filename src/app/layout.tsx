import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Essencea Unisex Salon — Premium Hair, Skin & Beauty in Patna",
  description:
    "Book your appointment at Essencea Unisex Salon, Patna. Expert hair styling, skincare, bridal makeup, spa treatments & men's grooming. Walk-ins welcome.",
  keywords: [
    "salon patna",
    "unisex salon patna",
    "hair salon patna",
    "bridal makeup patna",
    "spa patna",
    "essencea salon",
    "best salon dak bungalow road",
  ],
  openGraph: {
    title: "Essencea Unisex Salon — Premium Hair, Skin & Beauty in Patna",
    description:
      "Book your appointment at Essencea Unisex Salon, Patna. Expert hair styling, skincare, bridal makeup, spa treatments & men's grooming.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileBottomNav />
      </body>
    </html>
  );
}
