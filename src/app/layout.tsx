import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { COMPANY } from "@/data/company";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://greenpowerge.com"),
  title: {
    default: `${COMPANY.brandName} | Ethiopian Oilseeds, Kidney Beans & Soybeans Exporter`,
    template: `%s | ${COMPANY.brandName} Export Ethiopia`,
  },
  description:
    "Green Power Global Energy and Construction PLC — Direct Ethiopian exporter of Red Kidney Beans, Non-GMO Soybeans, White & Black Sesame, Niger Seed (Noug), Flaxseed, and specialty agro-commodities.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: COMPANY.legalName,
    title: `${COMPANY.brandName} | Ethiopian Oilseeds, Kidney Beans & Soybeans Exporter`,
    description:
      "Direct Ethiopian exporter of Red Kidney Beans, Non-GMO Soybeans, Sesame, Niger Seed (Noug), Flaxseed & specialty agro-commodities, plus machinery, solar & water supply.",
    images: [
      {
        url: "/images/hero-commodities.jpg",
        width: 1400,
        height: 788,
        alt: "Ethiopian Red Kidney Beans, Soybeans and Oilseeds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.brandName} | Ethiopian Agro-Commodities & Trade`,
    description:
      "Export-grade Ethiopian Red Kidney Beans, Non-GMO Soybeans, and Oilseeds shipped worldwide via Djibouti Port.",
    images: ["/images/hero-commodities.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable}`}
    >
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
