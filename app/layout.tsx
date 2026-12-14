// app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Open_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSiteContent } from "@/lib/site-content";
import "./globals.css";

const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans" });
const heading = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Clarkes Funeral Directors",
  description: "Clarkes Funeral Directors",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await getSiteContent();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${openSans.variable} ${heading.variable}`}>
      <body id="top" className="flex min-h-screen flex-col font-sans antialiased">
        <Header site={site} />
        <div className="flex-1">{children}</div>
        <Footer site={site} />
      </body>
    </html>
  );
}
