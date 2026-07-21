import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomBar } from "@/components/BottomBar";
import "./globals.css";

const maerskText = localFont({
  src: [
    { path: "./fonts/MaerskText-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/MaerskText-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/MaerskText-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/MaerskText-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/MaerskText-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-maersk-text",
  display: "swap",
});

const maerskHeadline = localFont({
  src: [
    { path: "./fonts/MaerskHeadline-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/MaerskHeadline-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/MaerskHeadline-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-maersk-headline",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL || process.env.DEPLOY_PRIME_URL || "http://localhost:3000"),
  title: "Maersk | Integrated Container Logistics & Supply Chain Services",
  description:
    "Move your cargo inland via road, rail, or barge – efficiently connecting ports to your inland destinations in 130+ countries.",
  icons: {
    icon: "/seo/favicon.ico",
  },
  manifest: "/seo/manifest.json",
  openGraph: {
    title: "Home",
    description: "Integrated logistics company and global leader in container shipping.",
    images: ["/seo/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#003e5e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${maerskText.variable} ${maerskHeadline.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <BottomBar />
      </body>
    </html>
  );
}
