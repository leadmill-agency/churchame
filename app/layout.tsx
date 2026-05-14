import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Clear Lake AME Church | Worship in Houston’s Clear Lake Area",
    template: "%s | Clear Lake AME Church",
  },
  description:
    "Join Clear Lake AME Church in Houston for Sunday Church School at 8:30 AM, Sunday Worship at 10:00 AM, and Wednesday Bible Study via Facebook Live.",
  metadataBase: new URL("https://clearlakeame.example.com"),
  openGraph: {
    title: "Clear Lake AME Church",
    description:
      "Kingdom Building, One Soul at a Time. Worship with us in Houston’s Clear Lake area.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${merriweather.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
