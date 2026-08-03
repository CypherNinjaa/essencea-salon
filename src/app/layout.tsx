import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Essencea Unisex Salon — Hair, Skin & Beauty in Patna",
  description:
    "Book your appointment at Essencea Unisex Salon, Patna. Expert hair styling, skincare, bridal makeup, spa treatments and men's grooming.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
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
      </body>
    </html>
  );
}
