import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { normalizeOriginUrl } from "@/lib/api-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = normalizeOriginUrl(process.env.NEXT_PUBLIC_APP_URL) || "http://localhost:3000";

const siteName = "PixelMart";
const defaultTitle = "PixelMart — Digital Marketplace";
const defaultDescription =
  "Discover, purchase, and securely download premium website templates, UI kits, source code packages, graphics, e-books, and pitch decks from verified creators on PixelMart.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | PixelMart",
  },
  description: defaultDescription,
  applicationName: siteName,
  keywords: [
    "PixelMart",
    "digital marketplace",
    "website templates",
    "UI kits",
    "source code",
    "graphics",
    "e-books",
    "pitch decks",
    "digital products",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  openGraph: {
    type: "website",
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAF9] text-slate-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
