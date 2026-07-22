import type { Metadata } from "next";
import localFont from "next/font/local";
import { Be_Vietnam_Pro } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomBar } from "@/components/BottomBar";
import { LanguageProvider } from "@/lib/language-context";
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

// The Maersk brand fonts above have no Vietnamese diacritic glyphs, which makes the
// browser fall back to a system font per-character (mismatched shapes, shifted layout).
// This font covers Vietnamese fully and is swapped in only when locale="vi" (see globals.css).
const vietnamese = Be_Vietnam_Pro({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["vietnamese", "latin"],
  variable: "--font-vietnamese",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL || process.env.DEPLOY_PRIME_URL || "http://localhost:3000"),
  title: "APS Group | Integrated Container Logistics & Supply Chain Services",
  description:
    "Move your cargo inland via road, rail, or barge – efficiently connecting ports to your inland destinations in 130+ countries.",
  icons: {
    icon: [
      { url: "/seo/aps-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/seo/aps-icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/seo/aps-icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/seo/aps-icon-180.png",
  },
  manifest: "/seo/manifest.json",
  openGraph: {
    title: "APS Group",
    description: "Integrated logistics company and global leader in container shipping.",
    images: ["/seo/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#18488B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${maerskText.variable} ${maerskHeadline.variable} ${vietnamese.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
          <BottomBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
