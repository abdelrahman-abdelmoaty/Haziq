import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "next-auth/react";
import StructuredData from "@/components/structured-data";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import { ThemeProvider } from "next-themes";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Haziq",
    template: "%s | Haziq",
  },
  description:
    "Haziq is an AI-powered chat application with advanced conversation capabilities, document analysis, and intelligent assistance for all your needs.",
  keywords: [
    "AI chat",
    "artificial intelligence",
    "chat assistant",
    "document analysis",
    "AI assistant",
    "conversation AI",
    "intelligent chat",
    "AI powered",
  ],
  authors: [{ name: "Haziq" }],
  creator: "Haziq",
  publisher: "Haziq",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://haziq.app"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.ico",
    shortcut: "/icon.ico",
    apple: "/logo-dark.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://haziq.app",
    title: "Haziq - AI-Powered Chat Assistant",
    description:
      "Haziq is an AI-powered chat application with advanced conversation capabilities, document analysis, and intelligent assistance for all your needs.",
    siteName: "Haziq",
    images: [
      {
        url: "/logo-dark.png",
        width: 1200,
        height: 630,
        alt: "Haziq AI Assistant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haziq - AI-Powered Chat Assistant",
    description:
      "Haziq is an AI-powered chat application with advanced conversation capabilities, document analysis, and intelligent assistance for all your needs.",
    images: ["/logo-dark.png"],
    creator: "@haziqai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData type="website" />
        <StructuredData type="organization" />
        <StructuredData type="software" />
      </head>
      <body className={`${dmSans.className} `}>
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </SessionProvider>
        <Analytics />
      </body>
    </html>
  );
}
