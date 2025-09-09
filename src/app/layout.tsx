import type { Metadata } from "next";
import "@/assets/main.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";

import { Inter } from "next/font/google";

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://frameshot.app"),
  title: "Frame Shot - AI-Powered Image Gallery",
  description:
    "An intelligent image gallery with AI-powered tagging. Find inspiration, organize your photos, and explore a world of visuals.",
  keywords: [
    "image gallery",
    "ai tagging",
    "photo organizer",
    "photography",
    "creative portfolio",
    "visual inspiration",
  ],
  authors: [{ name: "Frame Shot Team" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://frameshot.app", // Replace with your actual domain
    title: "Frame Shot - AI-Powered Image Gallery",
    description:
      "Discover an intelligent image gallery with AI-powered tagging and organization.",
    siteName: "Frame Shot",
    images: [
      {
        url: "https://picsum.photos/1200/630", // Replace with a specific branded image
        width: 1200,
        height: 630,
        alt: "Frame Shot Hero Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frame Shot - AI-Powered Image Gallery",
    description:
      "An intelligent image gallery with AI-powered tagging. Find, organize, and get inspired.",
    images: ["https://picsum.photos/1200/630"], // Replace with a specific branded image
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("font-body antialiased", fontBody.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
