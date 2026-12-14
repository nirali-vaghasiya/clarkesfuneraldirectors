import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clarkes Funeral Directors",
  description: "Clarkes Funeral Directors",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
