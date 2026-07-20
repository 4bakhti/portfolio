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
  metadataBase: new URL("https://bakhtier.dev"),
  title: {
    default: "Bakhtier Abdullaev — Software & AI Engineering",
    template: "%s — Bakhtier Abdullaev",
  },
  description:
    "Computer Science student at the University of Debrecen. Building AI systems, solving engineering problems, and documenting the lessons along the way.",
  keywords: [
    "Bakhtier Abdullaev",
    "Software Engineer",
    "AI Engineer",
    "Machine Learning",
    "Computer Science",
    "University of Debrecen",
    "Portfolio",
  ],
  openGraph: {
    title: "Bakhtier Abdullaev — Software & AI Engineering",
    description:
      "Building AI systems, solving engineering problems, and documenting the lessons along the way.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bakhtier Abdullaev — Software & AI Engineering",
    description:
      "Building AI systems, solving engineering problems, and documenting the lessons along the way.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // scroll-pt-16 (scroll-padding-top: 4rem) offsets anchor jumps just past
    // the fixed nav (~68px) — single source of truth for all in-page nav
    // links, replacing the old per-section scroll-mt-16. The section's own top
    // padding supplies the remaining breathing room to the heading.
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full scroll-pt-16 antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div aria-hidden="true" className="aurora pointer-events-none fixed inset-0 -z-10" />
        {children}
      </body>
    </html>
  );
}
