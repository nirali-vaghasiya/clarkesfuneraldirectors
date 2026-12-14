// app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans" });
const heading = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Clarkes Funeral Directors",
  description: "Clarkes Funeral Directors",
  icons: {
    icon: { url: "/assets/images/favicon.png", type: "image/png", sizes: "512x512" },
    apple: "/assets/images/favicon.png",
  },
};

// Header and footer live in app/(site)/layout.tsx, so /maintenance can skip them
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${openSans.variable} ${heading.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
