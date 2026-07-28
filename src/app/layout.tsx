import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import AnalyticsG from "@/components/analytics";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, PERSON, graph, personSchema, websiteSchema } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0F0F" },
  ],
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Ruslan Kolibabchuk",
    default: "Ruslan Kolibabchuk — Full-Stack Developer | React, Next.js & Laravel",
  },
  description:
    "Freelance full-stack developer with 15 years of experience. Next.js and React frontends, headless WordPress, Laravel and Node.js backends, performance and test automation. Available for new projects.",
  applicationName: "Ruslan Kolibabchuk Portfolio",
  keywords: [
    "Ruslan Kolibabchuk",
    "freelance full stack developer",
    "hire React developer",
    "hire Next.js developer",
    "headless WordPress developer",
    "Laravel developer",
    "WPGraphQL developer",
    "web performance optimization",
    "Cypress test automation",
    "remote full stack developer",
  ],
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    title: "Ruslan K.",
    statusBarStyle: "black-translucent",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Ruslan Kolibabchuk Portfolio",
    title: "Ruslan Kolibabchuk — Full-Stack Developer",
    description:
      "Freelance full-stack developer with 15 years of experience: Next.js and React frontends, headless WordPress, Laravel and Node.js backends.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruslan Kolibabchuk — Full-Stack Developer",
    description:
      "Freelance full-stack developer with 15 years of experience: Next.js and React frontends, headless WordPress, Laravel and Node.js backends.",
    site: PERSON.twitterHandle,
    creator: PERSON.twitterHandle,
  },
  alternates: {
    canonical: "/",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={graph([personSchema, websiteSchema])} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <AnalyticsG />
        {children}
        <SpeedInsights />
        <Analytics />
      <div id="portal-root"></div>
      </body>
    </html>
  );
}
