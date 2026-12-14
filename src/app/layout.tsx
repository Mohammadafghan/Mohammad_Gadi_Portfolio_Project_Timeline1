import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohammad Gadi | BCS Student & Full-Stack Web Developer",
    template: "%s | Mohammad Gadi",
  },
  description:
    "Professional portfolio of Mohammad Gadi (BCS, VII Semester, IMSciences). Explore verified technical skills, academic & personal projects, services, downloadable CV, and direct contact.",
  keywords: [
    "Mohammad Gadi",
    "IMSciences",
    "BCS",
    "Full-Stack Web Developer",
    "Next.js",
    "TypeScript",
    "Prisma",
    "Portfolio",
  ],
  authors: [{ name: "Mohammad Gadi" }],
  creator: "Mohammad Gadi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mohammad Gadi Portfolio",
    title: "Mohammad Gadi | BCS Student & Full-Stack Web Developer",
    description:
      "Verified skills, categorized projects, academic background at IMSciences, downloadable CV, and direct contact.",
    images: [
      {
        url: "/images/profile.jpg",
        width: 778,
        height: 1000,
        alt: "Mohammad Gadi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Gadi | Portfolio",
    description:
      "BCS (VII Semester, IMSciences) student and full-stack web developer building Next.js & database-backed applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
