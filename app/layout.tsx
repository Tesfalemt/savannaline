import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Savannaline | Reliable Call Services for Africa and Beyond",
  description:
    "Savannaline bridges the gap between internet calls and rural phone networks across Africa. Connect anyone, anywhere — crystal-clear voice calls to even the most remote corners of Africa.",
  keywords: [
    "VoIP Africa",
    "GSM calls Africa",
    "rural communication Africa",
    "international calling Africa",
    "Savannaline",
    "Savana Call",
    "Uganda VoIP",
  ],
  authors: [{ name: "Savannaline" }],
  openGraph: {
    title: "Savannaline | Reliable Call Services for Africa and Beyond",
    description:
      "Bridge the gap between internet calls and rural phone networks. Crystal-clear voice calls to even the most remote corners of Africa.",
    type: "website",
    url: "https://savannaline.org",
    siteName: "Savannaline",
  },
  twitter: {
    card: "summary_large_image",
    title: "Savannaline | Reliable Call Services for Africa",
    description:
      "Bridge the gap between internet calls and rural phone networks across Africa.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F5132",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#FAFAF8] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
