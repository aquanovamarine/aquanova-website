import type { Metadata } from "next";
import localFont from "next/font/local";
import { display } from "@/components/site/fonts";
import "./globals.css";

const geistSans = localFont({
  src: "../assets/fonts/geist.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "../assets/fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Aquanova",
  description: "Unlock the power of data-driven ship management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${display.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
