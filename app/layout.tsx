import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quartzode — Custom Software & Mobile Apps",
  description:
    "Quartzode builds premium custom software and mobile applications for growth-focused companies. Ship faster. Scale smarter.",
  keywords:
    "custom software development, mobile app development, iOS apps, Android apps, software company",
  authors: [{ name: "Quartzode" }],
  openGraph: {
    title: "Quartzode — Custom Software & Mobile Apps",
    description:
      "Quartzode builds premium custom software and mobile applications for growth-focused companies.",
    url: "https://quartzode.com",
    siteName: "Quartzode",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quartzode — Custom Software & Mobile Apps",
    description:
      "Quartzode builds premium custom software and mobile applications for growth-focused companies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#070709] text-[#F0EFF8] antialiased">{children}</body>
    </html>
  );
}
