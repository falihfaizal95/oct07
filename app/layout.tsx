import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Our Story — Falih ♥ Samaira",
  description: "A beautiful timeline of our 3-year love story, filled with memories, milestones, and moments that made us who we are today.",
  keywords: ["love story", "timeline", "anniversary", "memories", "relationship"],
  authors: [{ name: "Falih Faizal" }],
  openGraph: {
    title: "Our Story — Falih ♥ Samaira",
    description: "A beautiful timeline of our 3-year love story",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
